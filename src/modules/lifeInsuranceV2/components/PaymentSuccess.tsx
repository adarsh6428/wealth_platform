import {
    CheckCircle,
    CopyAllOutlined,
    Download,
    Image,
    ShieldOutlined,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Container,
    Divider,
    Grid,
    Typography,
    useTheme,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'

export function PaymentSuccess() {
    const navigate = useNavigate()
    const theme = useTheme()
    return (
        <Container>
            <Header
                options={{
                    text: {
                        title: 'Proposal Form',
                        subtitle: '#XXXXXXX-xxx | Rohan Sharma',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            <Box
                display="flex"
                flexDirection="column"
                textAlign="center"
                justifyContent="center"
                justifyItems="center"
            >
                <Box>
                    <CheckCircle sx={{ fontSize: 250, color: 'green' }} />
                </Box>
                <Box fontSize={24} fontWeight="fontWeightBold">
                    Payment Successfull!
                </Box>
                <Box>Rs.929 paid</Box>
                <Box>
                    <Box
                        display="flex"
                        alignItems="center"
                        alignContent="center"
                        justifySelf="center"
                        justifyContent="center"
                    >
                        <Box>#XXXXXXX-xxx</Box>
                        <Box pt={1}>
                            <CopyAllOutlined />
                        </Box>
                    </Box>
                </Box>
            </Box>
            <Box
                sx={{
                    backgroundColor: theme.palette.background.paper,
                    p: 2,
                    borderRadius: 5,
                    marginBottom: 2,
                }}
            >
                <Image />
                <Box
                    display="flex"
                    alignContent="center"
                    alignItems="center"
                    mb={2}
                >
                    <Box flexShrink={1} pt={0.5}>
                        <ShieldOutlined />
                    </Box>
                    <Box flexGrow={1} pl={1}>
                        HDFC Click 2 Protect Super Life
                    </Box>
                </Box>
                <Grid container spacing={2} sx={{ marginBottom: 2 }}>
                    <Grid item xs={6}>
                        <Box fontSize={13}>Premium Paying term</Box>
                        <Box fontWeight="fontWeightBold">10 Years</Box>
                    </Grid>
                    <Grid item xs={3}>
                        <Box fontSize={13}>Coverage</Box>
                        <Box fontWeight="fontWeightBold">2 CR</Box>
                    </Grid>
                    <Grid item xs={3}>
                        <Box fontSize={13}>Cover upto</Box>
                        <Box fontWeight="fontWeightBold">50 Years</Box>
                    </Grid>
                </Grid>
                <Divider sx={{ borderColor: 'white' }} />
                <Box
                    display="flex"
                    alignContent="center"
                    alignItems="center"
                    my={1}
                >
                    <Box flexShrink={1} pt={0.5}>
                        <ShieldOutlined />
                    </Box>
                    <Box flexGrow={1} pl={1}>
                        Critical Illness
                    </Box>
                </Box>
                <Box display="flex" alignContent="center" alignItems="center">
                    <Box flexShrink={1} pt={0.5}>
                        <ShieldOutlined />
                    </Box>
                    <Box flexGrow={1} pl={1}>
                        Accidental Disablity
                    </Box>
                </Box>
            </Box>
            <Box
                sx={{
                    backgroundColor: theme.palette.background.paper,
                    p: 2,
                    borderRadius: 5,
                    marginTop: 2,
                    textAlign: 'center',
                }}
            >
                Rohan will now receive further communication from HDFC within
                2-3 business days
            </Box>
            <Box
                sx={{
                    backgroundColor: theme.palette.background.paper,
                    p: 2,
                    borderRadius: 5,
                    marginTop: 2,
                }}
            >
                <Typography sx={{ marginBottom: 2 }}>
                    Please advised Rohan to make the payment at his earliest
                    convenience.
                </Typography>
                <Typography component="span" fontWeight="fontWeightBold">
                    6,505 / M
                </Typography>
                <Typography component="span" fontSize={13}>
                    (inc. taxes)
                </Typography>
                <Typography sx={{ marginBottom: 2 }}>Payble Premium</Typography>
                <Button variant="contained" fullWidth>
                    Payment Option
                </Button>
            </Box>
            <Box
                sx={{
                    backgroundColor: theme.palette.background.paper,
                    p: 2,
                    borderRadius: 5,
                    marginTop: 2,
                }}
            >
                <Box display="flex" alignContent="center" alignItems="center">
                    <Box flexGrow={1}>Quotation Doc</Box>
                    <Box flexShrink={1} p={1}>
                        <Download />
                    </Box>
                </Box>
                <Box
                    display="flex"
                    alignContent="center"
                    alignItems="center"
                    borderBottom={1}
                    borderTop={1}
                    py={1}
                >
                    <Box flexGrow={1}>Quotation Doc</Box>
                    <Box flexShrink={1} p={1}>
                        <Download />
                    </Box>
                </Box>
                <Box display="flex" alignContent="center" alignItems="center">
                    <Box flexGrow={1}>Quotation Doc</Box>
                    <Box flexShrink={1} p={1}>
                        <Download />
                    </Box>
                </Box>
            </Box>
        </Container>
    )
}
