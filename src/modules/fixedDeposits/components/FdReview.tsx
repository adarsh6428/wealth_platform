import { Close, DomainVerification } from '@mui/icons-material'
import {
    Box,
    Button,
    Container,
    Dialog,
    Divider,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useCustomerContext } from 'src/providers'

export const FdReview = () => {
    const navigate = useNavigate()
    const { customerData } = useCustomerContext()
    const [isApplicationSent, setIsApplicationSent] = useState<boolean>(false)

    const fdReviewDetails = [
        {
            name: 'Bank for Fixed Deposit',
            value: 'HDFC Bank',
        },
        {
            name: 'Amount to be invested',
            value: '₹1,50,00,000',
        },
        {
            name: 'Rate of Interest',
            value: '6.20%',
        },
        {
            name: 'Tentative Maturity Amount',
            value: '₹1,71,20,650',
        },
        {
            name: 'Date of Maturity',
            value: '02-Nov-2027',
        },
        {
            name: 'Tenure',
            value: '4 years, 5 months',
        },
        {
            name: 'Nominee',
            value: 'Akanksha Rohan Sharma',
        },
        {
            name: 'Interest Payable',
            value: 'On Maturity',
        },
        {
            name: 'Maturity Instructions',
            value: 'Re-invest',
        },
    ]

    return (
        <>
            <Header
                options={{
                    text: {
                        title: 'Fixed Deposit Investment',
                        subtitle: customerData?.fullName,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />

            <Container>
                <Typography variant="h4">Review investment details</Typography>

                <Stack gap={2.5} mt={2}>
                    {fdReviewDetails.map((details) => (
                        <Stack key={details.name} gap={1}>
                            <Typography variant="body1" color="#666666">
                                {details.name}
                            </Typography>
                            <Typography variant="h6">
                                {details.value}
                            </Typography>
                        </Stack>
                    ))}
                </Stack>

                <Stack
                    sx={{
                        position: 'fixed',
                        bottom: 0,
                        left: 0,
                        padding: 2,
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        width: '100%',
                    }}
                >
                    <Button
                        variant="contained"
                        color="info"
                        fullWidth
                        onClick={() => setIsApplicationSent(true)}
                    >
                        Send Application
                    </Button>
                </Stack>

                {isApplicationSent && <ApplicationSuccessDialog />}
            </Container>
        </>
    )
}

const ApplicationSuccessDialog = () => {
    const theme = useTheme()
    const navigate = useNavigate()

    return (
        <Dialog
            open
            scroll="paper"
            PaperProps={{
                style: {
                    width: '100%',
                    padding: theme.spacing(2),
                    background: theme.palette.background.paper,
                },
            }}
        >
            <Stack alignItems="flex-end">
                <IconButton>
                    <Close onClick={() => navigate('/')} />
                </IconButton>
            </Stack>
            <Stack textAlign="center" alignItems="center" gap={2}>
                <IconButton
                    sx={{
                        width: '140px',
                        height: '140px',

                        backgroundColor: 'common.greenWarm',
                    }}
                >
                    <DomainVerification sx={{ fontSize: '48px' }} />
                </IconButton>
                <Typography variant="h4">
                    Application submitted successfully!
                </Typography>
                <Typography variant="body1">
                    Reference Number:{' '}
                    <Box display="inline" fontWeight={700}>
                        4920420211
                    </Box>
                </Typography>
            </Stack>

            <Divider sx={{ my: 2 }} />

            <Stack gap={1.5}>
                <Stack gap={0.5}>
                    <Typography variant="body1" color="common.lightgrey">
                        Assigned DA
                    </Typography>
                    <Typography variant="h6">Suresh Shetty</Typography>
                </Stack>
                <Stack gap={0.5}>
                    <Typography variant="body1" color="common.lightgrey">
                        DSA Contact Number
                    </Typography>
                    <Typography variant="h6">+91 99921 45754</Typography>
                </Stack>
            </Stack>

            <Typography
                variant="body2"
                sx={{
                    backgroundColor: 'common.darkBlue',
                    padding: theme.spacing(1.5),
                    borderRadius: theme.spacing(1),
                    textAlign: 'center',
                    marginTop: theme.spacing(2),
                }}
            >
                Above details shared with Rohan on their registered phone and
                email.
            </Typography>
        </Dialog>
    )
}
