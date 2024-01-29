import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosResponse } from 'axios'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQueries } from 'react-query'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useMFSetupFormContext } from 'src/providers'
import {
    IGetFatcaDetails,
    IPostForFatca,
    TFatcaRegistrationSchema,
    fatcaRegistrationSchema,
} from 'src/utilities'

export const useFatcaRegistration = ({
    isEditingFatca,
    setIsEditingFatca,
}: {
    isEditingFatca: boolean
    setIsEditingFatca: React.Dispatch<React.SetStateAction<boolean>>
}) => {
    const [fatcaDetails, setFatcaDetails] = useState<IGetFatcaDetails[]>()
    const [searchParam] = useSearchParams()
    const bseClientRegId = searchParam.get('bseId') ?? ''
    const goalId = searchParam.get('goalId')
    const fundId = searchParam.get('fundId')
    const { customerId } = useParams()
    const { bseClientDetails, getBseClientDetails, jointAccountHolderDetails } =
        useMFSetupFormContext()

    const navigate = useNavigate()
    const fatcaRegistrationForm = useForm<TFatcaRegistrationSchema>({
        resolver: yupResolver(fatcaRegistrationSchema),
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

    // const getJointHolderData = useQueries(
    //     [
    //         bseClientDetails?.jointLife1CustomerId,
    //         bseClientDetails?.jointLife2CustomerId,
    //     ]?.map((id) => ({
    //         queryKey: ['getCustomerDetails', id],
    //         queryFn: (): Promise<AxiosResponse> =>
    //             authAxios.get(
    //                 getApiUrl('getCustomerDetails', {
    //                     customerId: id ?? '',
    //                 })
    //             ),
    //         enabled:
    //             !fatcaDetails?.some(({ customerId }) => customerId === id) &&
    //             !!id,
    //         onSuccess: (res: AxiosResponse) => {
    //             const resData = res.data.response
    //             setJointUserInfo((prev) => {
    //                 if (!prev) return [resData]
    //                 return [...prev, resData]
    //             })
    //             console.log(res.data.response)
    //         },
    //     }))
    // )
    const addFatca = useMutation(
        ['addFatca'],
        (data: IPostForFatca) => authAxios.post(getApiUrl('addFatca'), data),
        {
            onSuccess: (res) => {
                const response = res?.data?.response
                setIsEditingFatca(false)
                getFatcas
                    .find(
                        (item) =>
                            item.data?.data?.response?.customerId ===
                            response?.customerId
                    )
                    ?.refetch() // TODO: test this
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
        })
    })
    return {
        fatcaRegistrationForm,
        handlePostFatca,
        addFatca,
        fatcaDetails,
        jointAccountHolderDetails,
    }
}
