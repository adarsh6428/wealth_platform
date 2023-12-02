import { MoreVert } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import { FormStepper, Header } from 'src/components'
import {
    EHealthInsuranceMemberSteps,
    useHealthInsuranceMemberContext,
} from 'src/providers/health'
import { HealthMemberCover } from '.'
import HealthInsuranceOtherDetails from './HealthInsuranceOtherDetails'

export const HealthInsuranceMemberSteps = [
    'Member to Insure',
    'Other Details',
] as EHealthInsuranceMemberSteps[]

export function HealthMemberStepper() {
    const { activeStep, setActiveStep } = useHealthInsuranceMemberContext()
    const navigate = useNavigate()

    return (
        <>
            <Header
                options={{
                    icon: {
                        secondary: <MoreVert />,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                    text: {
                        title: 'Indemnity Health Coverage',
                        subtitle: 'Rohan Sharma - 32M - Mumbai',
                    },
                }}
            />
            <FormStepper
                disableNext={
                    activeStep !== EHealthInsuranceMemberSteps.insureMember ||
                    !HealthInsuranceMemberSteps?.length
                }
                variant="primary"
                onChange={(step) => setActiveStep(step)}
                steps={HealthInsuranceMemberSteps.map((step) => ({
                    label: step,
                    value: step,
                }))}
                activeStep={activeStep}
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
