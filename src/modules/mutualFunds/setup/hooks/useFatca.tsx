import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosResponse } from 'axios'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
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
    const [searchParam] = useSearchParams()
    const bseClientRegId = searchParam.get('bseId') ?? ''
    const goalId = searchParam.get('goalId')
    const fundId = searchParam.get('fundId')
    const { customerId } = useParams()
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
    const getFatca = useQuery(
        ['getFatcaDetails'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getFatcaDetails', {
                    bseId: bseClientRegId,
                    customerId: customerId ?? '',
                })
            ),
        {
            enabled: !!bseClientRegId,
            onError: (error) => console.log(error),
        }
    )

    const addFatca = useMutation(
        ['addFatca'],
        (data: IPostForFatca) => authAxios.post(getApiUrl('addFatca'), data),
        {
            onSuccess: () => {
                setIsEditingFatca(false)
                getFatca.refetch()
            },
            onError: (error) => {
                setIsEditingFatca(false)
                console.log(error)
            },
        }
    )

    const handleNext = fatcaRegistrationForm.handleSubmit((values) => {
        if (isEditingFatca) {
            addFatca.mutate({
                bseClientRegId,
                customerId: customerId ?? '',
                addressType: values.addressType,
                birthCountry: values.birthCountry,
                birthPlace: values.birthPlace,
                dividendPayPreference: values.dividendPayout ?? null,
                incomeSlab: values.incomeSlab,
                politicalExposure: values.politicalExposure,
                preferredCommunication:
                    values.preferredCommunicationMode ?? null,
                sourceOfWealth: values.incomeSource,
                taxResidencies: values.taxResidenceCountry?.map((country) => ({
                    countryCode: country.country,
                    identificationDocumentType: country.identificationDocument,
                    identificationNumber: country.identificationNumber,
                })),
            })
        } else {
            if (!goalId || !fundId) {
                navigate(
                    `/${customerId}/mutual-funds/cart?bseId=${bseClientRegId}`
                )
            }
            navigate(
                `/${customerId}/mutual-funds/${goalId}/${fundId}/invest?bseId=${bseClientRegId}`
            )
        }
    })
    return {
        fatcaRegistrationForm,
        handleNext,
        addFatca,
        fatcaDetails: getFatca.data?.data?.response,
    }
}
