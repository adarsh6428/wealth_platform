import { yupResolver } from '@hookform/resolvers/yup'
import { addDays } from 'date-fns'
import { useForm } from 'react-hook-form'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import { mandateRegistrationResolver, yup } from 'src/utilities'
import { frequencyOptions } from '../components'

export const useMandateRegistration = (isAddingNewBankAccount: boolean) => {
    const { setMandateDetails, setShowMandateResult } = useMutualFundsContext()
    const { mandateRegistrationSchema } = mandateRegistrationResolver(
        isAddingNewBankAccount
    )
    type TMandateFormSchema = yup.InferType<typeof mandateRegistrationSchema>
    const mandateRegistrationForm = useForm<TMandateFormSchema>({
        resolver: yupResolver(mandateRegistrationSchema),
        defaultValues: {
            name: '',
            maxLimit: '₹1,00,000',
            frequency: frequencyOptions[0].label,
            startDate: new Date(),
            endDate: addDays(new Date(), 1),
            paymentMethod: '',
            bankAccount: '',
            newAccount: null,
        },
    })

    const onMandateFormSubmit = mandateRegistrationForm.handleSubmit(
        (value) => {
            setMandateDetails(value)
            // setActiveFundSetupStep(EFundSetupSteps.nomineeDetails)
            setShowMandateResult(true)
        }
    )
    return { mandateRegistrationForm, onMandateFormSubmit }
}
