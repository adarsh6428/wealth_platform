import { LightbulbOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Container,
    Divider,
    IconButton,
    LinearProgress,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'

export const AgentGoalDetails = () => {
    const navigate = useNavigate()

    return (
        <AgentGoalDetailStyle>
            <Header
                options={{
                    text: {
                        title: 'Goal Details',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />

            <Container sx={{ mt: 2 }}>
                <Typography variant="h4">Cross Selling Objective</Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                    Cross-sell at least 10 additional policies to existing
                    clients by the end of the year to increase policy diversity.
                </Typography>
                <Button fullWidth variant="contained" sx={{ mt: 2 }}>
                    Applicable Bonus ₹14,000
                </Button>

                <Stack
                    sx={{
                        background: '#047857',
                        p: 2,
                        flexDirection: 'row',
                        alignItems: 'flex-start',
                        gap: 2,
                        mt: 2,
                        borderRadius: 2,
                    }}
                >
                    <IconButton disableRipple>
                        <LightbulbOutlined />
                    </IconButton>
                    <Stack>
                        <Typography variant="h5">Pro Tip</Typography>
                        <Typography variant="body1">
                            You need to cross sell{' '}
                            <Typography
                                sx={{ fontWeight: 700, display: 'inline' }}
                            >
                                at least 2 products
                            </Typography>{' '}
                            in the{' '}
                            <Typography
                                sx={{ fontWeight: 700, display: 'inline' }}
                            >
                                next 3 weeks
                            </Typography>{' '}
                            to close this goal.
                        </Typography>
                    </Stack>
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Card sx={{ p: 2 }}>
                    <Typography variant="h5">Your Progress</Typography>
                    <LinearProgress
                        sx={{ mt: 2 }}
                        variant="determinate"
                        value={20}
                        color="warning"
                    />
                    <Stack className="content-between" sx={{ mt: 2 }}>
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                            5/10 COMPLETED
                        </Typography>
                        <Typography variant="body2">
                            24 Jan 23 - 24 Jan 24
                        </Typography>
                    </Stack>
                </Card>

                <Typography variant="h5" sx={{ mt: 3 }}>
                    Completed Transactions (5)
                </Typography>

                <Stack className="content-between" sx={{ mt: 2 }}>
                    <Stack>
                        <Typography variant="h6">Enhanced Cover</Typography>
                        <Typography variant="body2">Life Add-on</Typography>
                    </Stack>
                    <Typography variant="body2">23 Apr, 23</Typography>
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Stack className="content-between" sx={{ mt: 2 }}>
                    <Stack>
                        <Typography variant="h6">
                            CritiCare Plus Benefit
                        </Typography>
                        <Typography variant="body2">Health Add-on</Typography>
                    </Stack>
                    <Typography variant="body2">12 Apr, 23</Typography>
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Stack className="content-between" sx={{ mt: 2 }}>
                    <Stack>
                        <Typography variant="h6">Family Care Cover</Typography>
                        <Typography variant="body2">Health Add-on</Typography>
                    </Stack>
                    <Typography variant="body2">03 Apr, 23</Typography>
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Stack className="content-between" sx={{ mt: 2, gap: 2 }}>
                    <Stack>
                        <Typography variant="h6">
                            Accidental Total and Permanent Disability Benefit
                        </Typography>
                        <Typography variant="body2">Health Add-on</Typography>
                    </Stack>
                    <Typography variant="body2">01 Apr, 23</Typography>
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Stack className="content-between" sx={{ mt: 2 }}>
                    <Stack>
                        <Typography variant="h6">Critical Illness</Typography>
                        <Typography variant="body2">Health Add-on</Typography>
                    </Stack>
                    <Typography variant="body2">01 Apr, 23</Typography>
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Button variant="contained" fullWidth sx={{ mb: 3 }}>
                    Contact Support
                </Button>
            </Container>
        </AgentGoalDetailStyle>
    )
}

const AgentGoalDetailStyle = styled(Box)(() => ({
    '.content-between': {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
}))
