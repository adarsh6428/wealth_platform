import { East } from '@mui/icons-material'
import { Card, IconButton, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useLoginStore } from 'src/providers'

export const AumGrowthCard = () => {
    const navigate = useNavigate()
    const { loggedInData: userLoggedInData } = useLoginStore()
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
                    <Typography variant="h6">
                        Mutual Funds AUM & Growth
                    </Typography>
                    <IconButton
                        onClick={() =>
                            navigate(
                                `/${userLoggedInData?.userid}/agent-profile/mf-dashboard`
                            )
                        }
                        aria-label="delete"
                    >
                        <East />
                    </IconButton>
                </Stack>
            </Card>
        </Stack>
    )
}
