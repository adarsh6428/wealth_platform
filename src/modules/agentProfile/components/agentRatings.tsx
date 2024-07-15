import {
    ArrowOutward,
    StarOutlineOutlined,
    StarOutlined,
    StarRate,
} from '@mui/icons-material'
import {
    Box,
    Chip,
    Container,
    Divider,
    Rating,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { useNavigate, useParams } from 'react-router-dom'
import { Header } from 'src/components'
import { authAxios, getApiUrl } from 'src/http'
import { IGetReviewLogData, Nullable } from 'src/utilities'

export const AgentRatings = () => {
    const navigate = useNavigate()
    const theme = useTheme()
    const { agentId } = useParams()
    const [agentReviewData, setAgentReviewData] =
        useState<Nullable<IGetReviewLogData>>(null)

    const getReviewLogsData = useQuery(
        ['getReviewLogs'],
        () =>
            authAxios.post(getApiUrl('getReviewLogs'), {
                userID: agentId ?? '',
            }),
        {
            onSuccess: (res) => {
                const response = res.data?.response as IGetReviewLogData
                setAgentReviewData(response)
            },
            enabled: !!agentId,
        }
    )

    return (
        <Container sx={{ px: 0 }}>
            <Header
                options={{
                    text: {
                        title: 'Ratings',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />

            <Box
                sx={{
                    background: theme.palette.primary.dark,
                    p: 3,
                }}
            >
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
                        <StarRate />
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
            </Box>

            <Container>
                <Typography variant="h4" sx={{ mt: 2, mb: 3 }}>
                    Client Reviews
                </Typography>
                <Stack mb={4}>
                    {agentReviewData?.lstReviewLogs
                        ?.sort(
                            (a, b) =>
                                new Date(b.createdon).getTime() -
                                new Date(a.createdon).getTime()
                        )
                        ?.map((item, index) => (
                            <Stack
                                className="client-review-card"
                                key={item.reviewid}
                            >
                                <Rating
                                    name="rating1"
                                    // defaultValue={2}
                                    value={parseInt(item.rating, 10)}
                                    max={5}
                                    size="small"
                                    icon={
                                        <StarOutlined
                                            sx={{
                                                color: theme.palette.common
                                                    .white,
                                            }}
                                        />
                                    }
                                    emptyIcon={
                                        <StarOutlineOutlined
                                            sx={{
                                                color: theme.palette.common
                                                    .white,
                                            }}
                                        />
                                    }
                                    readOnly
                                />

                                <Stack sx={{ mt: 1.5 }}>
                                    <Typography variant="body2" sx={{ mt: 1 }}>
                                        {item?.reviewtext}
                                    </Typography>
                                </Stack>

                                {index !==
                                    agentReviewData.lstReviewLogs.length -
                                        1 && <Divider sx={{ my: 3 }} />}
                            </Stack>
                        ))}
                </Stack>
            </Container>
        </Container>
    )
}
