import { MoreVert } from '@mui/icons-material'
import { Box, Container, Stack } from '@mui/material'
import { FormStepper, Header } from 'src/components'
import { useProposalContext } from 'src/providers/proposal'
import { RenderForm } from './RenderForm'

export const ProposalForm = () => {
    const { activeStep, setActiveStep, stepGroups } = useProposalContext()
    if (!stepGroups) return
    return (
        <Container sx={{ px: 0 }}>
            <Stack minHeight="100dvh">
                <Header
                    variant="secondary"
                    options={{
                        text: {
                            title: 'Proposal Form',
                            subtitle: '#249829-39401 |  Rohan Sharma',
                        },
                        icon: {
                            primary: (
                                <Box
                                    component="img"
                                    src="/assets/icons/save.svg"
                                />
                            ),
                            secondary: <MoreVert />,
                        },
                    }}
                />
                <FormStepper
                    variant="secondary"
                    onChange={(step) => setActiveStep(step)}
                    steps={stepGroups}
                    activeStep={activeStep}
                    showControls
                />
                <RenderForm />
            </Stack>
        </Container>
    )
}
