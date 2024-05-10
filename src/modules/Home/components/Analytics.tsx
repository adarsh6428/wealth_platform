import { Stars } from '@mui/icons-material'
import { Card, Stack, Typography } from '@mui/material'
import { getMonth } from 'date-fns'
import { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useNavigate } from 'react-router-dom'
import { DoughnutProgress } from 'src/components'
import { authAxios, getApiUrl } from 'src/http'
import {
    IAgentPerformance,
    ITopPerformingAgent,
} from 'src/modules/agentProfile/productivity/types'
import { useLoginStore } from 'src/providers'
import { Nullable } from 'src/utilities'

export const Analytics = () => {
    const navigate = useNavigate()
    const { loggedInData } = useLoginStore()
    const [agentPerformance, setAgentPerformance] =
        useState<Nullable<IAgentPerformance[]>>(null)
    const [agentsRank, setAgentsRank] =
        useState<Nullable<ITopPerformingAgent[]>>(null)

    const getAgentPerformance = useQuery(
        ['getAgentPerformance'],
        () =>
            authAxios.get(
                getApiUrl('getAgentPerformance', {
                    userId: loggedInData?.userid ?? '',
                    month: (getMonth(new Date()) + 1).toString(),
                })
            ),
        {
            onSuccess: (res) => {
                const response = res.data?.response as IAgentPerformance[]
                if (!response) return
                setAgentPerformance(response)
            },
            onError: (error) => console.error(error),
        }
    )

    const getAgentPerformanceRanking = useQuery(
        ['getTopPerformingAgents'],
        () =>
            authAxios.get(
                getApiUrl('getTopPerformingAgents', {
                    userId: loggedInData?.userid ?? '',
                    month: (getMonth(new Date()) + 1).toString(),
                })
            ),
        {
            onSuccess: (res) => {
                const response = res.data?.response as ITopPerformingAgent[]
                if (!response) return
                setAgentsRank(response)
            },
            onError: (error) => console.error(error),
        }
    )

    const productivity = useMemo(() => {
        const productivity = agentsRank?.find(
            (data) => data.agentid === loggedInData?.userid
        )
        return productivity
    }, [agentsRank, loggedInData?.userid])

    const { crossSell, policies } = useMemo(() => {
        const policies = agentPerformance?.find(
            (performance) =>
                performance.ratingcriteria?.toLowerCase() ===
                'number of policies'
        )
        const crossSell = agentPerformance?.find(
            (performance) =>
                performance.ratingcriteria?.toLowerCase() === 'cross sell'
        )

        return { policies, crossSell }
    }, [agentPerformance])

    return (
        <Stack
            px={2}
            py={1}
            bgcolor="background.paper"
            flex={1}
            gap={1}
            direction="row"
            justifyContent="space-between"
        >
            <ChartData
                icon={<Stars sx={{ color: 'common.lightGreen' }} />}
                current={productivity?.rank ?? 0}
                total={agentsRank?.length ?? 0}
                title="Productivity Rank"
                symbol="#"
                onClick={() =>
                    navigate(`${loggedInData?.userid}/productivity?tab=rank`)
                }
            />
            <ChartData
                icon={
                    <DoughnutProgress
                        size={20}
                        thickness={22}
                        value={
                            ((crossSell?.totalcompleted ?? 0) /
                                (crossSell?.totaltarget || 1)) *
                            100
                        }
                    />
                }
                current={crossSell?.totalcompleted ?? 0}
                total={crossSell?.totaltarget ?? 0}
                title="Cross Sell"
                onClick={() =>
                    navigate(`${loggedInData?.userid}/productivity?tab=rank`)
                }
            />
            <ChartData
                icon={
                    <DoughnutProgress
                        size={20}
                        thickness={22}
                        value={
                            ((policies?.totalcompleted ?? 0) /
                                (policies?.totaltarget || 1)) *
                            100
                        }
                    />
                }
                current={policies?.totalcompleted ?? 0}
                total={policies?.totaltarget ?? 0}
                title="Number of Policies"
                onClick={() =>
                    navigate(`${loggedInData?.userid}/productivity?tab=rank`)
                }
            />
        </Stack>
    )
}

interface ChartDataProps {
    icon: React.ReactNode
    title: string
    total?: number
    current: number
    symbol?: string
    onClick?: () => void
}

const ChartData = ({
    current,
    icon,
    title,
    total,
    symbol,
    onClick,
}: ChartDataProps) => (
    <Stack component={Card} onClick={onClick} gap={0.25} alignItems="center">
        <Stack gap={0.75} direction="row" alignItems="center">
            {icon}
            <Typography variant="caption">
                <Typography component="span" variant="h6">
                    {symbol}
                    {!!current && current < 10 && '0'}
                    {current}
                </Typography>{' '}
                {total != null &&
                    ` / ${!!total && total < 10 ? `0${total}` : total}`}
            </Typography>
        </Stack>
        <Typography
            textAlign="center"
            lineHeight="1rem"
            sx={{ opacity: 0.5 }}
            variant="caption"
        >
            {title}
        </Typography>
    </Stack>
)
