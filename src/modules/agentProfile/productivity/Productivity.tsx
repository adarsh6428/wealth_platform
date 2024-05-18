import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Box, Container, Stack, Tab, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { Leaderboard } from './Leaderboard'
import { Ranking } from './Ranking'
import { useProductivity } from './useProductivity'

export const Productivity = () => {
    const navigate = useNavigate()
    const { isMobile } = useViewPort()
    const {
        topAgentsData,
        agentPerformanceData,
        tabValue,
        userAgentPerformance,
        selectedMonth,
        handleChange,
        handleSelectMonth,
    } = useProductivity()
    return (
        <Container disableGutters={isMobile}>
            <Stack minHeight="100dvh">
                <Header
                    options={{
                        text: {
                            title: 'Productivity',
                        },
                        iconAction: {
                            primary: () => navigate(-1),
                        },
                    }}
                />
                <TabContext value={tabValue}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <TabList
                            sx={{ bgcolor: 'primary.dark' }}
                            variant="fullWidth"
                            onChange={handleChange}
                            textColor="inherit"
                            aria-label="lab API tabs example"
                            indicatorColor="secondary"
                        >
                            <Tab
                                label={
                                    <Typography
                                        textTransform="none"
                                        variant="h6"
                                    >
                                        Leaderboard
                                    </Typography>
                                }
                                value="leader"
                            />
                            <Tab
                                label={
                                    <Typography
                                        textTransform="none"
                                        variant="h6"
                                    >
                                        Your Rank (#{userAgentPerformance?.rank}
                                        )
                                    </Typography>
                                }
                                value="rank"
                            />
                        </TabList>
                    </Box>
                    <TabPanel
                        value="leader"
                        sx={{
                            p: 0,
                            flex: tabValue === 'leader' ? 1 : 'unset',
                            display: 'flex',
                            flexDirection: 'column',
                        }}
                    >
                        <Leaderboard
                            topAgentsData={topAgentsData}
                            handleSelectMonth={handleSelectMonth}
                            selectedMonth={selectedMonth}
                        />
                    </TabPanel>
                    <TabPanel
                        value="rank"
                        sx={{
                            p: 0,
                            flex: tabValue === 'rank' ? 1 : 'unset',
                            display: 'flex',
                            flexDirection: 'column',
                        }}
                    >
                        <Ranking
                            agentPerformance={
                                agentPerformanceData?.agentPerformances ?? []
                            }
                            rank={userAgentPerformance?.rank}
                            score={userAgentPerformance?.score}
                            selectedMonth={selectedMonth}
                        />
                    </TabPanel>
                </TabContext>
            </Stack>
        </Container>
    )
}
