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
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'

export const AgentRatings = () => {
    const navigate = useNavigate()
    const theme = useTheme()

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
                    <Typography variant="h5">Excellent!</Typography>
                    <Stack
                        flexDirection="row"
                        alignItems="flex-end"
                        justifyContent="space-between"
                        gap={0.5}
                    >
                        <StarRate />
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
            </Box>

            <Container>
                <Typography variant="h4" sx={{ mt: 2, mb: 3 }}>
                    Client Reviews
                </Typography>

                <Rating
                    name="rating1"
                    defaultValue={4}
                    max={5}
                    size="small"
                    icon={
                        <StarOutlined
                            sx={{ color: theme.palette.common.white }}
                        />
                    }
                    emptyIcon={
                        <StarOutlineOutlined
                            sx={{ color: theme.palette.common.white }}
                        />
                    }
                    readOnly
                />

                <Stack sx={{ mt: 1.5 }}>
                    <Typography variant="h5">“Exceptional Service”</Typography>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                        My insurance agent has consistently provided exceptional
                        service. They are responsive, knowledgeable, and go the
                        extra mile to ensure I have the right coverage at the
                        best rates. I highly recommend their expertise and
                        customer-focused approach.
                    </Typography>
                </Stack>

                <Divider sx={{ my: 3 }} />

                <Rating
                    name="rating2"
                    defaultValue={4}
                    max={5}
                    icon={
                        <StarOutlined
                            sx={{ color: theme.palette.common.white }}
                        />
                    }
                    emptyIcon={
                        <StarOutlineOutlined
                            sx={{ color: theme.palette.common.white }}
                        />
                    }
                    readOnly
                />

                <Stack sx={{ mt: 1.5 }}>
                    <Typography variant="h5">“Prompt and Reliable”</Typography>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                        I&apos;ve been working with my insurance agent for
                        years, and they&apos;ve always been prompt and reliable.
                        From claims assistance to policy updates, they are a
                        trusted partner who ensures my insurance needs are met
                        efficiently.
                    </Typography>
                </Stack>

                <Divider sx={{ my: 3 }} />

                <Rating
                    name="rating3"
                    defaultValue={4}
                    max={5}
                    icon={
                        <StarOutlined
                            sx={{ color: theme.palette.common.white }}
                        />
                    }
                    emptyIcon={
                        <StarOutlineOutlined
                            sx={{ color: theme.palette.common.white }}
                        />
                    }
                    readOnly
                />

                <Stack sx={{ mt: 1.5 }}>
                    <Typography variant="h5">
                        “Exceptional Claims Support”
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                        When I had to file a claim, my insurance agent provided
                        exceptional support. They walked me through the process,
                        advocated on my behalf, and ensured a swift resolution.
                        Their expertise made a challenging situation much easier
                        to navigate. These reviews highlight the positive
                        experiences clients have had with their insurance
                        agents, emphasizing qualities such as expertise,
                        responsiveness, and cost savings.
                    </Typography>
                </Stack>

                <Divider sx={{ my: 3 }} />

                <Rating
                    name="rating3"
                    defaultValue={4}
                    max={5}
                    icon={
                        <StarOutlined
                            sx={{ color: theme.palette.common.white }}
                        />
                    }
                    emptyIcon={
                        <StarOutlineOutlined
                            sx={{ color: theme.palette.common.white }}
                        />
                    }
                    readOnly
                />

                <Stack sx={{ mt: 1.5 }}>
                    <Typography variant="h5">“Exceptional Service”</Typography>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                        My insurance agent has consistently provided exceptional
                        service. They are responsive, knowledgeable, and go the
                        extra mile to ensure I have the right coverage at the
                        best rates. I highly recommend their expertise and
                        customer-focused approach.
                    </Typography>
                </Stack>
            </Container>
        </Container>
    )
}
