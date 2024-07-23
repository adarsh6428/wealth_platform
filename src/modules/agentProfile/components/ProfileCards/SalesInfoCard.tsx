import { East } from '@mui/icons-material'
import { Box, Card, Stack, Typography } from '@mui/material'
import { differenceInDays } from 'date-fns'
import { SemiPerformanceProgress } from 'src/components'
import { useAgentProfileBeltPerformance } from '../../hooks'

export const SalesCardInfo = () => {
    const { profilePerformanceRes, apiBeltData, beltNameMap } =
        useAgentProfileBeltPerformance()

    return (
        <Stack>
            <Stack className="content-between">
                <Typography variant="h5">
                    This Month&apos;s Sales Performance
                </Typography>
                <Typography
                    variant="body2"
                    // onClick={() =>
                    //     navigate(
                    //         `/${userLoggedInData?.userid}/agent-profile/performance-tier`
                    //     )
                    // }
                >
                    <East className="east-icon" />
                </Typography>
            </Stack>
            <Card
                sx={{ p: 3 }}
                // onClick={() =>
                //     navigate(
                //         `/${userLoggedInData?.userid}/agent-profile/sales`
                //     )
                // }
            >
                <Box sx={{ textAlign: 'center', mb: -16 }}>
                    <SemiPerformanceProgress
                        size={280}
                        progressValue={
                            profilePerformanceRes?.userPerformanceDetails
                                ?.performanceValue
                                ? parseInt(
                                      profilePerformanceRes
                                          ?.userPerformanceDetails
                                          ?.performanceValue ?? 0,
                                      10
                                  )
                                : 0
                        }
                        maxValue={40}
                        thickness={2}
                    />
                </Box>
                <Box className="blackBoard-btn">
                    <Typography variant="h6">
                        {beltNameMap[apiBeltData]?.name}
                    </Typography>
                </Box>
                <Typography variant="h6">
                    {`Longest Sales Streak: ${profilePerformanceRes?.userPerformanceDetails?.longestSalesStreak} days`}
                </Typography>
                <Typography variant="body2" sx={{ fontSize: '11px' }}>
                    {`${
                        profilePerformanceRes?.userPerformanceDetails
                            ?.longestSalesStartDate
                    } - ${
                        profilePerformanceRes?.userPerformanceDetails
                            ?.longestSalesEndDate
                    } (${differenceInDays(
                        new Date(),
                        new Date(
                            profilePerformanceRes?.userPerformanceDetails?.longestSalesEndDate.replace(
                                /(\d+)(st|nd|rd|th)/,
                                '$1'
                            ) ?? ''
                        )
                    )} days ago)`}
                </Typography>
            </Card>
        </Stack>
    )
}
