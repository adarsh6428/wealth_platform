import { AssuredWorkload, FilterList } from '@mui/icons-material'
import {
    Box,
    CircularProgress,
    Container,
    Divider,
    Grid,
    IconButton,
    Menu,
    MenuItem,
    Stack,
    Typography,
} from '@mui/material'
import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Header } from 'src/components'
import { useCountryContext } from 'src/providers'
import { IGetSPHoldings, Nullable } from 'src/utilities'
import { useAgentMfAUMDashboard } from '../hooks'
import { AumSIPChart } from './AumSIPChart'
import { TotalSystematicHoldingDialog } from './TotalSystematicHoldingDialog'

export const AgentMfAUMDashboard = () => {
    const navigate = useNavigate()
    const {
        agentAUMData,
        filteredAUMData,
        setFilteredAUMData,
        filteredActiveSIPData,
        setFilteredActiveSIPData,
        filteredAvgSIPData,
        setFilteredAvgSIPData,
        totalSIPHoldings,
        totalSTPHoldings,
        totalSWPHoldings,
        getGenerateSystematicInvestmentsReport,
        isLoading,
        graphLoading,
        docPath,
    } = useAgentMfAUMDashboard()
    const { agentId } = useParams()
    const { formatCurrency } = useCountryContext()
    const [selectedMonths, setSelectedMonths] = useState<number>(9)
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    const [serachParam] = useSearchParams()
    const [currentSPType, setCurrentSPType] = useState(
        serachParam.get('type') ?? ''
    )

    const getDataForSystematicDialog = () => {
        if (currentSPType === 'SIP') return totalSIPHoldings
        if (currentSPType === 'STP') return totalSTPHoldings
        if (currentSPType === 'SWP') return totalSWPHoldings
        return {} as Nullable<IGetSPHoldings>
    }
    const currentSPData = getDataForSystematicDialog()

    const extractData = (months: number) => {
        if (!agentAUMData) return

        const { aumGrowthCharts } = agentAUMData
        const filteredAUM = aumGrowthCharts.slice(-months)
        setFilteredAUMData(filteredAUM)

        const filteredActiveSIP = filteredActiveSIPData.slice(-months)
        setFilteredActiveSIPData(filteredActiveSIP)

        const filteredAvgSIP = filteredAvgSIPData.slice(-months)
        setFilteredAvgSIPData(filteredAvgSIP)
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

    const chartData = [
        {
            id: 1,
            title: 'AUM Growth',
            labelText: 'AUM is',
            values: filteredAUMData.map((item) => item.value),
            period: filteredAUMData.map((item) => item.labelName),
        },
        {
            id: 2,
            title: 'Clients with Active SIPs',
            labelText: 'Total SIP Clients are',
            values: filteredActiveSIPData.map((item) => item.value),
            period: filteredActiveSIPData.map((item) => item.labelName),
        },
        {
            id: 3,
            title: 'Average SIP Amount',
            labelText: 'SIP amounts are',
            values: filteredAvgSIPData.map((item) => item.value),
            period: filteredAvgSIPData.map((item) => item.labelName),
        },
    ]
    return (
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
                                variant="body1"
                                sx={{ fontWeight: 'bold' }}
                            >
                                Total AUM
                            </Typography>
                            <Typography
                                variant="h4"
                                // sx={{ color: 'text.secondary' }}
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
                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                            Across {agentAUMData?.totalclient ?? 0} clients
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
                            // sx={{ color: 'text.secondary' }}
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
                {graphLoading ? (
                    <Box textAlign="center" my={3}>
                        <CircularProgress sx={{ color: 'common.white' }} />
                    </Box>
                ) : (
                    <Grid
                        container
                        spacing={2}
                        sx={{ marginLeft: '-16px !important' }}
                    >
                        {chartData.map((chart) => (
                            <AumSIPChart
                                key={chart.id}
                                title={chart.title}
                                labelText={chart.labelText}
                                dateX={chart.period}
                                scoreY={chart.values}
                            />
                        ))}
                    </Grid>
                )}

                <Stack gap={2} sx={{ marginBottom: '32px !important' }}>
                    <Typography variant="h5">
                        Ongoing Systematic Plans
                    </Typography>
                    {isLoading ? (
                        <Box textAlign="center" my={3}>
                            <CircularProgress sx={{ color: 'common.white' }} />
                        </Box>
                    ) : (
                        <>
                            <CommonSPCard
                                data={totalSIPHoldings}
                                type="SIP"
                                setCurrentSPType={setCurrentSPType}
                            />
                            <CommonSPCard
                                data={totalSTPHoldings}
                                type="STP"
                                setCurrentSPType={setCurrentSPType}
                            />
                            <CommonSPCard
                                data={totalSWPHoldings}
                                type="SWP"
                                setCurrentSPType={setCurrentSPType}
                            />
                        </>
                    )}
                </Stack>
            </Stack>
            <TotalSystematicHoldingDialog
                type={currentSPType}
                SPData={currentSPData}
                getGenerateSystematicInvestmentsReport={
                    getGenerateSystematicInvestmentsReport
                }
                docPath={docPath}
            />
        </Container>
    )
}

export const CommonSPCard = ({
    data,
    type,
    setCurrentSPType,
}: {
    data: Nullable<IGetSPHoldings>
    type: string
    setCurrentSPType: React.Dispatch<React.SetStateAction<string>>
}) => {
    if (!data) {
        return null
    }
    const { totalcount, totalClients } = data
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [searchParams, setSearchParams] = useSearchParams()

    return (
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
                <Typography variant="body1">Total {type}s</Typography>
                <Box
                    onClick={() => {
                        setCurrentSPType(type)
                        searchParams.set('type', `${type}`)
                        setSearchParams(searchParams, {
                            replace: false,
                        })
                    }}
                >
                    <Typography variant="overline" sx={{ color: 'info.light' }}>
                        View all
                    </Typography>
                </Box>
            </Stack>
            <Typography variant="h4">{totalcount}</Typography>
            <Divider />
            <Typography variant="body2">
                Across {totalClients} Clients
            </Typography>
        </Stack>
    )
}
