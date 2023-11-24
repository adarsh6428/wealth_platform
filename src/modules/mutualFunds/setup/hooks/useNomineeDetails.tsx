import { useForm } from 'react-hook-form'
import { useMutualFundsContext } from 'src/providers/mutualFunds'

export const useNomineeDetails = () => {
    const { setIsMutualFundSetupComplete, setIsFundSetupStatusOpen } =
        useMutualFundsContext()
    const nomineeDetailsForm = useForm({
        defaultValues: {
            nominees: [
                {
                    name: '',
                    relation: '',
                    dob: new Date(),
                    pan: '',
                    authenticationMode: '',
                    leiNumber: '',
                    leiValidity: new Date(),
                },
            ],
        },
    })

    const handleNext = nomineeDetailsForm.handleSubmit((values) => {
        console.log(values)
        setIsMutualFundSetupComplete(true)
        setIsFundSetupStatusOpen(true)
    })
    return { nomineeDetailsForm, handleNext }
}
