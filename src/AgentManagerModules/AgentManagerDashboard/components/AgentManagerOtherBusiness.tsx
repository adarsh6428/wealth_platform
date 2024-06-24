import { Box, Grid, Stack, Typography, useTheme } from '@mui/material'
import { Line } from 'react-chartjs-2'
import { FormProvider } from 'react-hook-form'
import { DropDown } from 'src/components'
import { DefaultAgentOption } from '../constant'
import { backgroundGradient } from '../helper.agentManager'
import { useOtherBusiness } from '../hooks'
import { BusinessCard } from './BusinessCard'

export const AgentManagerOtherBusiness = () => {
    const theme = useTheme()
    const {
        agentData,
        agentDropDownForm,
        allUserOption,
        mutualFundData,
        totalMutualFundData,
    } = useOtherBusiness()

    const otherBusinesses = [
        {
            label: 'Mutual Funds',
            details: {
                scoreLabel: 'Distinct Customers',
                score: Number(totalMutualFundData?.distinctCustomerCount || 0),
                total: totalMutualFundData?.sumOfCurrentValues ?? 0,
                variant: 'high' as const,
                // description: '21% higher than last 6 months',
                totalLabel: 'Sum Total AUM',
            },
        },
    ]

    const otherBusinessGraphData = [
        {
            labels:
                mutualFundData
                    ?.map(({ labelName }) => labelName)
                    .filter(Boolean) ?? [],
            label: 'MF Sold',
            graphYLabel: 'Number of MF sold',
            target: 30,
            data:
                mutualFundData
                    ?.filter(({ labelName }) => !!labelName)
                    .map(({ numberOfMFSold }) => numberOfMFSold) ?? [],
        },
    ]
    return (
        <>
            {/* <Typography fontSize={36} fontWeight={900}>
                Other Business
            </Typography> */}
            <Stack direction="row" gap={2} alignItems="center">
                <Typography
                    fontSize={36}
                    fontWeight={900}
                    sx={{ whiteSpace: { md: 'nowrap' } }}
                >
                    Other Business
                </Typography>
                <Box sx={{ flexGrow: 1, width: { md: '100%' } }} />
                <FormProvider {...agentDropDownForm}>
                    <DropDown
                        name="agent"
                        options={[
                            DefaultAgentOption,
                            {
                                label: `${agentData?.firstName} ${agentData?.lastName} (Self)`,
                                value: agentData?.userId,
                            },
                            ...allUserOption,
                        ]}
                    />
                </FormProvider>
            </Stack>
            <Grid container spacing={3} display="block">
                {otherBusinesses.map(({ label, details }, index) => (
                    <Grid
                        item
                        component={Stack}
                        key={label}
                        gap={1}
                        width="100%"
                        xs={12}
                        md={6}
                        direction="column"
                        order={{ xs: index + 1, md: 'unset' }}
                    >
                        <Typography variant="h4" fontWeight={800}>
                            {label}
                        </Typography>
                        <BusinessCard {...details} />
                    </Grid>
                ))}
                {otherBusinessGraphData.map((item, index) => (
                    <Grid
                        item
                        component={Stack}
                        direction="column"
                        gap={2}
                        flex={1}
                        key={item.label}
                        width="100%"
                        xs={12}
                        md={6}
                        order={{ xs: index + 1, md: 'unset' }}
                    >
                        <Stack
                            direction="row"
                            gap={1}
                            width="100%"
                            minHeight={350}
                            bgcolor="background.paper"
                            borderRadius={4}
                            alignItems="center"
                            p={2}
                        >
                            <Line
                                style={{
                                    width: '100%',
                                    height: '100%',
                                }}
                                options={{
                                    maintainAspectRatio: false,
                                    scales: {
                                        x: {
                                            display: true,
                                            title: {
                                                display: true,
                                                text: 'Months',
                                            },
                                        },
                                        y: {
                                            display: true,
                                            title: {
                                                display: true,
                                                text: item.graphYLabel,
                                            },
                                        },
                                    },
                                    plugins: {
                                        legend: {
                                            display: false,
                                        },
                                        annotation: {
                                            annotations: [
                                                {
                                                    type: 'line' as const,
                                                    borderColor: `${theme.palette.common.incomeLeft}`,
                                                    borderWidth: 2,
                                                    yMin: item.target,
                                                    yMax: item.target,
                                                    label: {
                                                        display: true,
                                                        content: 'TARGET',
                                                        backgroundColor:
                                                            'transparent',
                                                        position: 'end',
                                                        yAdjust: -6,
                                                    },
                                                },
                                            ],
                                        },
                                    },
                                }}
                                data={{
                                    labels: [
                                        'Jan',
                                        'Feb',
                                        'Mar',
                                        'Apr',
                                        'May',
                                        'Jun',
                                    ],
                                    datasets: [
                                        {
                                            label: item.label,
                                            data: item.data,
                                            fill: 'origin',
                                            borderColor: `${theme.palette.common.incomeLeft}`,
                                            tension: 0,
                                            pointRadius: 1,
                                            borderWidth: 1.5,
                                            backgroundColor: backgroundGradient,
                                        },
                                    ],
                                }}
                            />
                        </Stack>
                    </Grid>
                ))}
            </Grid>
        </>
    )
}
