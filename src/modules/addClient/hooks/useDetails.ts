import { useForm } from 'react-hook-form'
import { EAddClientSteps } from 'src/providers'
import { ESmokingStatus, IAddDetailForm, LabelWithValue } from 'src/utilities'

export const SmokingStatusOption: Array<LabelWithValue<ESmokingStatus>> = [
    {
        label: 'Non-smoker',
        value: ESmokingStatus.nonSmoker,
    },
    {
        label: 'Smoker',
        value: ESmokingStatus.smoker,
    },
]
export const useDetails = ({
    setActiveStep,
}: {
    setActiveStep: React.Dispatch<EAddClientSteps>
}) => {
    const { handleSubmit } = useForm<IAddDetailForm>()
    const onAddDetailsSubmit = (data: IAddDetailForm) => {
        setActiveStep(EAddClientSteps.addDoc)
        console.log('data is submitted')
    }
    const form = useForm<IAddDetailForm>({
        defaultValues: {
            smokingStatus: null,
            email: '',
            phone: '',
            bankAccountHolder: '',
            bankAccountNumber: '',
            bankIfscCode: '',
        },
    })
    return { form, handleSubmit, onAddDetailsSubmit }
}
