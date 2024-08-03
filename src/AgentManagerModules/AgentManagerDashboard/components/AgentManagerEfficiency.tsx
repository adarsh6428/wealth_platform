import { InfoOutlined } from '@mui/icons-material'
import {
    Box,
    Chip,
    CircularProgress,
    ClickAwayListener,
    Grid,
    IconButton,
    Stack,
    Tooltip,
    Typography,
    alpha,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { Line } from 'react-chartjs-2'
import { FormProvider } from 'react-hook-form'
import { DropDown } from 'src/components'
import { Nullable } from 'src/utilities'
import { DefaultAgentOption } from '../constant'
import { backgroundGradient, getEfficiency } from '../helper.agentManager'
import { useAgentManagerEfficiency } from '../hooks'

export const AgentManagerEfficiency = () => {
    const [openTooltip, setOpenTooltip] = useState<Nullable<string>>(null)
    const theme = useTheme()
    const {
        isLoading,
        agentData,
        efficiencyData,
        efficiencyChartData,
        allUserOption,
        agentDropDownForm,
    } = useAgentManagerEfficiency()

    return (
        <>
            <Stack direction="row" gap={2} alignItems="center">
                <Typography fontSize={36} fontWeight={900}>
                    Efficiency
                </Typography>
                <Box sx={{ flexGrow: 1, width: { md: '140%' } }} />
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
            <Stack direction="column" gap={4}>
                {isLoading ? (
                    <Box textAlign="center" my={3}>
                        <CircularProgress sx={{ color: 'common.white' }} />
                    </Box>
                ) : (
                    <>
                        <Grid container spacing={2}>
                            {efficiencyData?.map((data) => (
                                <Grid
                                    item
                                    xs={12}
                                    md={4}
                                    key={data.label + data.details.description}
                                    component={Stack}
                                    direction="column"
                                    gap={2}
                                >
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography variant="h4">
                                            {data.label}
                                        </Typography>
                                        <ClickAwayListener
                                            onClickAway={() =>
                                                setOpenTooltip(null)
                                            }
                                        >
                                            <Tooltip
                                                placement="bottom-end"
                                                open={
                                                    openTooltip === data.label
                                                }
                                                title={
                                                    <Typography
                                                        variant="body1"
                                                        sx={{ opacity: 0.8 }}
                                                    >
                                                        {data.tooltipText}
                                                    </Typography>
                                                }
                                                componentsProps={{
                                                    tooltip: {
                                                        sx: {
                                                            borderRadius: 3,
                                                            p: 2.5,
                                                            bgcolor:
                                                                'common.darkBlue',
                                                        },
                                                    },
                                                }}
                                            >
                                                <IconButton
                                                    sx={{ p: 0 }}
                                                    onClick={() =>
                                                        openTooltip
                                                            ? setOpenTooltip(
                                                                  null
                                                              )
                                                            : setOpenTooltip(
                                                                  data.label
                                                              )
                                                    }
                                                    onMouseOver={() =>
                                                        setOpenTooltip(
                                                            data.label
                                                        )
                                                    }
                                                    onMouseLeave={() =>
                                                        setOpenTooltip(null)
                                                    }
                                                    aria-label={data.label}
                                                >
                                                    <InfoOutlined
                                                        sx={{
                                                            color: 'info.light',
                                                        }}
                                                    />
                                                </IconButton>
                                            </Tooltip>
                                        </ClickAwayListener>
                                    </Stack>
                                    <Stack
                                        direction="column"
                                        gap={2}
                                        borderRadius={4}
                                        bgcolor="background.paper"
                                        p={2}
                                        flex={1}
                                    >
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                            flexWrap="wrap"
                                        >
                                            {data.days ? (
                                                <Typography
                                                    fontSize={36}
                                                    fontWeight={900}
                                                >
                                                    {data.days} Days
                                                </Typography>
                                            ) : (
                                                <Stack
                                                    direction="row"
                                                    sx={{
                                                        whiteSpace: 'nowrap',
                                                    }}
                                                    alignItems="center"
                                                    flexWrap="wrap"
                                                >
                                                    <Stack
                                                        direction="row"
                                                        flexWrap="nowrap"
                                                    >
                                                        <Typography
                                                            fontSize={36}
                                                            fontWeight={900}
                                                        >
                                                            {data.details.score}
                                                        </Typography>
                                                        <Typography
                                                            variant="h5"
                                                            alignSelf="end"
                                                            p={1}
                                                        >
                                                            /{' '}
                                                            {data.details.total}
                                                        </Typography>
                                                        <Typography
                                                            // variant="h6"
                                                            sx={{
                                                                paddingTop: 2.5,
                                                            }}
                                                            variant="body1"
                                                            color={alpha(
                                                                theme.palette
                                                                    .common
                                                                    .white,
                                                                0.5
                                                            )}
                                                        >
                                                            {data.details
                                                                .total === 0
                                                                ? '(0.00 %)'
                                                                : `(
                                                    ${getEfficiency({
                                                        score: data.details
                                                            .score,
                                                        total: data.details
                                                            .total,
                                                    }).toFixed(2)}%)`}
                                                        </Typography>
                                                    </Stack>
                                                </Stack>
                                            )}
                                            <Chip
                                                label={data?.performanceStatus}
                                                sx={{
                                                    backgroundColor:
                                                        data?.performanceStatus ===
                                                        'Below Average'
                                                            ? `${theme.palette.warning.light}`
                                                            : 'success.light',
                                                    fontWeight: 700,
                                                    textTransform: 'uppercase',
                                                }}
                                            />
                                        </Stack>
                                        <Typography
                                            variant="body1"
                                            color={alpha(
                                                theme.palette.common.white,
                                                0.5
                                            )}
                                        >
                                            {data.details.description}
                                        </Typography>
                                    </Stack>
                                </Grid>
                            ))}
                        </Grid>
                        <Grid container spacing={2}>
                            {efficiencyChartData.map((item) => {
                                const isBelowTarget =
                                    item.data[item.data.length - 1] <
                                    item.target
                                return (
                                    <Grid
                                        item
                                        component={Stack}
                                        direction="column"
                                        gap={2}
                                        flex={1}
                                        key={item.title}
                                        xs={12}
                                        md={4}
                                    >
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                        >
                                            <Typography variant="h4">
                                                {item.title}
                                            </Typography>
                                            <ClickAwayListener
                                                onClickAway={() =>
                                                    setOpenTooltip(null)
                                                }
                                            >
                                                <Tooltip
                                                    placement="bottom-end"
                                                    open={
                                                        openTooltip ===
                                                        item.title
                                                    }
                                                    title={
                                                        <Typography
                                                            variant="body1"
                                                            sx={{
                                                                opacity: 0.8,
                                                            }}
                                                        >
                                                            {item.tooltipText}
                                                        </Typography>
                                                    }
                                                    componentsProps={{
                                                        tooltip: {
                                                            sx: {
                                                                borderRadius: 3,
                                                                p: 2.5,
                                                                bgcolor:
                                                                    'common.darkBlue',
                                                            },
                                                        },
                                                    }}
                                                >
                                                    <IconButton
                                                        sx={{ p: 0 }}
                                                        onClick={() =>
                                                            openTooltip
                                                                ? setOpenTooltip(
                                                                      null
                                                                  )
                                                                : setOpenTooltip(
                                                                      item.title
                                                                  )
                                                        }
                                                        onMouseOver={() =>
                                                            setOpenTooltip(
                                                                item.title
                                                            )
                                                        }
                                                        onMouseLeave={() =>
                                                            setOpenTooltip(null)
                                                        }
                                                        aria-label={item.title}
                                                    >
                                                        <InfoOutlined
                                                            sx={{
                                                                color: 'info.light',
                                                            }}
                                                        />
                                                    </IconButton>
                                                </Tooltip>
                                            </ClickAwayListener>
                                        </Stack>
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
                                                                text: '%',
                                                                color: '#FFF',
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
                                                                    borderColor:
                                                                        isBelowTarget
                                                                            ? `${theme.palette.common.redWarning}`
                                                                            : `${theme.palette.common.incomeLeft}`,
                                                                    borderWidth: 2,
                                                                    yMin: item.target,
                                                                    yMax: item.target,
                                                                    label: {
                                                                        display:
                                                                            true,
                                                                        content:
                                                                            'TARGET',
                                                                        backgroundColor:
                                                                            'transparent',
                                                                        position:
                                                                            'end',
                                                                        yAdjust:
                                                                            -6,
                                                                    },
                                                                },
                                                            ],
                                                        },
                                                    },
                                                }}
                                                data={{
                                                    labels: item.labels,
                                                    datasets: [
                                                        {
                                                            label: item.title,
                                                            data: item.data,
                                                            fill: true,
                                                            borderColor:
                                                                isBelowTarget
                                                                    ? `${theme.palette.common.redWarning}`
                                                                    : `${theme.palette.common.incomeLeft}`,
                                                            tension: 0.4,
                                                            pointRadius: 1,
                                                            borderWidth: 1.5,
                                                            backgroundColor:
                                                                backgroundGradient,
                                                        },
                                                    ],
                                                }}
                                            />
                                        </Stack>
                                    </Grid>
                                )
                            })}
                        </Grid>
                    </>
                )}
            </Stack>
        </>
    )
}
