import { Box, Stack, Typography, useTheme } from '@mui/material'
import { Line } from 'react-chartjs-2'
import { FormProvider } from 'react-hook-form'
import { DropDown } from 'src/components'
import { generateColorPallets } from 'src/utilities'
import { DefaultAgentOption } from '../constant'
import { useAgentManagerPipeLine } from '../hooks'

const filledDataSet = (label: string[] | string[][]) => {
    const customData = []
    const defaultConfig = {
        fill: 0,
        tension: 0,
        pointRadius: 0,
    }
    const colorPallets = generateColorPallets(29, 135, 105, label?.length)
    for (let i = 1; i < label.length; i += 1) {
        customData.push({
            data: [
                {
                    x: label[i - 1],
                    y: 0,
                },
                {
                    x: label[i],
                    y: 0,
                },
            ],
            backgroundColor: colorPallets[i - 1],
            ...defaultConfig,
        })
    }
    return customData
}

export const AgentManagerPipeLine = () => {
    const theme = useTheme()
    const { agentData, pipeLineChartData, allUserOption, agentDropDownForm } =
        useAgentManagerPipeLine()
    return (
        <>
            <Stack direction="row" gap={2} alignItems="center">
                <Typography
                    fontSize={36}
                    fontWeight={900}
                    sx={{ whiteSpace: { md: 'nowrap' } }}
                >
                    Pipelines Status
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
            <Stack gap={3}>
                {pipeLineChartData.map((item) => (
                    <Stack
                        direction="column"
                        gap={2}
                        flex={1}
                        key={item.label}
                        width="100%"
                    >
                        <Typography variant="h4">{item.label}</Typography>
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
                                    maxHeight: 400,
                                }}
                                options={{
                                    scales: {
                                        x: {
                                            display: true,
                                            position: 'top',
                                            ticks: {
                                                color: `${theme.palette.common.white}`,
                                                font: {
                                                    size: 12,
                                                },
                                                maxRotation: 0,
                                                minRotation: 0,
                                                align: 'start',
                                            },
                                            alignToPixels: true,
                                            grid: {
                                                display: false,
                                            },
                                        },
                                        y: {
                                            display: false,
                                            grid: {
                                                display: false,
                                            },
                                        },
                                    },
                                    plugins: {
                                        legend: {
                                            display: false,
                                        },
                                    },
                                }}
                                data={{
                                    labels: item.xLabel,
                                    // labels: [],
                                    datasets: [
                                        {
                                            // label: 'NAV',
                                            label: '',
                                            data: item.data.map(
                                                (
                                                    value: string,
                                                    index: number
                                                ) => ({
                                                    x: item.xLabel[index],
                                                    y: value,
                                                })
                                            ),
                                            fill: false,
                                            borderColor: `${theme.palette.common.incomeLeft}`,
                                            tension: 0,
                                            pointRadius: 1,
                                            borderWidth: 1.5,
                                        },
                                        ...filledDataSet(item.xLabel),
                                    ],
                                }}
                            />
                        </Stack>
                    </Stack>
                ))}
            </Stack>
        </>
    )
}
