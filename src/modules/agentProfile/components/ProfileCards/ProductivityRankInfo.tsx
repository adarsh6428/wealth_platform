import { East, Star } from '@mui/icons-material'
import { Card, Stack, Typography } from '@mui/material'
import { Link, useParams } from 'react-router-dom'
import { useAgentProfile } from '../../hooks'

const getColorRank = (value: number) => {
    switch (true) {
        case value <= 5:
            return 'common.lightGreen'
        case value <= 10:
            return 'error.dark'
        case value > 10:
            return 'error.main'
        default:
            return 'error.main'
    }
}

export const ProductivityRankInfo = () => {
    const { agentId } = useParams()
    const { productivityRank, totalAgents } = useAgentProfile()
    return (
        <Stack>
            <Stack className="content-between">
                <Typography variant="h5">Productivity Rank</Typography>
                <Typography variant="body2">
                    <Link to={`/${agentId}/productivity`}>
                        <East className="east-icon" />
                    </Link>
                </Typography>
            </Stack>

            <Card sx={{ p: 2, borderRadius: 3 }} className="overview-card">
                <Stack className="small-progress-item">
                    <Star
                        sx={{
                            color: getColorRank(productivityRank?.rank ?? 0),
                        }}
                    />
                    <Stack flexDirection="row" gap={0.5} alignItems="flex-end">
                        <Typography
                            sx={{
                                color: getColorRank(
                                    productivityRank?.rank ?? 0
                                ),
                                fontWeight: 900,
                                fontSize: '36px',
                            }}
                        >
                            #{productivityRank?.rank}
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{ paddingBottom: 1, paddingLeft: 1 }}
                        >
                            / {totalAgents}
                        </Typography>
                    </Stack>
                </Stack>
                {/* <Box className="leaderBoard-btn">
                    <Typography variant="body2" className="btn-txt">
                        You&apos;re currently in GOLD league
                    </Typography>
                </Box> */}
            </Card>
        </Stack>
    )
}
