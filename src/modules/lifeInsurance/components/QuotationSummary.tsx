import { ArrowBack, Close, Share } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Checkbox,
    Container,
    Dialog,
    Divider,
    FormControlLabel,
    Grid,
    IconButton,
    Link,
    Stack,
    Typography,
} from '@mui/material'
import { PropsWithChildren, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useCountryContext } from 'src/providers'
import { QuotationFooter } from './quotationForm/components'

export const QuotationSummary = () => {
    const navigate = useNavigate()
    const { symbol } = useCountryContext()
    const [openPayOptionsDialog, setOpenPayOptionsDialog] = useState(false)
    return (
        <Container sx={{ px: 0 }}>
            <Header
                options={{
                    text: {
                        title: 'Quotation Summary',
                        subtitle: 'Rohan Sharma - 22F - Non Smoking - 20L',
                    },
                    icon: {
                        primary: <ArrowBack />,
                        secondary: <Share />,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            <PayOptionsDialog
                openPayOptionsDialog={openPayOptionsDialog}
                onClose={() => setOpenPayOptionsDialog(false)}
            />
            <Stack p={2} gap={2}>
                <Card sx={{ borderRadius: 4 }}>
                    <Stack p={2} gap={2}>
                        <Stack
                            alignItems="center"
                            direction="row"
                            justifyContent="space-between"
                        >
                            <Box
                                component="img"
                                src="/assets/images/life-insurance-company.png"
                                height={50}
                                width={100}
                                sx={{
                                    objectFit: 'contain',
                                    objectPosition: 'center',
                                }}
                                bgcolor="common.white"
                                borderRadius={3}
                            />
                            <Stack direction="row">
                                <IconButton>
                                    <Box
                                        component="img"
                                        src="/assets/icons/play_circle.svg"
                                    />
                                </IconButton>
                                <Divider orientation="vertical" />
                                <IconButton>
                                    <Box
                                        component="img"
                                        src="/assets/icons/download.svg"
                                    />
                                </IconButton>
                            </Stack>
                        </Stack>

                        <PlanDetail
                            name="Protect Super Life"
                            amount={1250}
                            PTValue={10}
                            PPTValue={5}
                            benefitsValue={1.5}
                        >
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography
                                    variant="body2"
                                    color="common.lightgrey"
                                >
                                    Return of Premium
                                </Typography>
                                <Typography variant="body2">Yes</Typography>
                            </Stack>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography
                                    variant="body2"
                                    color="common.lightgrey"
                                >
                                    Increasing Life Cover
                                </Typography>
                                <Typography variant="body2">5% YoY</Typography>
                            </Stack>
                        </PlanDetail>
                        {dummyRiderData.map((item) => (
                            <PlanDetail key={item.name} {...item} />
                        ))}
                        <Stack gap={1}>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography variant="h6">
                                    Total Premium
                                </Typography>
                                <Typography variant="overline" lineHeight={1.5}>
                                    {symbol}
                                    {(3450).toLocaleString()}/M
                                </Typography>
                            </Stack>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography variant="h6">
                                    Total Benefits{' '}
                                </Typography>
                                <Typography variant="overline" lineHeight={1.5}>
                                    {symbol}6.5/L
                                </Typography>
                            </Stack>
                        </Stack>
                    </Stack>
                </Card>
                <ClientDetail />
                <TermsAndConditionsCard />
            </Stack>
            <QuotationFooter
                btnText="PAY PREMIUM"
                amount={6504 * 12}
                onClick={() => setOpenPayOptionsDialog(true)}
            />
        </Container>
    )
}

interface IRiderProps {
    name: string
    amount: number
    PTValue: number
    PPTValue: number
    benefitsValue: number
}

const PlanDetail = ({
    children,
    name,
    amount,
    PTValue,
    PPTValue,
    benefitsValue,
}: PropsWithChildren<IRiderProps>) => {
    const { symbol } = useCountryContext()
    return (
        <>
            <Stack gap={1}>
                <Stack direction="row" justifyContent="space-between">
                    <Typography variant="h6">{name}</Typography>
                    <Typography variant="overline" lineHeight={1.5}>
                        {symbol}
                        {amount.toLocaleString()}/M
                    </Typography>
                </Stack>
                <Grid container>
                    <Grid item xs={4} direction="column">
                        <Typography
                            mb={0.5}
                            variant="body2"
                            fontSize={11}
                            color="common.lightgrey"
                        >
                            PT
                        </Typography>
                        <Typography variant="body2">{PTValue} Years</Typography>
                    </Grid>
                    <Grid item xs={4} direction="column">
                        <Typography
                            mb={0.5}
                            variant="body2"
                            fontSize={11}
                            color="common.lightgrey"
                        >
                            PPT
                        </Typography>
                        <Typography variant="body2">
                            {PPTValue} Years
                        </Typography>
                    </Grid>
                    <Grid item xs={4} direction="column">
                        <Typography
                            mb={0.5}
                            variant="body2"
                            fontSize={11}
                            color="common.lightgrey"
                        >
                            Benefits
                        </Typography>
                        <Typography variant="body2">
                            {symbol}
                            {benefitsValue}L
                        </Typography>
                    </Grid>
                </Grid>
                {children}
            </Stack>
            <Divider />
        </>
    )
}

const dummyRiderData = [
    {
        name: 'Critical Illness',
        amount: 450,
        PTValue: 10,
        PPTValue: 5,
        benefitsValue: 1.5,
    },
    {
        name: 'CritiCare Plus Benefit',
        amount: 60,
        PTValue: 10,
        PPTValue: 5,
        benefitsValue: 1.5,
    },
    {
        name: 'Accidental Total and Permanent Disability Benefit',
        amount: 1120,
        PTValue: 10,
        PPTValue: 5,
        benefitsValue: 1.5,
    },
]

const ClientDetail = () => (
    <Card sx={{ borderRadius: 4 }}>
        <Stack p={2} gap={2}>
            <Typography variant="h6">Client Details </Typography>
            <Stack gap={0.5}>
                <Typography variant="body1" color="common.lightgrey">
                    Full Name
                </Typography>
                <Typography variant="h6">Rohan Sharma</Typography>
            </Stack>
            <Stack gap={0.5}>
                <Typography variant="body1" color="common.lightgrey">
                    Date of Birth
                </Typography>
                <Typography variant="h6">16/01/1992</Typography>
            </Stack>
            <Stack gap={0.5}>
                <Typography variant="body1" color="common.lightgrey">
                    Gender
                </Typography>
                <Typography variant="h6">Male</Typography>
            </Stack>
            <Stack gap={0.5}>
                <Typography variant="body1" color="common.lightgrey">
                    Address
                </Typography>
                <Typography variant="h6">
                    123, Mittal Tower, C Wing, 12th Floor Nariman Point, Mumbai,
                    Maharashtra 400 021.
                </Typography>
            </Stack>
            <Divider />
            <Stack gap={0.5}>
                <Typography variant="body1" color="common.lightgrey">
                    Smoking Status
                </Typography>
                <Typography variant="h6">Non-Smoker</Typography>
            </Stack>
            <Stack gap={0.5}>
                <Typography variant="body1" color="common.lightgrey">
                    Education Qualification
                </Typography>
                <Typography variant="h6"> Post Graduate</Typography>
            </Stack>
            <Stack gap={0.5}>
                <Typography variant="body1" color="common.lightgrey">
                    Income Stability
                </Typography>
                <Typography variant="h6">Somewhat Stable</Typography>
            </Stack>
            <Stack gap={0.5}>
                <Typography variant="body1" color="common.lightgrey">
                    Annual Income
                </Typography>
                <Typography variant="h6"> Above ₹20L</Typography>
            </Stack>
            <Stack gap={0.5}>
                <Typography variant="body1" color="common.lightgrey">
                    COVID Vaccination
                </Typography>
                <Typography variant="h6"> Yes, 2 Doses</Typography>
            </Stack>
            <Stack gap={0.5}>
                <Typography variant="body1" color="common.lightgrey">
                    Marriage Status
                </Typography>
                <Typography variant="h6"> Unmarried</Typography>
            </Stack>
        </Stack>
    </Card>
)

const TermsAndConditionsCard = () => (
    <Card sx={{ borderRadius: 4, p: 2, pt: 1 }}>
        <FormControlLabel
            control={<Checkbox sx={{ alignSelf: 'flex-start' }} />}
            label={
                <Typography variant="body1" mt={1}>
                    I hereby agree that I have read and agreed to the{' '}
                    <Link
                        href="#tnc"
                        sx={{
                            fontWeight: '700',
                            color: 'info.light',
                            textDecorationColor: 'unset',
                        }}
                    >
                        terms and conditions
                    </Link>{' '}
                    of the policy and website.
                </Typography>
            }
        />
    </Card>
)

interface IPayOptionsDialogProps {
    openPayOptionsDialog: boolean
    onClose: () => void
}

const PayOptionsDialog = ({
    openPayOptionsDialog,
    onClose,
}: IPayOptionsDialogProps) => {
    const navigate = useNavigate()
    return (
        <Dialog
            open={openPayOptionsDialog}
            onClose={onClose}
            PaperProps={{
                sx: {
                    position: 'absolute',
                    bottom: 0,
                    borderRadius: 4,
                    p: 2,
                    width: 'calc(100% - 32px)',
                    my: 2,
                },
            }}
        >
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
            >
                <Typography variant="h4">Pay Options</Typography>
                <IconButton onClick={onClose}>
                    <Close />
                </IconButton>
            </Stack>
            <Stack gap={2}>
                <Button
                    variant="contained"
                    onClick={() => navigate(`/life-insurance/life-insurance`)}
                >
                    Pay Now - Send Link to Client
                </Button>
                <Button variant="outlined" onClick={onClose}>
                    Pay Later
                </Button>
            </Stack>
        </Dialog>
    )
}
