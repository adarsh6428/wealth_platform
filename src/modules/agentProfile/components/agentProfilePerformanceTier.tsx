import { ArrowBack, ArrowForward, InfoOutlined } from '@mui/icons-material'
import {
    Box,
    Card,
    Container,
    Divider,
    LinearProgress,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useLoginStore } from 'src/providers'
import { useAgentProfile } from '..'
import { BeltStars } from './BeltStars'

export const AgentProfilePerformanceTier = () => {
    const navigate = useNavigate()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const { profilePerformanceRes } = useAgentProfile()
    return (
        <AgentProfilePerformanceTierStyles>
            <Header
                options={{
                    text: {
                        title: 'Sales Performance',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            <Card sx={{ px: '14px', py: '10px' }}>
                <Stack flexDirection="row" justifyContent="space-between">
                    <ArrowBack className="back-next-arrow" />
                    <Typography variant="body1">September 2023</Typography>
                    <ArrowForward className="back-next-arrow" />
                </Stack>
            </Card>

            <Container>
                {/* <Stack className="content-between">
                    <Typography variant="h5">Performance Ranking</Typography>
                </Stack> */}

                {/* <Box
                    sx={{ p: 3 }}
                    onClick={() =>
                        navigate(
                            `/${userLoggedInData?.userid}/agent-profile/sales`
                        )
                    }
                >
                    <Box sx={{ textAlign: 'center', mb: -16 }}>
                        <SemiPerformanceProgress
                            size={280}
                            progressValue={parseInt(
                                profilePerformanceRes?.performanceValue ?? '',
                                10
                            )}
                            maxValue={40}
                            thickness={2}
                        />
                    </Box>
                    <Box className="blackBoard-btn">
                        <Typography variant="h6">
                            {profilePerformanceRes?.performanceType}
                        </Typography>
                    </Box>
                </Box> */}

                {/* <Card sx={{ p: 2, mb: 3 }}>
                    <Stack flexDirection="row" justifyContent="space-between">
                        <Stack flexDirection="row" gap={1} sx={{ pt: 0.5 }}>
                            <StarsOutlined className="east-icon" />
                            <StarsOutlined className="east-icon" />
                            <StarsOutlined className="east-icon" />
                        </Stack>
                    </Stack>

                    <Stack className="content-between">
                        <Typography variant="body2" sx={{ fontSize: '14px' }}>
                            Green
                        </Typography>
                        <Typography>6 to 12 sales</Typography>
                    </Stack>
                </Card>

                <Card sx={{ p: 2, mb: 3 }}>
                    <Stack flexDirection="row" justifyContent="space-between">
                        <Stack flexDirection="row" gap={1} sx={{ pt: 0.5 }}>
                            <StarsOutlined className="east-icon" />
                            <StarsOutlined className="east-icon" />
                            <StarsOutlined className="east-icon" />
                        </Stack>
                    </Stack>

                    <Stack className="content-between">
                        <Typography variant="body2" sx={{ fontSize: '14px' }}>
                            Green
                        </Typography>
                        <Typography>6 to 12 sales</Typography>
                    </Stack>
                </Card>

                <Card sx={{ p: 2, mb: 3 }}>
                    <Stack flexDirection="row" justifyContent="space-between">
                        <Stack flexDirection="row" gap={1} sx={{ pt: 0.5 }}>
                            <StarsOutlined className="east-icon" />
                            <StarsOutlined className="east-icon" />
                            <StarsOutlined className="east-icon" />
                        </Stack>
                    </Stack>

                    <Stack className="content-between">
                        <Typography variant="body2" sx={{ fontSize: '14px' }}>
                            Green
                        </Typography>
                        <Typography>6 to 12 sales</Typography>
                    </Stack>
                </Card> */}

                <Stack>
                    <Stack className="content-between">
                        <Typography variant="h5">
                            Performance Ranking
                        </Typography>
                    </Stack>
                    <Stack flexDirection="row">
                        <Box
                            component="img"
                            src="/assets/images/cone-left.svg"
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
                                    <Box
                                        sx={{ width: '24px', height: '24px' }}
                                        component="img"
                                        src="/assets/images/editor_choice.svg"
                                    />
                                    <Typography variant="h4" color="yellow">
                                        Yellow Belt
                                    </Typography>
                                </Stack>
                                <Typography
                                    variant="caption"
                                    sx={{ opacity: 0.5 }}
                                >
                                    Since 1-May-24
                                </Typography>
                            </Stack>
                            <BeltStars />
                        </Card>
                        <Box
                            component="img"
                            src="/assets/images/cone-right.svg"
                        />
                    </Stack>
                </Stack>

                <Stack className="content-between">
                    <Typography variant="h5">Performance Parameters</Typography>
                </Stack>

                <Box>
                    <Stack direction="row" justifyContent="space-between">
                        <Stack
                            direction="row"
                            alignItems="center"
                            gap={1}
                            py={1}
                        >
                            <InfoOutlined className="east-icon" />
                            <Typography textTransform="capitalize">
                                Sales
                            </Typography>
                        </Stack>
                        <LinearProgress
                            variant="determinate"
                            value={56}
                            sx={{ width: '100px', pt: 1, mt: 2 }}
                        />
                    </Stack>
                    <Divider />
                </Box>
            </Container>
            <Box sx={{ p: 2.5, mt: 2 }}>
                <Typography>Tier Benefits</Typography>
                <Box>
                    <Stack flexDirection="row" gap={1} sx={{ py: 2 }}>
                        <Box
                            component="img"
                            src="/assets/icons/award_star.svg"
                            alt="award_star"
                        />
                        <Box>
                            <Typography variant="h5">
                                Higher commission rates
                            </Typography>
                            <Typography pt={1} sx={{ opacity: 0.7 }}>
                                You enjoy a high commission structure that
                                rewards your hard work and dedication.
                            </Typography>
                        </Box>
                    </Stack>
                    <Divider />
                </Box>
                <Box>
                    <Stack flexDirection="row" gap={1} sx={{ py: 2 }}>
                        <Box
                            component="img"
                            src="/assets/icons/award_star.svg"
                            alt="award_star"
                        />
                        <Box>
                            <Typography variant="h5">
                                Higher commission rates
                            </Typography>
                            <Typography pt={1} sx={{ opacity: 0.7 }}>
                                You enjoy a high commission structure that
                                rewards your hard work and dedication.
                            </Typography>
                        </Box>
                    </Stack>
                    <Divider />
                </Box>
            </Box>
        </AgentProfilePerformanceTierStyles>
    )
}

const AgentProfilePerformanceTierStyles = styled(Box)(({ theme }) => ({
    '.content-between': {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: theme.spacing(3),
        marginBottom: theme.spacing(0.5),
    },
    '.east-icon': {
        color: theme.palette.info.light,
    },
}))
