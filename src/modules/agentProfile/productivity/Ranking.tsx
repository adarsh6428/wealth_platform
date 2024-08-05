import { Close, InfoOutlined, Stars } from '@mui/icons-material'
import {
    Box,
    Card,
    Dialog,
    Divider,
    IconButton,
    LinearProgress,
    Stack,
    Typography,
} from '@mui/material'
import {
    addMonths,
    format,
    getMonth,
    getYear,
    subDays,
    subYears,
} from 'date-fns'
import { useState } from 'react'
import { Fragment } from 'react/jsx-runtime'
import { Nullable } from 'src/utilities'
import { IAgentPerformance } from './types'

interface RankingProps {
    agentPerformance: IAgentPerformance[]
    rank?: Nullable<number>
    score?: Nullable<number>
    selectedMonth: number
}

export const Ranking = ({
    agentPerformance,
    rank,
    score,
    selectedMonth,
}: RankingProps) => (
    <Stack flex={1}>
        {rank != null && <RankCard rank={rank} score={score ?? 0} />}
        <RankMetrics
            selectedMonth={selectedMonth}
            agentMetrics={agentPerformance}
        />
    </Stack>
)

interface RankCardProps {
    rank: number
    score: number
}

const RankCard = ({ rank, score }: RankCardProps) => (
    <Card
        sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 1,
            p: 2,
            m: 2,
            mb: 0,
            borderRadius: 4,
        }}
    >
        <Stars sx={{ color: 'common.lightGreen' }} />
        <Typography flex={1} variant="h3" color="common.lightGreen">
            #{rank}
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.5 }}>
            {score} / 50
        </Typography>
    </Card>
)

interface RankingMetricsProps {
    agentMetrics: IAgentPerformance[]
    selectedMonth: number
}

const RankMetrics = ({ agentMetrics, selectedMonth }: RankingMetricsProps) => {
    const [dialogProps, setDialogProps] =
        useState<Nullable<IAgentPerformance>>(null)
    const handleClose = () => setDialogProps(null)

    const handleInfoClick = (data: IAgentPerformance) => {
        setDialogProps(data)
    }
    const metricsByCategory = agentMetrics.reduce(
        (acc, curr) => {
            if (acc[curr.category]) {
                acc[curr.category].push(curr)
                return acc
            }
            acc[curr.category] = [curr]
            return acc
        },
        {} as Record<string, IAgentPerformance[]>
    )

    const total = agentMetrics.find(
        (metric) => metric.category?.toLowerCase() === 'total'
    )

    return (
        <Fragment>
            <Stack pt={2} px={2} gap={2}>
                <MetricDialog
                    open={!!dialogProps}
                    onClose={handleClose}
                    data={dialogProps}
                />
                <Typography variant="h4"> Ranking Metrics</Typography>
                {Object.entries(metricsByCategory).map(
                    ([category, agentMetrics]) => {
                        if (category?.toLowerCase() === 'total') return null
                        return (
                            <Stack gap={2} key={category}>
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    gap={1}
                                    py={1}
                                >
                                    <Box
                                        component="img"
                                        src={
                                            [
                                                'quality',
                                                'business',
                                                'activity',
                                            ].includes(category?.toLowerCase())
                                                ? `/assets/icons/${category.toLowerCase()}.svg`
                                                : '/assets/icons/quality.svg'
                                        }
                                        alt={category}
                                    />
                                    <Typography
                                        variant="h6"
                                        fontSize={18}
                                        textTransform="capitalize"
                                    >
                                        {category?.toLowerCase()}
                                    </Typography>
                                </Stack>
                                {agentMetrics?.map((data) => (
                                    <Fragment key={data.ratingcriteria}>
                                        <MetricsCard
                                            onInfoClick={() =>
                                                handleInfoClick(data)
                                            }
                                            name={data.ratingcriteria}
                                            change={data.score ?? 0}
                                            total={data.totaltarget ?? 0}
                                            current={data.totalcompleted ?? 0}
                                            selectedMonth={selectedMonth}
                                        />
                                        <Divider />
                                    </Fragment>
                                ))}
                            </Stack>
                        )
                    }
                )}
            </Stack>
            {total && (
                <Card
                    sx={{
                        marginTop: 'auto',
                        position: 'sticky',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        p: 2,
                        bgcolor: 'primary.dark',
                    }}
                >
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Typography variant="h6">Total Points</Typography>
                        <Typography variant="h6">
                            {total?.score} / 50
                        </Typography>
                    </Stack>
                </Card>
            )}
        </Fragment>
    )
}

interface MetricsCardProps {
    name: string
    change: number
    total: number
    current: number
    onInfoClick: () => void
    selectedMonth: number
}

const MetricsCard = ({
    name,
    change,
    total,
    current,
    onInfoClick,
    selectedMonth,
}: MetricsCardProps) => {
    const currentMonth = getMonth(new Date()) + 1
    const year =
        selectedMonth > currentMonth
            ? subYears(new Date(), 1).getFullYear()
            : getYear(new Date())
    const startDate = new Date(new Date(year, selectedMonth - 1, 1))
    const endDate =
        currentMonth === selectedMonth
            ? new Date()
            : subDays(addMonths(startDate, 1), 1)
    return (
        <Stack gap={0.5}>
            <Stack direction="row" gap={1}>
                <IconButton
                    sx={{ p: 0 }}
                    onClick={() => onInfoClick()}
                    aria-label="info"
                >
                    <InfoOutlined color="secondary" />
                </IconButton>
                <Typography
                    onClick={() => onInfoClick()}
                    flex={1}
                    variant="body1"
                >
                    {name}
                </Typography>
                <Typography variant="h6" color="common.lightGreen">
                    +{change} pts
                </Typography>
            </Stack>
            <Stack alignItems="center" direction="row" gap={1.5}>
                <LinearProgress
                    variant="determinate"
                    value={(current / (total || 1)) * 100}
                    sx={{ flex: 1, bgcolor: 'primary.dark' }}
                    color="info"
                    aria-label="productivity-determinate"
                />
                <Typography variant="caption" sx={{ opacity: 0.5 }}>
                    {current} / {total}
                </Typography>
            </Stack>
            <Typography variant="caption" sx={{ opacity: 0.5 }}>
                {format(startDate, 'dd-MMM-yy')} to{' '}
                {format(endDate, 'dd-MMM-yy')}
            </Typography>
        </Stack>
    )
}

interface MetricDialogProps {
    data: Nullable<IAgentPerformance>
    open: boolean
    onClose: () => void
}

const MetricDialog = ({ data, open, onClose }: MetricDialogProps) => {
    const fields = [
        // {
        //     label: 'Criteria',
        //     value: criteria,
        // },
        // {
        //     label: 'Targets defined by',
        //     value: targetBy,
        // },
        {
            label: 'Total Completed',
            value: data?.totalcompleted,
        },
        {
            label: 'Total Target',
            value: data?.totaltarget,
        },
        {
            label: 'Score',
            value: data?.score,
        },
    ]
    return (
        <Dialog
            open={open}
            onClose={onClose}
            PaperProps={{ sx: { borderRadius: 4 } }}
        >
            <Stack gap={2} p={2}>
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    gap={2.5}
                >
                    <Typography variant="h4">{data?.ratingcriteria}</Typography>
                    <IconButton onClick={onClose} sx={{ p: 0 }}>
                        <Close />
                    </IconButton>
                </Stack>
                {fields.map(({ label, value }) => {
                    if (value == null) return null
                    return (
                        <Stack gap={0.4} key={label}>
                            <Typography variant="caption" sx={{ opacity: 0.5 }}>
                                {label}
                            </Typography>
                            <Typography variant="body2" fontWeight={700}>
                                {value}
                            </Typography>
                        </Stack>
                    )
                })}
            </Stack>
        </Dialog>
    )
}
