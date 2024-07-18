import { ArrowOutward, East, StarRate } from '@mui/icons-material'
import { Card, Chip, Stack, Typography, useTheme } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useLoginStore } from 'src/providers'
import { IGetReviewLogData, Nullable } from 'src/utilities'

export const ClientsRatingForAgent = ({
    agentReviewData,
}: {
    agentReviewData: Nullable<IGetReviewLogData>
}) => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { loggedInData: userLoggedInData } = useLoginStore()
    return (
        <Stack>
            <Stack
                className="content-between"
                onClick={() =>
                    navigate(
                        `/${userLoggedInData?.userid}/agent-profile/ratings`
                    )
                }
            >
                <Typography variant="h5">Rating From Clients</Typography>
                <Typography variant="body2">
                    <East className="east-icon" />
                </Typography>
            </Stack>
            <Card sx={{ p: 2, borderRadius: 3 }}>
                <Stack flexDirection="row" justifyContent="space-between">
                    <Typography variant="h5">
                        {agentReviewData?.ratingCategory}!
                    </Typography>
                    <Stack
                        flexDirection="row"
                        alignItems="flex-end"
                        justifyContent="space-between"
                        gap={0.5}
                    >
                        <StarRate sx={{ color: '#75FF93' }} />
                        <Typography variant="h5">
                            {agentReviewData?.ratingPer}
                        </Typography>
                        <Typography variant="body2">
                            / {agentReviewData?.ratingTotalPer}
                        </Typography>
                    </Stack>
                </Stack>
                <Stack flexDirection="row" justifyContent="space-between">
                    <Typography
                        variant="body2"
                        color={theme.palette.common.lightgrey}
                    >
                        {agentReviewData?.totalRatingThisMonth} more reviews
                        this month.
                    </Typography>
                    <Chip
                        label={agentReviewData?.ratingGraph}
                        variant="outlined"
                        icon={
                            <ArrowOutward
                                sx={{ color: theme.palette.common.white }}
                            />
                        }
                        sx={{ mt: 1 }}
                    />
                </Stack>
            </Card>
            {/* <Card sx={{ p: 2, borderRadius: 3 }}>
                <Stack flexDirection="row" justifyContent="space-between">
                    <Typography variant="h5">Excellent!</Typography>
                    <Stack
                        flexDirection="row"
                        alignItems="flex-end"
                        justifyContent="space-between"
                        gap={0.5}
                    >
                        <StarRate sx={{ color: '#75FF93' }} />
                        <Typography variant="h5">4.7</Typography>
                        <Typography variant="body2">/ 5</Typography>
                    </Stack>
                </Stack>
                <Stack flexDirection="row" justifyContent="space-between">
                    <Typography
                        variant="body2"
                        color={theme.palette.common.lightgrey}
                    >
                        4 more reviews this month.
                    </Typography>
                    <Chip
                        label="0.4"
                        variant="outlined"
                        icon={
                            <ArrowOutward
                                sx={{ color: theme.palette.common.white }}
                            />
                        }
                        sx={{ mt: 1 }}
                    />
                </Stack>
            </Card> */}
        </Stack>
    )
}
