import { East } from '@mui/icons-material'
import { Card, IconButton, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'

export const AumGrowthCard = () => {
    const navigate = useNavigate()
    return (
        <Stack>
            <Stack className="content-between">
                <Typography variant="h5">Dashboards</Typography>
            </Stack>
            <Card sx={{ p: 2, borderRadius: 3 }}>
                <Stack
                    flexDirection="row"
                    justifyContent="space-between"
                    alignItems="center"
                >
                    <Typography variant="body2" sx={{ fontSize: '14px' }}>
                        Mutual Funds AUM & Growth
                    </Typography>
                    <IconButton
                        // onClick={() =>
                        //     navigate(
                        //         `/${userLoggedInData?.userid}/agent-profile/info`
                        //     )
                        // }
                        aria-label="delete"
                    >
                        <East className="east-icon" />
                    </IconButton>
                </Stack>
            </Card>
        </Stack>
    )
}
