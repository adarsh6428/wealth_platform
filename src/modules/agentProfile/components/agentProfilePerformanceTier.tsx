import { ArrowBack, ArrowForward, StarsOutlined } from '@mui/icons-material'
import {
    Box,
    Card,
    Container,
    Divider,
    IconButton,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Header, SemiPerformanceProgress } from 'src/components'
import { useLoginStore } from 'src/providers'
import { useAgentProfilePerformance } from '..'

export const AgentProfilePerformanceTier = () => {
    const navigate = useNavigate()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const { profilePerformanceRes } = useAgentProfilePerformance()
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
                <Stack className="content-between">
                    <Typography variant="h5">Performance Tier</Typography>
                </Stack>

                <Box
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
                </Box>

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
            </Container>
            <Card sx={{ p: 2.5 }}>
                <Typography>Tier Benefits</Typography>
                <Stack flexDirection="row" gap={1} sx={{ py: 2 }}>
                    <IconButton>
                        <StarsOutlined className="east-icon" />
                    </IconButton>
                    <Box>
                        <Typography variant="h5">
                            Higher commission rates
                        </Typography>
                        <Typography variant="body2">
                            You enjoy a high commission structure that rewards
                            your hard work and dedication.
                        </Typography>
                    </Box>
                </Stack>
                <Divider />
                <Stack flexDirection="row" gap={1} sx={{ py: 2 }}>
                    <IconButton>
                        <StarsOutlined className="east-icon" />
                    </IconButton>
                    <Box>
                        <Typography variant="h5">
                            Higher commission rates
                        </Typography>
                        <Typography variant="body2">
                            You enjoy a high commission structure that rewards
                            your hard work and dedication.
                        </Typography>
                    </Box>
                </Stack>
                <Divider />
            </Card>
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
