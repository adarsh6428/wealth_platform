import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosResponse } from 'axios'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQueries } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    useCustomerContext,
    useLoginStore,
    useMFSetupFormContext,
} from 'src/providers'
import {
    IClientFnaResponse,
    ICustomerAllDetails,
    IFnaInput,
    IFnaOutput,
    IGetFatcaDetails,
    IMinorClientDetails,
    IPostForFatca,
    TFatcaRegistrationSchema,
    fatcaRegistrationSchema,
} from 'src/utilities'
import { getDefaultIncomeSlab } from 'src/utilities/masters'

export const useFatcaRegistration = ({
    isEditingFatca,
    setIsEditingFatca,
}: {
    isEditingFatca: boolean
    setIsEditingFatca: React.Dispatch<React.SetStateAction<boolean>>
}) => {
    const [fatcaDetails, setFatcaDetails] = useState<IGetFatcaDetails[]>()
    const [usersDefaultIncomeSlab, setUsersDefaultIncomeSlab] = useState<
        Record<string, string>
    >({})
    const [searchParam] = useSearchParams()
    const { customerData } = useCustomerContext()
    const {
        bseClientDetails,
        getBseClientDetails,
        jointAccountHolderDetails,
        minorDetails,
    } = useMFSetupFormContext()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const bseClientRegId =
        bseClientDetails?.bseRegistrationId || searchParam.get('bseId') || ''

    const fatcaRegistrationForm = useForm<TFatcaRegistrationSchema>({
        resolver: yupResolver(fatcaRegistrationSchema),
        mode: 'all',
        defaultValues: {
            addressType: '',
            birthPlace: '',
            birthCountry: '',
            taxResidenceCountry: [],
            incomeSource: '',
            incomeSlab: '',
            politicalExposure: '',
        },
    })

    const getFatcas = useQueries(
        (bseClientDetails?.eligibleFatcaDeclarationCustomerIds ?? []).map(
            (customerId) => ({
                queryKey: ['getFatcaDetails', customerId],
                queryFn: (): Promise<AxiosResponse> =>
                    authAxios.get(
                        getApiUrl('getFatcaDetails', {
                            bseId: bseClientRegId ?? '',
                            customerId: customerId ?? '',
                        })
                    ),

                enabled: !fatcaDetails?.some(
                    (item) => item.customerId === customerId
                ),
                onSuccess: (res: AxiosResponse) => {
                    if (!res.data.response.length) return
                    const resData = res.data.response[0]
                    setFatcaDetails((prev) => {
                        if (!prev) return [resData]

                        return [...prev, resData]
                    })
                },
            })
        )
    )

    const addFatca = useMutation(
        ['addFatca'],
        (data: IPostForFatca) => authAxios.post(getApiUrl('addFatca'), data),
        {
            onSuccess: (res) => {
                const response = res?.data?.response as IGetFatcaDetails
                setIsEditingFatca(false)
                setFatcaDetails((prev) => {
                    const state =
                        prev?.filter(
                            (item) => item.customerId !== response?.customerId
                        ) ?? []
                    return [...state, response]
                })
                getBseClientDetails?.refetch()
            },
            onError: (error) => {
                // setIsEditingFatca(false)
                console.log(error)
            },
        }
    )

    const handlePostFatca = fatcaRegistrationForm.handleSubmit((values) => {
        addFatca.mutate({
            bseClientRegId,
            customerId: values.customerId,
            addressType: values.addressType,
            birthCountry: values.birthCountry,
            birthPlace: values.birthPlace,
            dividendPayPreference: values.dividendPayout ?? null,
            incomeSlab: values.incomeSlab,
            politicalExposure: values.politicalExposure,
            preferredCommunication: values.preferredCommunicationMode ?? null,
            sourceOfWealth: values.incomeSource,
            taxResidencies: values.taxResidenceCountry?.map((country) => ({
                countryCode: country.country,
                identificationDocumentType: country.identificationDocument,
                identificationNumber: country.identificationNumber,
            })),
            createdUpdatedBy: userLoggedInData?.userid,
        })
    })

    const fatcaEligibleUsers = useMemo(() => {
        const users = [
            customerData ?? ({} as ICustomerAllDetails),
            minorDetails ?? ({} as IMinorClientDetails),
            ...(jointAccountHolderDetails ?? []),
        ]

        const fatcaEligibleUsers = users.filter((user) =>
            bseClientDetails?.eligibleFatcaDeclarationCustomerIds?.includes(
                user?.customerId ?? ''
            )
        )
        return fatcaEligibleUsers
    }, [
        bseClientDetails?.eligibleFatcaDeclarationCustomerIds,
        customerData,
        jointAccountHolderDetails,
        minorDetails,
    ])

    const getFnaDetails = useQueries(
        fatcaEligibleUsers?.map(({ customerId: id }) => ({
            queryKey: ['getCustomerFNAs', id],
            queryFn: () =>
                authAxios.get(
                    getApiUrl('getCustomerFNAs', {
                        customerId: id ?? '',
                    })
                ),

            onSuccess: (res: AxiosResponse) => {
                const resData: IClientFnaResponse = res?.data?.response
                const parsedData = resData?.custFNAList?.map((fna) => {
                    const input: IFnaInput = JSON.parse(fna.input.toString())
                    const output: IFnaOutput = JSON.parse(fna.output.toString())
                    return { ...fna, input, output }
                })
                const allFna = parsedData?.find(({ fnaId }) => fnaId === 'all')
                const monthlyIncome = allFna?.input.formValues?.monthlyIncome
                if (!monthlyIncome) return
                const requiredObj = {
                    [id ?? '']: getDefaultIncomeSlab(monthlyIncome) ?? '',
                }
                setUsersDefaultIncomeSlab((p) => ({
                    ...p,
                    ...requiredObj,
                }))
            },
        }))
    )

    return {
        usersDefaultIncomeSlab,
        fatcaRegistrationForm,
        handlePostFatca,
        addFatca,
        fatcaDetails,
        jointAccountHolderDetails,
        fatcaEligibleUsers,
    }
}
