import { InfoOutlined } from '@mui/icons-material'
import {
    Box,
    Card,
    Container,
    Divider,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import InsuranceFix2Display from './insuranceFix2Display'
import { InsuranceFixDialog } from './insuranceFixDialog'

export const InsuranceDisplay = () => {
    const theme = useTheme()
    const navigate = useNavigate()

    return (
        <Container
            sx={{ backgroundColor: theme.palette.background.default, mb: 5 }}
            disableGutters
        >
            <Header
                options={{
                    icon: {
                        secondary: <InfoOutlined />,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                    text: {
                        title: 'Health Insurance Details',
                    },
                }}
            />
            <Box p={2}>
                <Card
                    sx={{
                        p: 2,
                        gap: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        borderRadius: 3.51,
                    }}
                >
                    <Box display="flex">
                        <Box flexGrow={1}>
                            <Typography>Life Insurance</Typography>
                            <Typography fontWeight="fontWeightBold">
                                Score
                            </Typography>
                        </Box>
                        <Box flexShrink={1} p={1} alignItems="center">
                            <Stack
                                gap={1}
                                display="flex"
                                direction="row"
                                alignContent="center"
                                alignItems="center"
                            >
                                <Typography
                                    fontSize={20}
                                    fontWeight="fontWeightBold"
                                >
                                    140
                                </Typography>
                                <Typography>/200</Typography>
                            </Stack>
                        </Box>
                    </Box>
                    <Stack
                        display="flex"
                        direction="row"
                        gap={1}
                        p={1}
                        fontSize={12}
                    >
                        <Typography>Total Insurance cover is </Typography>
                        <Typography fontWeight="fontWeightBold">
                            Adequate
                        </Typography>
                    </Stack>
                </Card>
            </Box>

            <Box p={2}>
                <Card
                    sx={{
                        p: 2,
                        gap: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        borderRadius: 3.51,
                    }}
                >
                    <Stack
                        display="flex"
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Typography fontWeight="fontWeightBold" fontSize={20}>
                            Life Cover
                        </Typography>
                        <Typography>Insured</Typography>
                    </Stack>
                    <Stack
                        display="flex"
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Stack>
                            <Typography>Ideal</Typography>
                            <Typography>Current</Typography>
                            <Typography>Gap</Typography>
                        </Stack>
                        <Stack>
                            <Typography>2.5L</Typography>
                            <Typography>13.2L</Typography>
                            <Typography>11.8L</Typography>
                        </Stack>
                    </Stack>
                    <Divider />
                    <Stack>
                        <InsuranceFixDialog modalBtnCaption="FIX THIS!!!" />
                    </Stack>
                </Card>
            </Box>

            <Box p={2}>
                <Card
                    sx={{
                        p: 2,
                        gap: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        borderRadius: 3.51,
                        mb: 2,
                    }}
                >
                    <Stack
                        display="flex"
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Typography fontWeight="fontWeightBold" fontSize={20}>
                            Health Cover
                        </Typography>
                        <Typography>Insured</Typography>
                    </Stack>
                    <Stack
                        display="flex"
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Stack>
                            <Typography>Ideal</Typography>
                            <Typography>Current</Typography>
                            <Typography>Gap</Typography>
                        </Stack>
                        <Stack>
                            <Typography>2.5L</Typography>
                            <Typography>13.2L</Typography>
                            <Typography>11.8L</Typography>
                        </Stack>
                    </Stack>
                    <Divider />
                    <Stack
                        display="flex"
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Typography fontWeight="fontWeightBold" fontSize={20}>
                            Critical Illiness Cover
                        </Typography>
                        <Typography>Insured</Typography>
                    </Stack>
                    <Stack
                        display="flex"
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Stack>
                            <Typography>Ideal</Typography>
                            <Typography>Current</Typography>
                            <Typography>Gap</Typography>
                        </Stack>
                        <Stack>
                            <Typography>2.5L</Typography>
                            <Typography>13.2L</Typography>
                            <Typography>11.8L</Typography>
                        </Stack>
                    </Stack>
                    <Divider />
                    <Stack
                        display="flex"
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Typography fontWeight="fontWeightBold" fontSize={20}>
                            Accidental Health Cover
                        </Typography>
                        <Typography>Insured</Typography>
                    </Stack>
                    <Stack
                        display="flex"
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Stack>
                            <Typography>Ideal</Typography>
                            <Typography>Current</Typography>
                            <Typography>Gap</Typography>
                        </Stack>
                        <Stack>
                            <Typography>2.5L</Typography>
                            <Typography>13.2L</Typography>
                            <Typography>11.8L</Typography>
                        </Stack>
                    </Stack>
                    <Divider />
                    <Stack direction="row" gap={1} display="inline-flex">
                        <Typography>
                            You need to increase your health cover by
                        </Typography>
                        <Typography fontWeight="fontWeightBold">
                            {' '}
                            12,75,000
                        </Typography>
                    </Stack>
                    <Stack>
                        <InsuranceFix2Display modalBtnCaption="FIX THIS!!!" />
                    </Stack>
                </Card>
            </Box>
        </Container>
    )
}

// export default InsuranceDisplay
