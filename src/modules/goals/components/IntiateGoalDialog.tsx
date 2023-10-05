import {
    Box,
    Button,
    Card,
    Dialog,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Typography,
} from '@mui/material'

interface IntiateGoalDialogProps {
    openDialog: boolean
    handleDialogToggle: () => void
}

const IntiateGoalDialog: React.FC<IntiateGoalDialogProps> = ({
    openDialog,
    handleDialogToggle,
}) => (
    <Card sx={{ borderRadius: '20px' }}>
        <Dialog open={openDialog} onClose={handleDialogToggle}>
            <DialogTitle>
                New life stage change cancels the following goals...
            </DialogTitle>
            <DialogContent>
                <DialogContentText>New Life Stage</DialogContentText>
                <Typography>Married with Grown Up Children</Typography>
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

                <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mt={2}
                >
                    <Button
                        onClick={handleDialogToggle}
                        sx={{
                            backgroundColor: '#000000',
                            color: '#FFFFFF',
                            marginRight: '8px',
                            padding: '6px 16px 6px 16px ',
                        }}
                    >
                        CANCEL
                    </Button>
                    <Button
                        sx={{
                            backgroundColor: '#006681',
                            color: '#FFFFFF',
                            padding: '6px 16px 6px 16px ',
                            boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.30)',
                        }}
                    >
                        APPROVE
                    </Button>
                </Box>
            </DialogContent>
        </Dialog>
    </Card>
)

export default IntiateGoalDialog
