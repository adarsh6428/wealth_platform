import { East } from '@mui/icons-material'
import { Card, Stack, Typography } from '@mui/material'

export const MonthsEarning = () => (
    <Stack>
        <Stack className="content-between">
            <Typography variant="h5">This Month&apos;s Earnings</Typography>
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
        <Card sx={{ p: 2, borderRadius: 3 }}>
            <Stack>
                <Typography variant="h4">₹34,230</Typography>
                <Typography variant="body2">Total Earnings</Typography>
            </Stack>
        </Card>
    </Stack>
)
