import { useForm } from 'react-hook-form'
import { EAddClientSteps } from 'src/providers'
import { ISummaryDetails } from 'src/utilities'

export const useSummaryDetails = ({
    setActiveStep,
}: {
    setActiveStep: React.Dispatch<EAddClientSteps>
}) => {
    const handleSubmit = useForm<ISummaryDetails>()
    const summaryDetailsForm = useForm<ISummaryDetails>({
        defaultValues: {
            clientAadhar: null,
            clientPan: null,
            clientName: null,
            clientDob: null,
            clientAddress: null,
            addressConfirmation: false,
            gender: null,
        },
    })

    const onSummaryDetailsSubmit = (data: ISummaryDetails) => {
        setActiveStep(EAddClientSteps.addDetail)
    }

    return {
        ...summaryDetailsForm,
        registerSummary: summaryDetailsForm.register,
        watchSummary: summaryDetailsForm.watch,
        onSummaryDetailsSubmit,
        handleSummarySubmit: handleSubmit.handleSubmit,
    }
}
