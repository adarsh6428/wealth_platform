import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import {
    EFundSetupSteps,
    useMutualFundsContext,
} from 'src/providers/mutualFunds'
import {
    TFatcaRegistrationSchema,
    fatcaRegistrationSchema,
} from 'src/utilities'

export const useFatcaRegistration = () => {
    const { setActiveFundSetupStep } = useMutualFundsContext()
    const fatcaRegistrationForm = useForm<TFatcaRegistrationSchema>({
        resolver: yupResolver(fatcaRegistrationSchema),
        defaultValues: {
            addressType: '',
            birthPlace: '',
            birthCountry: '',
            taxResidenceCountry: [] as string[],
            indianRegistration: {
                identificationDocument: '',
                identificationNumber: '',
            },
            usRegistration: {
                identificationDocument: '',
                identificationNumber: '',
            },

            incomeSource: '',
            incomeSlab: '',
            politicalExposure: '',
        },
    })
    console.log(fatcaRegistrationForm?.formState?.errors)

    const handleNext = fatcaRegistrationForm.handleSubmit((values) => {
        console.log(values)
        setActiveFundSetupStep(EFundSetupSteps.mandateRegistration)
    })
    return { fatcaRegistrationForm, handleNext }
}
