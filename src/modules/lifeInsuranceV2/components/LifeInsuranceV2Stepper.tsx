import { ArrowBack, MoreVert } from '@mui/icons-material'
import { Container } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { FormStepper, Header } from 'src/components'
import { ELifeInsuranceSteps, useLifeInsuranceContext } from 'src/providers'
import { Document } from './Document'
import { HealthInfo } from './HealthInfo'
import { PersonalInfo } from './PersonalInfo'

export const LifeInsuranceSteps = [
    'Personal Information',
    'Health Information',
    'Document',
] as ELifeInsuranceSteps[]

export function LifeInsuranceV2Stepper() {
    const { activeStep, setActiveStep } = useLifeInsuranceContext()
    const navigate = useNavigate()

    return (
        <Container sx={{ padding: 0, margin: 0 }}>
            <Header
                options={{
                    text: {
                        title: 'Life Insurance',
                        subtitle: 'Rohan Sharma - 22F - Non Smoking - 20L',
                    },
                    icon: {
                        primary: <ArrowBack />,
                        secondary: <MoreVert />,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            <FormStepper
                variant="secondary"
                showControls
                onChange={(step) => setActiveStep(step)}
                steps={LifeInsuranceSteps.map((step) => ({
                    label: step,
                    value: step,
                }))}
                activeStep={activeStep}
            />
            {activeStep === ELifeInsuranceSteps.personalInfo && (
                <PersonalInfo />
            )}
            {activeStep === ELifeInsuranceSteps.healthInfo && <HealthInfo />}
            {activeStep === ELifeInsuranceSteps.document && <Document />}
        </Container>
    )
}
