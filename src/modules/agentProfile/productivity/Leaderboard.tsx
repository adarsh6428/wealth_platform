import {
    Box,
    Button,
    Card,
    Chip,
    Divider,
    Stack,
    Typography,
    TypographyProps,
} from '@mui/material'
import { Fragment } from 'react/jsx-runtime'
import { useLoginStore } from 'src/providers'
import { Nullable } from 'src/utilities'
import { getMonthsBackwards, months } from './heplers'
import { ITopPerformingAgent, ITopPerformingAgentData } from './types'

interface LeaderboardProps {
    topAgentsData: Nullable<ITopPerformingAgentData>
    handleSelectMonth: (month: number) => void
    selectedMonth: number
}

export const Leaderboard = ({
    topAgentsData,
    handleSelectMonth,
    selectedMonth,
}: LeaderboardProps) => {
    const filterOptions = getMonthsBackwards()
    return (
        <Stack gap={2} pt={2} flex={1}>
            <Stack
                gap={1}
                direction="row"
                alignItems="center"
                justifyContent="flex-start"
                px={2}
                sx={{
                    overflowX: 'auto',
                    scrollbarWidth: 'none',
                    '::-webkit-scrollbar': {
                        display: 'none',
                    },
                    '-ms-overflow-style': 'none',
                    'scrollbar-width': 'none',
                }}
            >
                {filterOptions.map((option, index) => (
                    <Button
                        key={option}
                        fullWidth
                        sx={{
                            py: 1.5,
                            fontSize: 14,
                            minWidth: 'fit-content',
                            bgcolor:
                                selectedMonth === option
                                    ? 'info.main'
                                    : 'primary.dark',
                            ':hover': {
                                bgcolor:
                                    selectedMonth === option
                                        ? 'info.main'
                                        : 'primary.dark',
                            },
                        }}
                        onClick={() => handleSelectMonth(option)}
                    >
                        {index === 0 && 'This Month'}
                        {index === 1 && 'Last Month'}
                        {index > 1 && months[option - 1]}
                    </Button>
                ))}
            </Stack>
            <TopPerformingAgents
                agents={topAgentsData?.agentPerformances?.slice(0, 5) ?? []}
            />
            <OtherTopAgents
                agents={topAgentsData?.agentPerformances?.slice(5) ?? []}
            />
        </Stack>
    )
}
interface TopPerformingAgentsProps {
    agents: ITopPerformingAgent[]
}
const TopPerformingAgents = ({ agents }: TopPerformingAgentsProps) => {
    const { loggedInData } = useLoginStore()
    return (
        <Card
            sx={{
                display: 'flex',
                flexDirection: 'column',
                p: 2,
                gap: 2,
                borderRadius: 4,
                mx: 2,
            }}
        >
            <Typography variant="h4"> Top 5 Productive Agents</Typography>
            <Stack gap={1.5}>
                {agents.map(({ score, agentid, agentname, rank }, index) => (
                    <Fragment key={agentid}>
                        {index !== 0 && <Divider />}
                        <Stack
                            gap={1.5}
                            direction="row"
                            justifyContent="space-between"
                        >
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    bgcolor: 'common.lightGreen',
                                    borderRadius: '50%',

                                    height: 24,
                                    width: 24,
                                }}
                            >
                                <Typography
                                    variant="h6"
                                    lineHeight="1rem"
                                    color="success.dark"
                                >
                                    {rank}
                                </Typography>
                            </Box>
                            <Typography
                                flex={1}
                                variant="h6"
                                textTransform="capitalize"
                            >
                                {agentname}
                            </Typography>
                            <Typography variant="body1" sx={{ opacity: 0.5 }}>
                                {score} / 50
                            </Typography>
                        </Stack>
                        {agentid === loggedInData?.userid && (
                            <Chip
                                sx={{
                                    borderColor: 'success.light',
                                    bgcolor: 'primary.dark',
                                    width: 'fit-content',
                                }}
                                variant="outlined"
                                label={
                                    <Typography variant="body2">
                                        🎉 Congratulations! You are in Top 5! 🎉
                                    </Typography>
                                }
                            />
                        )}
                    </Fragment>
                ))}
            </Stack>
        </Card>
    )
}

const OtherTopAgents = ({ agents }: TopPerformingAgentsProps) => {
    const { loggedInData } = useLoginStore()
    const userAgent = agents.find(
        ({ agentid }) => agentid === loggedInData?.userid
    )
    return (
        <Fragment>
            <Stack gap={2} px={2} flex={1}>
                {!!agents.length && (
                    <Typography variant="h5">
                        Other Top Performing Agents
                    </Typography>
                )}
                <Stack gap={1.5}>
                    {agents.map(
                        ({ agentid, score, agentname, rank }, index) => {
                            if (rank > 15) return null
                            return (
                                <Fragment key={agentid}>
                                    {index !== 0 && <Divider />}
                                    <AgentLeaderboardCard
                                        agentname={agentname}
                                        score={score}
                                        rank={rank}
                                    />
                                </Fragment>
                            )
                        }
                    )}
                    <Typography
                        textAlign="center"
                        variant="body2"
                        sx={{ opacity: 0.5, py: 2 }}
                    >
                        List updates daily at the end of day.
                    </Typography>
                </Stack>
            </Stack>
            {!!userAgent && userAgent.rank > 15 && (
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
                    <AgentLeaderboardCard
                        agentname={userAgent.agentname}
                        rank={userAgent.rank}
                        score={userAgent.score}
                        scoreSx={{ fontWeight: 700, opacity: 1 }}
                    />
                </Card>
            )}
        </Fragment>
    )
}

interface AgentLeaderboardCardProps
    extends Pick<ITopPerformingAgent, 'agentname' | 'score'> {
    rank: number
    scoreSx?: TypographyProps['sx']
}
const AgentLeaderboardCard = ({
    rank,
    agentname,
    score,
    scoreSx,
}: AgentLeaderboardCardProps) => (
    <Stack
        gap={1.5}
        direction="row"
        alignItems="center"
        justifyContent="space-between"
    >
        <Typography
            fontSize={18}
            fontWeight={800}
            color="info.light"
            textAlign="center"
            minWidth={32}
        >
            {rank < 10 && '0'}
            {rank}
        </Typography>
        <Typography flex={1} variant="body1" textTransform="capitalize">
            {agentname}
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.5, ...scoreSx }}>
            {score} / 50
        </Typography>
    </Stack>
)
