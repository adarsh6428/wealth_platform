import { OpenInFull, Share } from '@mui/icons-material'
import {
    Box,
    Button,
    CircularProgress,
    Dialog,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { useFnaGoalContext } from 'src/providers/fnaV2'

interface IFnaScoreProps {
    onShareClick: () => void
    open: boolean
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const IsLoading = () => (
    <Stack alignItems="center" direction="column" p={2} gap={2} pt={4} pb={4}>
        <Box
            height={90}
            width={90}
            component="img"
            src="/assets/images/logo.svg"
        />
        <Typography variant="h5" fontWeight={800}>
            Analysing financial health..
        </Typography>
        <Stack direction="column" gap={2}>
            <Stack direction="row" gap={2}>
                <CircularProgress
                    sx={{
                        color: 'common.lightGreen',
                        border: '2px solid',
                        borderColor: 'common.lightgreen',
                        borderRadius: '100%',
                    }}
                    size={20}
                    thickness={20}
                />
                <Typography variant="body1">
                    Financial Assessment Report{' '}
                </Typography>
            </Stack>
            <Stack direction="row" gap={2}>
                <CircularProgress
                    sx={{
                        color: 'common.lightGreen',
                        border: '2px solid',
                        borderColor: 'common.lightgreen',
                        borderRadius: '100%',
                    }}
                    size={20}
                    thickness={20}
                />
                <Typography variant="body1">
                    Financial Wellness Score{' '}
                </Typography>
            </Stack>
        </Stack>
    </Stack>
)

const Score = ({ score, onClick }: { score: number; onClick: () => void }) => {
    const color = () => {
        if (score < 4) return 'error.main'
        if (score >= 4 && score < 7) return 'error.dark'
        if (score > 7) return 'common.lightGreen'
    }
    const { isGeneratingPdf } = useFnaGoalContext()

    return (
        <Stack direction="column" gap={2} p={2}>
            <Stack bgcolor="primary.dark" p={2} borderRadius={3} gap={2}>
                <Stack
                    direction="row"
                    display="flex"
                    justifyContent="space-between"
                >
                    <Typography variant="h5" fontWeight={800}>
                        Financial <br /> Assessment <br /> Report
                    </Typography>
                    <Stack
                        bgcolor="background.paper"
                        height={100}
                        width={100}
                        borderRadius="100%"
                        justifyContent="center"
                        alignItems="center"
                        border="2px solid"
                        borderColor={color()}
                        direction="row"
                    >
                        <Typography
                            color={color()}
                            fontSize={36}
                            fontWeight={900}
                        >
                            {' '}
                            {score}{' '}
                        </Typography>
                        <Typography pt={2}> / 10</Typography>
                    </Stack>
                </Stack>
                <Button href="financial-analysis" fullWidth variant="contained">
                    View Analysis
                </Button>
            </Stack>
            <Stack direction="column" gap={1}>
                <Typography variant="h6">Other...</Typography>
                <Stack direction="row" justifyContent="space-between" gap={2}>
                    <Typography flex={1}>
                        Financial Assessment Report
                    </Typography>
                    <Stack
                        justifyContent="center"
                        alignSelf="center"
                        alignItems="center"
                        direction="row"
                        gap={2}
                    >
                        <IconButton href="assessment-report">
                            <OpenInFull color="info" />
                        </IconButton>
                        <Divider sx={{ height: 20 }} orientation="vertical" />
                        <IconButton onClick={onClick}>
                            {isGeneratingPdf ? (
                                <CircularProgress
                                    color="secondary"
                                    size="20px"
                                />
                            ) : (
                                <Share color="info" />
                            )}
                        </IconButton>
                    </Stack>
                </Stack>
            </Stack>
        </Stack>
    )
}
export const FnaScore = ({ open, setOpen, onShareClick }: IFnaScoreProps) => {
    const { clientFnaData, getClientFna, postUserFNA } = useFnaGoalContext()

    return (
        <Dialog
            onClose={() => setOpen(false)}
            fullWidth
            open={open}
            PaperProps={{
                sx: {
                    borderRadius: 4,
                },
            }}
        >
            {getClientFna?.isLoading || postUserFNA?.isLoading ? (
                <IsLoading />
            ) : (
                <Score
                    score={clientFnaData?.custFnaScore ?? 0}
                    onClick={onShareClick}
                />
            )}
        </Dialog>
    )
}
