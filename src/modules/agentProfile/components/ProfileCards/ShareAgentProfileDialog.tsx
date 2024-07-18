import { Close, ContentCopy } from '@mui/icons-material'
import {
    Box,
    Button,
    Dialog,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useLoginStore } from 'src/providers'

export const ShareAgentProfileDialog = ({
    isProfileDetailsDialogOpen,
    handleProfileDialogOpen,
}: {
    isProfileDetailsDialogOpen: boolean
    handleProfileDialogOpen: () => void
}) => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { loggedInData: userLoggedInData } = useLoginStore()
    return (
        <Dialog
            open={isProfileDetailsDialogOpen}
            onClose={handleProfileDialogOpen}
            PaperProps={{ style: { padding: theme.spacing(3) } }}
        >
            <Stack
                sx={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                }}
            >
                <Typography variant="h5">
                    Share contact info & performance stats!
                </Typography>
                <IconButton onClick={handleProfileDialogOpen}>
                    <Close />
                </IconButton>
            </Stack>
            <Typography variant="body2" sx={{ fontSize: '14px', mt: 2 }}>
                Useful to establish your credibility with potential clients.
            </Typography>

            <Box>
                <Typography
                    variant="body1"
                    sx={{ fontWeight: 700, mt: 2, fontSize: '11px' }}
                >
                    THIS INCLUDES
                </Typography>

                <Stack flexDirection="row" gap={1} py={0.5}>
                    <Box component="img" src="/assets/icons/new_releases.svg" />
                    <Typography pt={0.2}>Contact Info</Typography>
                </Stack>

                <Stack flexDirection="row" gap={1} py={0.5}>
                    <Box component="img" src="/assets/icons/new_releases.svg" />
                    <Typography pt={0.2}>Sales Rank</Typography>
                </Stack>

                <Stack flexDirection="row" gap={1} py={0.5}>
                    <Box component="img" src="/assets/icons/new_releases.svg" />
                    <Typography pt={0.2}>Star Ratings</Typography>
                </Stack>

                <Stack flexDirection="row" gap={1} py={0.5}>
                    <Box component="img" src="/assets/icons/new_releases.svg" />
                    <Typography pt={0.2}>Reviews</Typography>
                </Stack>
            </Box>

            <Typography variant="body1" sx={{ mt: 2, lineHeight: 1.7 }}>
                Note - This shareable profile link would not contain any details
                about your billables and commissions.
            </Typography>

            <Button
                variant="contained"
                sx={{ mt: 2, textTransform: 'lowercase' }}
                endIcon={<ContentCopy />}
            >
                https://wealth-right...
            </Button>
            <Button
                sx={{ mt: 2, color: theme.palette.common.white }}
                variant="outlined"
            >
                SEND VIA WHATSAPP
            </Button>
            <Button
                sx={{ mt: 2, color: theme.palette.common.white }}
                variant="text"
                onClick={() =>
                    navigate(
                        `/${userLoggedInData?.userid}/agent-profile/details`
                    )
                }
            >
                SEE PREVIEW
            </Button>
        </Dialog>
    )
}
