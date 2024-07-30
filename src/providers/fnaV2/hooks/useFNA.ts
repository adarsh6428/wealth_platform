import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { differenceInDays, format, startOfDay } from 'date-fns'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { LifeStageOptions } from 'src/modules/goalsV2/goals.constants'
import {
    IClientFnaResponse,
    IPostFna,
    Nullable,
    TFnaFormSchema,
    fnaFormResolverV2,
} from 'src/utilities'

export const useFNA = () => {
    const { customerId } = useParams()

    const [clientFnaData, setClientFnaData] =
        useState<Nullable<IClientFnaResponse>>(null)

    const fnaForm = useForm<TFnaFormSchema>({
        resolver: yupResolver(fnaFormResolverV2),
    })

    const [isFNAExpired, setIsFNAExpired] = useState(false)

    const formatDateAndDaysSince = (dateString: string) => {
        const date = new Date(dateString)
        const formattedDate = format(date, 'dd-MMM-yy')
        const startOfGivenDate = startOfDay(date)
        const startOfCurrentDate = startOfDay(new Date())
        const daysSince = differenceInDays(startOfCurrentDate, startOfGivenDate)
        const daysAgo = daysSince === 0 ? 'Today' : `${daysSince} days ago`
        return `FNA Expired on ${formattedDate} (${daysAgo})`
    }

    const fnaExpiryDate =
        clientFnaData?.custFNAExpired?.[0]?.fnaexpirydate ?? ''
    const formattedExpiryDate = isFNAExpired
        ? formatDateAndDaysSince(fnaExpiryDate)
        : ''

    const getClientFna = useQuery(
        ['getCustomerFNAs', customerId],
        ({ queryKey }) =>
            authAxios.get(
                getApiUrl('getCustomerFNAs', { customerId: queryKey[1] ?? '' })
            ),
        {
            enabled: !!customerId,
            onSuccess: (res) => {
                const resData: IClientFnaResponse = res?.data?.response
                const fnaData = resData?.isCustomerFnaExpired
                    ? resData?.custFNAExpired
                    : resData?.custFNAList
                const parsedData = fnaData?.map((fna) => {
                    const input = JSON.parse(fna.input.toString())
                    const output = JSON.parse(fna.output.toString())
                    return { ...fna, input, output }
                })

                setClientFnaData({
                    ...resData,
                    custFNAList: parsedData,
                })
                setIsFNAExpired(resData.isCustomerFnaExpired)
                const allFna = parsedData?.find(({ fnaId }) => fnaId === 'all')
                fnaForm.reset(allFna?.input?.formValues)
            },
            onError: (error: AxiosError) => console.log(error),
        }
    )

    const postUserFNA = useMutation(
        ['customerfna'],
        (values: IPostFna) => authAxios.post(getApiUrl('customerfna'), values),
        {
            // onSuccess: (res) => getClientFna.refetch(),
            onError: (error) => console.log(error),
        }
    )

    const { allFna, selectedLifeStage } = useMemo(() => {
        const allFna = clientFnaData?.custFNAList?.find(
            ({ fnaId }) => fnaId === 'all'
        )
        const selectedLifeStage = LifeStageOptions.find(
            (item) => item.numericValue === allFna?.input?.formValues?.lifeStage
        )?.value
        // --- Risk Profile --- unused yet
        // const selectedRiskProfileId = investingAttitude.fields
        //     .find((item) => item.value === 'investingAttitude')
        //     ?.options?.find(
        //         (item) => item.value === allFna?.output?.riskProfile
        //     )?.optionId
        return { allFna, selectedLifeStage }
    }, [clientFnaData?.custFNAList])

    // Goals

    const value = useMemo(
        () => ({
            allFna,
            fnaForm,
            postUserFNA,
            clientFnaData,
            getClientFna,
            selectedLifeStage,
            isFNAExpired,
            formattedExpiryDate,
        }),
        [
            allFna,
            clientFnaData,
            fnaForm,
            postUserFNA,
            getClientFna,
            selectedLifeStage,
            isFNAExpired,
            formattedExpiryDate,
        ]
    )
    return value
}
