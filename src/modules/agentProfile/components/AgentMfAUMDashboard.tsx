import styled from '@emotion/styled'
import { AssuredWorkload, FilterList } from '@mui/icons-material'
import {
    Box,
    Container,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { AumSIPChart } from './AumSIPChart'

export const AgentMfAUMDashboard = () => {
    const navigate = useNavigate()
    const chartData = [
        {
            id: 1,
            title: 'AUM Growth',
            status: 'improving',
            labelText: 'AUM is',
            values: [10, 20, 30, 40, 50],
            period: ['jan', 'feb', 'mar', 'apr', 'may'],
        },
        {
            id: 2,
            title: 'Clients with Active SIPs',
            status: 'stagnant',
            labelText: 'Total SIP Clients are',
            values: [10, 10, 12, 11, 11],
            period: ['jan', 'feb', 'mar', 'apr', 'may'],
        },
        {
            id: 3,
            title: 'Average SIP Amount',
            status: 'decreasing',
            labelText: 'SIP amounts are',
            values: [50, 45, 40, 30, 20],
            period: ['jan', 'feb', 'mar', 'apr', 'may'],
        },
    ]
    return (
        <AgentAUMStyles>
            <Container sx={{ px: 0 }}>
                <Header
                    options={{
                        text: {
                            title: 'Mutual Funds AUM & Growth',
                        },
                        iconAction: {
                            primary: () => navigate(-1),
                        },
                    }}
                />
                <Stack p={2} spacing={3}>
                    <Stack
                        bgcolor="background.paper"
                        borderRadius={4}
                        direction="column"
                        gap={2}
                        p={2}
                    >
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                        >
                            <Stack spacing={1}>
                                <Typography
                                    variant="h6"
                                    sx={{ fontWeight: 'bold' }}
                                >
                                    Total AUM
                                </Typography>
                                <Typography
                                    variant="h6"
                                    sx={{ color: 'text.secondary' }}
                                >
                                    $ 1,90,49,149
                                </Typography>
                            </Stack>
                            <Box
                                sx={{
                                    borderRadius: 10,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    bgcolor: 'primary.dark',
                                    padding: 2,
                                }}
                            >
                                <AssuredWorkload />
                            </Box>
                        </Stack>
                        <Divider />
                        <Stack
                            direction="row"
                            alignItems="center"
                            justifyContent="space-between"
                        >
                            <Typography
                                variant="h6"
                                sx={{ fontWeight: 'bold' }}
                            >
                                Across 36 clients
                            </Typography>
                            <Link to="/" style={{ textDecoration: 'none' }}>
                                <Typography color="info.main" fontWeight={700}>
                                    View all
                                </Typography>
                            </Link>
                        </Stack>
                    </Stack>

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Stack spacing={1}>
                            <Typography variant="h5">
                                AUM & SIP Growth Metrics
                            </Typography>
                            <Typography
                                variant="body1"
                                sx={{ color: 'text.secondary' }}
                            >
                                Over the past 9 months
                            </Typography>
                        </Stack>
                        <IconButton>
                            <FilterList color="info" />
                        </IconButton>
                    </Stack>
                    <Stack>
                        {chartData.map((chart, index) => (
                            <AumSIPChart
                                key={chart.id}
                                title={chart.title}
                                status={chart.status}
                                labelText={chart.labelText}
                                dateX={chart.period}
                                scoreY={chart.values}
                            />
                        ))}
                    </Stack>
                </Stack>
            </Container>
        </AgentAUMStyles>
    )
}
const AgentAUMStyles = styled(Box)(({ theme }) => ({}))
