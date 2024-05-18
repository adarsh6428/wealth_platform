import { FileDownloadOutlined, ShareOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Container,
    Divider,
    IconButton,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useLoginStore } from 'src/providers'

export const AgentReports = () => {
    const navigate = useNavigate()
    const { loggedInData: userLoggedInData } = useLoginStore()

    return (
        <Container sx={{ px: 0 }}>
            <AgentReportStyles>
                <Header
                    options={{
                        text: {
                            title: 'Reports',
                        },
                        iconAction: {
                            primary: () => navigate(-1),
                        },
                    }}
                />
                <Container>
                    <Card sx={{ p: 2 }}>
                        <Typography variant="h5">
                            Looking to generate a new report from scratch?
                        </Typography>
                        <Button
                            fullWidth
                            variant="contained"
                            sx={{ mt: 2, p: 1.2 }}
                            onClick={() =>
                                navigate(
                                    `/${userLoggedInData?.userid}/agent-profile/reports/new`
                                )
                            }
                        >
                            Generate New Report
                        </Button>
                    </Card>

                    <Typography variant="h4" sx={{ mt: 3, mb: 1 }}>
                        Previous Reports
                    </Typography>

                    <Card sx={{ p: 2 }}>This Month</Card>

                    <Stack className="content-between" sx={{ mt: 3 }}>
                        <Typography variant="h6">Policy Summaries</Typography>
                        <Typography variant="body2">3rd Oct, 23</Typography>
                    </Stack>
                    <Stack className="content-between">
                        <Typography variant="body2">
                            12 Apr, 22 - 12 Apr, 23
                        </Typography>
                        <Stack flexDirection="row" gap={2}>
                            <IconButton sx={{ p: 0 }}>
                                <FileDownloadOutlined />
                            </IconButton>
                            <Divider flexItem orientation="vertical" />
                            <IconButton sx={{ p: 0 }}>
                                <ShareOutlined />
                            </IconButton>
                        </Stack>
                    </Stack>

                    <Divider sx={{ my: 2 }} />

                    <Stack className="content-between" sx={{ mt: 2 }}>
                        <Typography variant="h6">Premium Payment</Typography>
                        <Typography variant="body2">3rd Oct, 23</Typography>
                    </Stack>
                    <Stack className="content-between">
                        <Typography variant="body2">
                            12 Apr, 22 - 12 Apr, 23
                        </Typography>
                        <Stack flexDirection="row" gap={2}>
                            <IconButton sx={{ p: 0 }}>
                                <FileDownloadOutlined />
                            </IconButton>
                            <Divider flexItem orientation="vertical" />
                            <IconButton sx={{ p: 0 }}>
                                <ShareOutlined />
                            </IconButton>
                        </Stack>
                    </Stack>

                    <Divider sx={{ my: 2 }} />

                    <Stack className="content-between" sx={{ mt: 2 }}>
                        <Typography variant="h6">
                            Client Communication
                        </Typography>
                        <Typography variant="body2">3rd Oct, 23</Typography>
                    </Stack>
                    <Stack className="content-between">
                        <Typography variant="body2">
                            Auto 12 Apr, 22 - 12 Apr, 23
                        </Typography>
                        <Stack flexDirection="row" gap={2}>
                            <IconButton sx={{ p: 0 }}>
                                <FileDownloadOutlined />
                            </IconButton>
                            <Divider flexItem orientation="vertical" />
                            <IconButton sx={{ p: 0 }}>
                                <ShareOutlined />
                            </IconButton>
                        </Stack>
                    </Stack>

                    <Divider sx={{ my: 2 }} />

                    <Stack className="content-between" sx={{ mt: 2 }}>
                        <Typography variant="h6">
                            Compliance and Regulatory
                        </Typography>
                        <Typography variant="body2">3rd Oct, 23</Typography>
                    </Stack>
                    <Stack className="content-between">
                        <Typography variant="body2">
                            12 Apr, 22 - 12 Apr, 23
                        </Typography>
                        <Stack flexDirection="row" gap={2}>
                            <IconButton sx={{ p: 0 }}>
                                <FileDownloadOutlined />
                            </IconButton>
                            <Divider flexItem orientation="vertical" />
                            <IconButton sx={{ p: 0 }}>
                                <ShareOutlined />
                            </IconButton>
                        </Stack>
                    </Stack>

                    <Divider sx={{ my: 2 }} />

                    <Stack className="content-between" sx={{ mt: 2 }}>
                        <Typography variant="h6">Profitability</Typography>
                        <Typography variant="body2">3rd Oct, 23</Typography>
                    </Stack>
                    <Stack className="content-between">
                        <Typography variant="body2">
                            12 Apr, 22 - 12 Apr, 23
                        </Typography>
                        <Stack flexDirection="row" gap={2}>
                            <IconButton sx={{ p: 0 }}>
                                <FileDownloadOutlined />
                            </IconButton>
                            <Divider flexItem orientation="vertical" />
                            <IconButton sx={{ p: 0 }}>
                                <ShareOutlined />
                            </IconButton>
                        </Stack>
                    </Stack>

                    <Divider sx={{ my: 2 }} />

                    <Stack className="content-between" sx={{ mt: 2 }}>
                        <Typography variant="h6">Inventory</Typography>
                        <Typography variant="body2">3rd Oct, 23</Typography>
                    </Stack>
                    <Stack className="content-between">
                        <Typography variant="body2">
                            12 Apr, 22 - 12 Apr, 23
                        </Typography>
                        <Stack flexDirection="row" gap={2}>
                            <IconButton sx={{ p: 0 }}>
                                <FileDownloadOutlined />
                            </IconButton>
                            <Divider flexItem orientation="vertical" />
                            <IconButton sx={{ p: 0 }}>
                                <ShareOutlined />
                            </IconButton>
                        </Stack>
                    </Stack>

                    <Divider sx={{ my: 2 }} />

                    <Stack className="content-between" sx={{ mt: 2 }}>
                        <Typography variant="h6">
                            Client Communication
                        </Typography>
                        <Typography variant="body2">3rd Oct, 23</Typography>
                    </Stack>
                    <Stack className="content-between">
                        <Typography variant="body2">
                            12 Apr, 22 - 12 Apr, 23
                        </Typography>
                        <Stack flexDirection="row" gap={2}>
                            <IconButton sx={{ p: 0 }}>
                                <FileDownloadOutlined />
                            </IconButton>
                            <Divider flexItem orientation="vertical" />
                            <IconButton sx={{ p: 0 }}>
                                <ShareOutlined />
                            </IconButton>
                        </Stack>
                    </Stack>
                </Container>
            </AgentReportStyles>
        </Container>
    )
}

const AgentReportStyles = styled(Box)(() => ({
    '.content-between': {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
}))
