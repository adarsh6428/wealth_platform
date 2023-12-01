import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    Nullable,
    TFatcaRegistrationSchema,
    fatcaRegistrationSchema,
} from 'src/utilities'

interface TaxResidency {
    countryCode: string
    identificationDocumentType: string
    identificationNumber: string
}

interface IPostForFatca {
    bseClientRegId: string
    customerId: string
    addressType: string
    birthPlace: string
    birthCountry: string
    taxResidencies: TaxResidency[]
    sourceOfWealth: string
    incomeSlab: string
    politicalExposure: string
    preferredCommunication: Nullable<string>
    dividendPayPreference: Nullable<string>
}
export const useFatcaRegistration = ({
    isEditingFatca,
    setIsEditingFatca,
}: {
    isEditingFatca: boolean
    setIsEditingFatca: React.Dispatch<React.SetStateAction<boolean>>
}) => {
    const [searchParam] = useSearchParams()
    const bseClientRegId = searchParam.get('bseId') ?? ''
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

    const addFatca = useMutation(
        ['addFatca'],
        (data: IPostForFatca) => authAxios.post(getApiUrl('addFatca'), data),
        {
            onSuccess: () => setIsEditingFatca(false),
            onError: (error) => console.log(error),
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
                preferredCommunication: values.communicationMode ?? null,
                sourceOfWealth: values.incomeSource,
                taxResidencies: values.taxResidenceCountry?.map((country) => ({
                    countryCode: country.country,
                    identificationDocumentType: country.identificationDocument,
                    identificationNumber: country.identificationNumber,
                })),
            })
        } else {
            navigate(`${customerId}/mutual-funds/cart?bseId=${bseClientRegId}`)
        }
    })
    return { fatcaRegistrationForm, handleNext, addFatca }
}
