import { East, Public } from '@mui/icons-material'
import { Box, Chip, Stack, Typography } from '@mui/material'

export const AgentPublicInfoCard = () => (
    <Box className="light-card">
        <Stack flexDirection="row" justifyContent="space-between">
            <Stack flexDirection="row" gap={1} sx={{ pt: 0.5 }}>
                <Public />
                <Typography variant="h5">Public</Typography>
            </Stack>
            <Chip className="bg-green-btn" label="ON" />
        </Stack>
        <Stack className="content-between">
            <Typography variant="body2" sx={{ fontSize: '14px' }}>
                Useful to establish your credibility with potential clients.
            </Typography>
            <Typography
                variant="body2"
                // onClick={() =>
                //     navigate(
                //         `/${userLoggedInData?.userid}/agent-profile/earning`
                //     )
                // }
            >
                <East className="east-icon" />
            </Typography>
        </Stack>
    </Box>
)
