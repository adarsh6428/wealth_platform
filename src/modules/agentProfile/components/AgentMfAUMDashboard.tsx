import styled from '@emotion/styled'
import { AssuredWorkload, FilterList } from '@mui/icons-material'
import {
    Box,
    Container,
    Divider,
    IconButton,
    Menu,
    MenuItem,
    Stack,
    Typography,
} from '@mui/material'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Header } from 'src/components'
import { useCountryContext } from 'src/providers'
import { useAgentMfAUMDashboard } from '../hooks'
import { AumSIPChart } from './AumSIPChart'

export const AgentMfAUMDashboard = () => {
    const navigate = useNavigate()
    const { agentAUMData, filteredAUMData, setFilteredAUMData } =
        useAgentMfAUMDashboard()
    const { agentId } = useParams()
    const { formatCurrency } = useCountryContext()
    const [selectedMonths, setSelectedMonths] = useState<number>(9)
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

    const extractData = (months: number) => {
        if (!agentAUMData) return

        const { aumGrowthCharts } = agentAUMData
        const filtered = aumGrowthCharts.slice(-months)
        setFilteredAUMData(filtered)
    }

    const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget)
    }

    const handleMenuClose = () => {
        setAnchorEl(null)
    }

    const handleMenuItemClick = (months: number) => {
        setSelectedMonths(months)
        extractData(months)
        handleMenuClose()
    }

    const PeriodArray = filteredAUMData.map((item) => item.labelName)
    const ValuesArray = filteredAUMData.map((item) => item.aumMonth)

    const chartData = [
        {
            id: 1,
            title: 'AUM Growth',
            labelText: 'AUM is',
            values: ValuesArray,
            period: PeriodArray,
        },
        {
            id: 2,
            title: 'Clients with Active SIPs',
            labelText: 'Total SIP Clients are',
            values: [10, 10, 12, 11, 11],
            period: ['jan', 'feb', 'mar', 'apr', 'may'],
        },
        {
            id: 3,
            title: 'Average SIP Amount',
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
                                    {formatCurrency(
                                        Math.trunc(
                                            (agentAUMData?.totalAUM ?? 0) * 100
                                        ) / 100,
                                        {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        }
                                    )}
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
                                Across {agentAUMData?.totalClient ?? 0} clients
                            </Typography>
                            <Link
                                to={`/${agentId}/agent-profile/all-clients-holdings`}
                                style={{ textDecoration: 'none' }}
                            >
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
                                Over the past {selectedMonths} months
                            </Typography>
                        </Stack>
                        <IconButton onClick={handleMenuClick}>
                            <FilterList color="info" />
                        </IconButton>
                        <Menu
                            anchorEl={anchorEl}
                            open={Boolean(anchorEl)}
                            onClose={handleMenuClose}
                        >
                            {[3, 6, 9].map((months) => (
                                <MenuItem
                                    key={months}
                                    selected={selectedMonths === months}
                                    onClick={() => handleMenuItemClick(months)}
                                    sx={{
                                        fontWeight:
                                            selectedMonths === months
                                                ? 'bold'
                                                : 'normal',
                                    }}
                                >
                                    {months} Months
                                </MenuItem>
                            ))}
                        </Menu>
                    </Stack>
                    <Stack>
                        {chartData.map((chart) => (
                            <AumSIPChart
                                key={chart.id}
                                title={chart.title}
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
