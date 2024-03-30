import { useNavigate } from 'react-router-dom'
import { FormStepper, Header } from 'src/components'
import {
    EFixedDepositSteps,
    useCustomerContext,
    useFixedDepositContext,
} from 'src/providers'
import { FdInstructions, OtherInstructions } from '.'

const FixedDepositSteps = [
    'Nominee Details',
    'Other Instructions',
] as EFixedDepositSteps[]

export const FdInvestStepper = () => {
    const navigate = useNavigate()
    const { customerData } = useCustomerContext()
    const { activeStep, setActiveStep } = useFixedDepositContext()

    return (
        <>
            <Header
                options={{
                    text: {
                        title: 'Fixed Deposit Investment',
                        subtitle: customerData?.fullName,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />

            <FormStepper
                onChange={(step) => setActiveStep(step)}
                steps={FixedDepositSteps.map((step) => ({
                    label: step,
                    value: step,
                }))}
                showControls
                activeStep={activeStep}
                disableNext={
                    activeStep !== EFixedDepositSteps.nomineeDetails ||
                    !FixedDepositSteps?.length
                }
            />
            {activeStep === EFixedDepositSteps.nomineeDetails && (
                <FdInstructions />
            )}
            {activeStep === EFixedDepositSteps.otherInstructions && (
                <OtherInstructions />
            )}
        </>
    )
}
