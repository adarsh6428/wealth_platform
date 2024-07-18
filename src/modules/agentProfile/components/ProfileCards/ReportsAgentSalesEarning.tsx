import { East } from '@mui/icons-material'
import { Card, Divider, Typography } from '@mui/material'
import Stack from '@mui/material/Stack/Stack'

export const ReportsOfAgentSalesEarning = () => (
    <Stack>
        <Stack
            className="content-between"
            // onClick={() =>
            //     navigate(
            //         `/${userLoggedInData?.userid}/agent-profile/reports`
            //     )
            // }
        >
            <Typography variant="h5">Sales / Earnings Reports</Typography>
            <Typography variant="body2">
                <East className="east-icon" />
            </Typography>
        </Stack>
        <Card sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="h5">2 New Reports Ready</Typography>

            <Typography variant="h6" sx={{ mt: 2 }}>
                Sep &apos;23 - Monthly Sales
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '14px' }}>
                Auto-generated yesterday
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Typography variant="h6" sx={{ mt: 2 }}>
                Sep&apos; 23 - Average Premium Increase Goal Commisions
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '14px' }}>
                Auto-generated 23rd Sep, 23
            </Typography>
        </Card>
    </Stack>
)
