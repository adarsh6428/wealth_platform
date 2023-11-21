import { Box } from '@mui/material'
// import { FormStepper } from 'src/components'

// export const HealthInsuranceSteps = [
//     'Member to Insure',
//     'Other Details',
// ] as EHealthInsuranceSteps[]

export function HealthMemberStepper() {
    return (
        <Box>
            test
            {/* <FormStepper
            disableNext={
                activeStep !== EHealthInsuranceSteps.insureMember || !HealthInsuranceSteps?.length
            }
            showControls
            variant="secondary"
            onChange={(step) => setActiveStep(step)}
            steps={HealthInsuranceSteps.map((step) => ({ label: step, value: step }))}
            activeStep={activeStep}

        >
            {activeStep === EHealthInsuranceSteps.insureMember && <HealthMemberCover />}
            {activeStep === EHealthInsuranceSteps.otherDetails && <HealthMemberCover />}
        </FormStepper> */}
        </Box>
    )
}
