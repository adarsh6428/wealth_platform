import { ArrowBack, ArrowForward, ArrowOutward } from '@mui/icons-material'
import {
    Box,
    Card,
    Container,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    styled,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'

export function AgentEarning() {
    const navigate = useNavigate()

    return (
        <Container sx={{ px: 0 }}>
            <AgentEarningStyles>
                <Header
                    options={{
                        text: {
                            title: 'Earnings',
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

                <Box sx={{ p: 2 }}>
                    <Card className="agent-earning-card">
                        <Stack
                            flexDirection="row"
                            justifyContent="space-between"
                        >
                            <Box>
                                <Typography
                                    sx={{ fontSize: '24px', fontWeight: 800 }}
                                >
                                    34,230
                                </Typography>
                            </Box>
                            <Stack
                                flexDirection="row"
                                gap={2}
                                className="agent-earning-percent"
                            >
                                <ArrowOutward />
                                <Typography variant="body1">20%</Typography>
                            </Stack>
                        </Stack>
                        <Typography sx={{ fontWeight: 700 }}>
                            Total Earnings
                        </Typography>
                        <Box sx={{ textAlign: 'center', py: '10px' }}>
                            <Typography variant="body1">
                                As of 21 Sep, 23
                            </Typography>
                        </Box>
                    </Card>

                    <Box sx={{ my: '20px' }}>
                        <Typography variant="h5" sx={{ fontWeight: 800 }}>
                            Earnings Breakdown
                        </Typography>
                    </Box>

                    <TableContainer component={Paper}>
                        <Table aria-label="simple table">
                            <TableHead sx={{ background: '#1B4753' }}>
                                <TableRow>
                                    <TableCell>Product</TableCell>
                                    <TableCell>Quantity</TableCell>
                                    <TableCell>Earnings</TableCell>
                                </TableRow>
                            </TableHead>
                            <Box sx={{ padding: '15px 15px 0px 15px' }}>
                                <Typography fontWeight={700}>
                                    ◆ Life Insurance
                                </Typography>
                            </Box>
                            <TableBody>
                                {/* {rows.map((row) => ( */}
                                <TableRow
                                    sx={
                                        {
                                            // '&:last-child td, &:last-child th': {
                                            //     border: 0,
                                            // },
                                        }
                                    }
                                >
                                    <TableCell component="th" scope="row">
                                        Policies
                                    </TableCell>
                                    <TableCell>4</TableCell>
                                    <TableCell>3,393</TableCell>
                                </TableRow>
                                <TableRow
                                    sx={{
                                        '&:last-child td, &:last-child th': {
                                            border: 0,
                                        },
                                    }}
                                >
                                    <TableCell component="th" scope="row">
                                        Add-Ons / Riders
                                    </TableCell>
                                    <TableCell>2</TableCell>
                                    <TableCell>3,393</TableCell>
                                </TableRow>
                                <TableRow
                                    sx={{
                                        '&:last-child td, &:last-child th': {
                                            border: 0,
                                        },
                                    }}
                                >
                                    <TableCell component="th" scope="row">
                                        TOTAL
                                    </TableCell>
                                    <TableCell>5</TableCell>
                                    <TableCell>6,594</TableCell>
                                </TableRow>
                                {/* ))} */}
                            </TableBody>
                            <Box sx={{ padding: '15px 15px 0px 15px' }}>
                                <Typography fontWeight={700}>
                                    ◆ Health Insurance
                                </Typography>
                            </Box>
                            <TableBody>
                                <TableRow
                                    sx={
                                        {
                                            // '&:last-child td, &:last-child th': {
                                            //     border: 0,
                                            // },
                                        }
                                    }
                                >
                                    <TableCell component="th" scope="row">
                                        Policies
                                    </TableCell>
                                    <TableCell>4</TableCell>
                                    <TableCell>3,393</TableCell>
                                </TableRow>
                                <TableRow
                                    sx={{
                                        '&:last-child td, &:last-child th': {
                                            border: 0,
                                        },
                                    }}
                                >
                                    <TableCell component="th" scope="row">
                                        Add-Ons / Riders
                                    </TableCell>
                                    <TableCell>2</TableCell>
                                    <TableCell>3,393</TableCell>
                                </TableRow>
                                <TableRow
                                    sx={{
                                        '&:last-child td, &:last-child th': {
                                            border: 0,
                                        },
                                    }}
                                >
                                    <TableCell component="th" scope="row">
                                        TOTAL
                                    </TableCell>
                                    <TableCell>5</TableCell>
                                    <TableCell>6,594</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
            </AgentEarningStyles>
        </Container>
    )
}
const AgentEarningStyles = styled(Box)(({ theme }) => ({
    '.back-next-arrow': {
        color: theme.palette.info.light,
    },
    '.agent-earning-card': {
        padding: theme.spacing(2),
        background: '#047857',
        borderRadius: '12px',
    },
    '.agent-earning-percent': {
        padding: ' 5px 15px 5px 10px',
        border: theme.palette.divider,
        borderRadius: '40px',
    },
}))
