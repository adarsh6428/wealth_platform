import { FormStepper } from 'src/components'
import {
    EHealthInsuranceMemberSteps,
    useHealthContext,
} from 'src/providers/health'
import { HealthHeader } from '../Common'
import { HealthInsuranceOtherDetails } from './CoverageOtherDetails'
import { HealthMemberCover } from './InsuredDetails'

export const HealthInsuranceMemberSteps = [
    'Member to Insure',
    'Other Details',
] as EHealthInsuranceMemberSteps[]

export function HealthMemberStepper() {
    const { activeStep, setActiveStep } = useHealthContext()

    return (
        <>
            <HealthHeader />
            <FormStepper
                variant="primary"
                activeStep={activeStep}
                onChange={(step) => setActiveStep(step)}
                showControls
                steps={HealthInsuranceMemberSteps.map((step) => ({
                    label: step,
                    value: step,
                }))}
                disableNext={
                    activeStep !== EHealthInsuranceMemberSteps.insureMember ||
                    !HealthInsuranceMemberSteps?.length
                }
            />
            {activeStep === EHealthInsuranceMemberSteps.insureMember && (
                <HealthMemberCover />
            )}
            {activeStep === EHealthInsuranceMemberSteps.otherDetails && (
                <HealthInsuranceOtherDetails />
            )}
        </>
    )
}
