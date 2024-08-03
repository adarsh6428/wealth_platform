import { MoreVert } from '@mui/icons-material'
import { Box, Container, Stack } from '@mui/material'
import { FormStepper, Header } from 'src/components'
import { useCustomerContext } from 'src/providers'
import { useProposalContext } from 'src/providers/proposal'
import { RenderForm } from './RenderForm'

export const ProposalForm = () => {
    const {
        activeStepGroup,
        setActiveStepGroup,
        stepGroups,
        setActiveStepIndex,
        changeStep,
    } = useProposalContext()
    const { customerData } = useCustomerContext()
    if (!stepGroups) return
    return (
        <Container sx={{ px: 0 }}>
            <Stack minHeight="100dvh">
                <Header
                    variant="secondary"
                    options={{
                        text: {
                            title: 'Proposal Form',
                            subtitle: `#${customerData?.mobileNo} | ${customerData?.fullName}`,
                        },
                        icon: {
                            primary: (
                                <Box
                                    component="img"
                                    src="/assets/icons/save.svg"
                                    alt="save"
                                />
                            ),
                            secondary: <MoreVert />,
                        },
                    }}
                />
                <FormStepper
                    variant="secondary"
                    onChange={(step, direction) => {
                        changeStep(direction)
                    }}
                    steps={stepGroups}
                    activeStep={activeStepGroup}
                    showControls
                />
                <RenderForm />
            </Stack>
        </Container>
    )
}
