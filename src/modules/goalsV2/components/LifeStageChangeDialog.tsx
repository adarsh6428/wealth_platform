import {
    Box,
    Button,
    Card,
    Dialog,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Stack,
    Typography,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'

interface ILifeStageChangeDialogProps {
    openDialog: boolean
    handleDialogToggle: () => void
}

export const LifeStageChangeDialog: React.FC<ILifeStageChangeDialogProps> = ({
    openDialog,
    handleDialogToggle,
}) => {
    const navigate = useNavigate()
    const handleApprove = () => {
        navigate('/')
    }
    return (
        <Dialog
            PaperProps={{ sx: { borderRadius: 8 } }}
            open={openDialog}
            onClose={handleDialogToggle}
        >
            <DialogTitle fontSize={24}>
                New life stage change cancels the following goals...
            </DialogTitle>
            <DialogContent>
                <DialogContentText color="#94A3B8">
                    New Life Stage
                </DialogContentText>
                <Typography variant="body1" fontWeight={700}>
                    Married with Grown Up Children
                </Typography>
                <Card
                    sx={{
                        margin: '16px',
                        padding: '0px 16px 16px 16px',
                        backgroundColor: '#E2E8F080',
                    }}
                >
                    <Box
                        display="flex"
                        justifyContent="space-between"
                        alignItems="center"
                        mt={2}
                    >
                        <Typography>Travel Abroad</Typography>
                        <Typography>N/A</Typography>
                    </Box>

                    <hr style={{ marginTop: '16px' }} />

                    <Box
                        display="flex"
                        justifyContent="space-between"
                        alignItems="center"
                        mt={2}
                    >
                        <Typography>Dream Car</Typography>
                        <Typography>N/A</Typography>
                    </Box>
                </Card>

                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    mt={2}
                    gap={2}
                >
                    <Button
                        fullWidth
                        onClick={handleDialogToggle}
                        sx={{
                            backgroundColor: '#000000',
                            color: '#FFFFFF',
                        }}
                    >
                        CANCEL
                    </Button>
                    <Button
                        fullWidth
                        sx={{
                            backgroundColor: '#006681',
                            color: '#FFFFFF',
                        }}
                        onClick={handleApprove}
                    >
                        APPROVE
                    </Button>
                </Stack>
            </DialogContent>
        </Dialog>
    )
}
