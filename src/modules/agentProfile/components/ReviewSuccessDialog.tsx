import { Check } from '@mui/icons-material'
import {
    Box,
    Container,
    Dialog,
    Stack,
    styled,
    Typography,
} from '@mui/material'
import { useViewPort } from 'src/hooks'

interface IDialogProps {
    openDialog: boolean
}

export function ReviewSuccessDialog({ openDialog }: IDialogProps) {
    const { isMobile } = useViewPort()

    return (
        <Dialog
            open={openDialog}
            fullScreen={isMobile}
            PaperProps={{ component: DialogPaper }}
        >
            <Container sx={{ px: 0 }}>
                <Stack px={2} pb={5}>
                    <GreenCheckMark>
                        <Check sx={{}} />
                    </GreenCheckMark>
                    <Box fontSize={24} fontWeight="fontWeightBold">
                        Your review has been submitted successfully!
                    </Box>
                    <Typography
                        variant="body2"
                        color="common.lightgrey"
                        sx={{ mt: 2, mb: 3 }}
                    >
                        Thank you for your feedback. We value your input and are
                        committed to improving.
                    </Typography>
                </Stack>
            </Container>
        </Dialog>
    )
}

const DialogPaper = styled('div')(({ theme }) => ({
    backgroundColor: theme.palette.background.default,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
}))

const GreenCheckMark = styled(Stack)(({ theme }) => ({
    borderRadius: '50%',
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(2),
    alignSelf: 'center',
    height: 100,
    width: 100,
    backgroundColor: theme.palette.common.themeBgGreen,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
}))
