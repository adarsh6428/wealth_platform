import { Close } from '@mui/icons-material'
import {
    Box,
    Button,
    Dialog,
    Divider,
    Fab,
    Stack,
    Typography,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { ButtonContainer, DarkPaper, Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import { fundSetupSteps } from './mutualFundsSetup'

interface IProps {
    isPending: boolean
}
export const MutualFundsSetupStatus: React.FC<IProps> = ({
    isPending = true,
}: IProps) => {
    const navigate = useNavigate()
    const { isFundSetupStatusOpen, setIsFundSetupStatusOpen } =
        useMutualFundsContext()
    const { isMobile } = useViewPort()
    return (
        <Dialog
            open={isFundSetupStatusOpen}
            fullScreen={isMobile}
            PaperComponent={DarkPaper}
        >
            <Header
                centerAligned={false}
                disableBack
                options={{
                    icon: {
                        secondary: <Close />,
                    },
                    text: {
                        title: 'Mutual Fund Setup',
                        subtitle: 'Rohan Vikram Sharma',
                    },
                    iconAction: {
                        secondary: () => setIsFundSetupStatusOpen(false),
                    },
                }}
            />
            <Stack p={2} direction="column" gap={2}>
                <Stack
                    p={2}
                    bgcolor="background.paper"
                    border="1px solid"
                    borderColor="info.main"
                    justifyContent="center"
                    alignItems="center"
                    borderRadius={4}
                    gap={1}
                >
                    <Fab
                        sx={{
                            height: 70,
                            width: 70,
                            backgroundColor: isPending
                                ? 'error.dark'
                                : 'common.incomeLeft',
                        }}
                    >
                        <Box
                            component="img"
                            src="/assets/icons/emergency_icon.svg"
                        />
                    </Fab>
                    <Typography variant="overline" fontSize={16}>
                        {isPending
                            ? 'MUTUAL FUND SETUP PENDING'
                            : 'MUTUAL FUND SETUP COMPLETED'}
                    </Typography>
                </Stack>
                {isPending && (
                    <Typography variant="h5" fontWeight={800}>
                        Before first Mutual Fund purchase, following steps are
                        to be completed ...
                    </Typography>
                )}
                {fundSetupSteps.map((step, index) => (
                    <Stack key={step} direction="column" gap={2}>
                        <Stack direction="row" gap={2} alignItems="center">
                            <Fab
                                sx={{
                                    zIndex: 0,
                                    backgroundColor: 'info.main',
                                    height: 40,
                                    width: 40,
                                }}
                            >
                                <Typography variant="h6" fontWeight={800}>
                                    {index + 1}
                                </Typography>
                            </Fab>
                            <Typography variant="h6" fontWeight={800}>
                                {step}
                            </Typography>
                        </Stack>
                        {index !== fundSetupSteps.length - 1 && (
                            <Divider sx={{ borderColor: 'info.main' }} />
                        )}
                    </Stack>
                ))}
            </Stack>
            <ButtonContainer>
                <Button
                    onClick={() =>
                        isPending
                            ? setIsFundSetupStatusOpen(false)
                            : navigate('/mutual-funds')
                    }
                    variant="contained"
                    fullWidth
                >
                    {isPending ? ' Start Setup' : 'Continue With Purchase'}
                </Button>
            </ButtonContainer>
        </Dialog>
    )
}
