import { Close } from '@mui/icons-material'
import {
    Box,
    Card,
    Container,
    Divider,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { SetStateAction } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'

// export const PremiumBreakup = ({ data }: { data }) => {

export const PremiumBreakup = ({
    setShowPremiumBreakup,
    productName,
}: {
    setShowPremiumBreakup: React.Dispatch<SetStateAction<boolean>>
    productName: string
}) => {
    const navigate = useNavigate()

    // TODO: Integrate APIs
    // TODO: understand the premium break up thing.. Like do we have to calculate things on frontend & send the data to backend as whole?

    return (
        <Container sx={{ px: 0 }}>
            <Header
                disableBack
                options={{
                    text: {
                        title: 'Premium Break-up',
                        subtitle: productName,
                    },
                    icon: {
                        secondary: <Close />,
                    },
                    iconAction: {
                        secondary: () => setShowPremiumBreakup(false),
                    },
                }}
            />

            <PremiumBreakupStyle>
                <Typography variant="body1" className="breakup-title">
                    Product
                </Typography>
                <Stack className="breakup-price-detail">
                    <Typography variant="body2">
                        Family Health Protector
                    </Typography>
                    <Typography variant="h6">₹1,250</Typography>
                </Stack>

                <Typography className="breakup-title">Riders</Typography>
                <Stack className="breakup-price-detail">
                    <Typography variant="body2">Critical illness</Typography>
                    <Typography variant="h6">₹1,250</Typography>
                </Stack>

                <Divider className="divider" />

                <Stack className="breakup-price-detail">
                    <Typography variant="body2">
                        Accidental Disability
                    </Typography>
                    <Typography variant="h6">₹850</Typography>
                </Stack>

                <Typography className="breakup-title">Addons</Typography>
                <Stack className="breakup-price-detail">
                    <Typography variant="body2">
                        Supra Super Topup (I)
                    </Typography>
                    <Typography variant="h6">₹1,250</Typography>
                </Stack>

                <Divider className="divider" />

                <Stack className="breakup-price-detail">
                    <Typography variant="body2">Health Recharge</Typography>
                    <Typography variant="h6">₹850</Typography>
                </Stack>

                <Typography className="breakup-title">Taxes</Typography>
                <Stack className="breakup-price-detail">
                    <Typography variant="body2">GST</Typography>
                    <Typography variant="h6">₹1,250</Typography>
                </Stack>

                <Stack className="footer-container">
                    <Typography sx={{ flex: 1, fontWeight: 700 }}>
                        Total
                    </Typography>
                    <Box sx={{ textAlign: 'right' }}>
                        <Typography>₹ 4,560 </Typography>
                        <Typography>Monthly</Typography>
                    </Box>
                </Stack>
            </PremiumBreakupStyle>
        </Container>
    )
}

const PremiumBreakupStyle = styled(Card)(({ theme }) => ({
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
    '.breakup-title': {
        fontWeight: '700',
        fontSize: theme.spacing(2.25),
        padding: '28px 0 12px 0',
    },
    '.breakup-price-detail': {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: theme.spacing(2),
        padding: theme.spacing(0.5, 0),
    },
    '.divider': {
        background: theme.palette.divider,
        margin: theme.spacing(1.25, 0),
    },
    '.footer-container': {
        gap: theme.spacing(1.5),
        color: theme.palette.common.lightGreen,
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: theme.palette.common.black,
        padding: '16px',
        justifyContent: 'center',
        marginTop: 0,
        alignItems: 'flex-start',
        flexDirection: 'row',
        [theme.breakpoints.up('md')]: {
            backgroundColor: '',
            justifyContent: 'flex-end',
        },
    },
}))
