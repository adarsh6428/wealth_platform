import { useForm } from 'react-hook-form'
import {
    EInsuranceSteps,
    useLifeInsuranceQuotationContext,
} from 'src/providers/lifeInsuranceQuotation'
import { IPaymentPlanDetailsForm } from 'src/utilities'

export const usePaymentPlanDetails = () => {
    const { setActiveStep } = useLifeInsuranceQuotationContext()
    const handleSubmit = useForm<IPaymentPlanDetailsForm>()
    const planDetailForm = useForm<IPaymentPlanDetailsForm>({})

    const onPlanDetailSubmit = (data: IPaymentPlanDetailsForm) => {
        setActiveStep(EInsuranceSteps.additionalDetails)
    }
    return {
        planDetailForm,
        registerPlanDetail: planDetailForm.register,
        watchPlanDetail: planDetailForm.watch,
        handlePaymentPlanDetailsSubmit: handleSubmit.handleSubmit,
        onPlanDetailSubmit,
    }
}
