import {
    Box,
    Card,
    Container,
    Divider,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useHealthContext } from 'src/providers/health'
import { HealthInsuranceSteps } from 'src/utilities'

export const PremiumBreakup = () => {
    const navigate = useNavigate()

    const { setActiveStep } = useHealthContext()

    useEffect(() => setActiveStep(HealthInsuranceSteps.premiumBreakup))

    return (
        <Container sx={{ px: 0 }}>
            <Header
                options={{
                    text: {
                        title: 'Premium Break-Up',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />

            <PremiumBreakupStyle>
                <Typography className="breakup-title">Product</Typography>
                <Stack className="breakup-price-detail">
                    <Typography className="breakup-price-detail-name">
                        Family Health Protector
                    </Typography>
                    <Typography className="breakup-price-detail-price">
                        ₹1,250
                    </Typography>
                </Stack>

                <Typography className="breakup-title">Riders</Typography>
                <Stack className="breakup-price-detail">
                    <Typography className="breakup-price-detail-name">
                        Critical illness
                    </Typography>
                    <Typography className="breakup-price-detail-price">
                        ₹1,250
                    </Typography>
                </Stack>

                <Divider className="divider" />

                <Stack className="breakup-price-detail">
                    <Typography className="breakup-price-detail-name">
                        Accidental Disability
                    </Typography>
                    <Typography className="breakup-price-detail-price">
                        ₹850
                    </Typography>
                </Stack>

                <Typography className="breakup-title">Addons</Typography>
                <Stack className="breakup-price-detail">
                    <Typography className="breakup-price-detail-name">
                        Supra Super Topup (I)
                    </Typography>
                    <Typography className="breakup-price-detail-price">
                        ₹1,250
                    </Typography>
                </Stack>

                <Divider className="divider" />

                <Stack className="breakup-price-detail">
                    <Typography className="breakup-price-detail-name">
                        Health Recharge
                    </Typography>
                    <Typography className="breakup-price-detail-price">
                        ₹850
                    </Typography>
                </Stack>

                <Typography className="breakup-title">Taxes</Typography>
                <Stack className="breakup-price-detail">
                    <Typography className="breakup-price-detail-name">
                        GST
                    </Typography>
                    <Typography className="breakup-price-detail-price">
                        ₹1,250
                    </Typography>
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
        fontSize: '18px',
        padding: '28px 0 12px 0',
    },
    '.breakup-price-detail': {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        padding: '4px 0',
    },
    '.breakup-price-detail-name': {
        fontSize: '14px',
    },
    '.breakup-price-detail-price': {
        fontSize: '16px',
        fontWeight: '700',
    },
    '.divider': {
        background: theme.palette.divider,
        marginTop: '10px',
        marginBottom: '10px',
    },
    '.footer-container': {
        gap: '12px',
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
