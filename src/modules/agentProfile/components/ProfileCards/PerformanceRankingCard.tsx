import { East } from '@mui/icons-material'
import { Box, Card, IconButton, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useLoginStore } from 'src/providers'
import { useAgentProfileBeltPerformance } from '../../hooks'
import { BeltStars } from '../BeltStars'
import { EditorChoiceIcon } from '../EditorChoiceIcon'

export const PerformanceRankingCard = () => {
    const navigate = useNavigate()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const { apiBeltData, beltNameMap } = useAgentProfileBeltPerformance()

    return (
        <Stack>
            <Stack className="content-between">
                <Typography variant="h5">Performance Ranking</Typography>
                <IconButton
                    onClick={() =>
                        navigate(
                            `/${userLoggedInData?.userid}/agent-profile/performance-tier`
                        )
                    }
                >
                    <East className="east-icon" />
                </IconButton>
            </Stack>
            <Stack flexDirection="row">
                <Box
                    component="img"
                    src="/assets/images/cone-left.svg"
                    alt="cone-left"
                />
                <Card
                    sx={{
                        flex: 1,
                        minHeight: 140,
                        display: 'flex',
                        p: 2,
                        borderRadius: 3,
                        justifyContent: 'space-between',
                    }}
                >
                    <Stack justifyContent="space-between">
                        <Stack gap={0.5}>
                            <EditorChoiceIcon
                                color={beltNameMap[apiBeltData]?.color}
                            />
                            <Typography
                                variant="h4"
                                color={beltNameMap[apiBeltData]?.color}
                            >
                                {beltNameMap[apiBeltData]?.name}
                            </Typography>
                        </Stack>
                        {/* <Typography
                        variant="caption"
                        sx={{ opacity: 0.5 }}
                    >
                        {`Since ${format(new Date(agentDetails?.createdon ?? 0), 'd-MMM-yyyy')}`}
                    </Typography> */}
                    </Stack>
                    <BeltStars color={beltNameMap[apiBeltData]?.color} />
                </Card>
                <Box
                    component="img"
                    src="/assets/images/cone-right.svg"
                    alt="cone-right"
                />
            </Stack>
        </Stack>
    )
}
