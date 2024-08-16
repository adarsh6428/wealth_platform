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
import { format } from 'date-fns'
import { PropsWithChildren, useMemo, useState } from 'react'
import {
    createSearchParams,
    useNavigate,
    useParams,
    useSearchParams,
} from 'react-router-dom'
import { toast } from 'react-toastify'
import { Header } from 'src/components'
import { GenderMap } from 'src/modules/addClient/constant'
import {
    useCountryContext,
    useCustomerContext,
    useLifeInsuranceQuotationContext,
    useLifePolicyContext,
} from 'src/providers'
import {
    ISaveApplication,
    downloadFileUsingURL,
    getDifferenceInYearsFromNow,
} from 'src/utilities'
import { getValueToDisplay } from '../helper'
import {
    useGenerateProposalForm,
    useGenerateQuotationPDFMutation,
    useGeneratedBIData,
} from '../hooks'
import { OffersRecommendationSchema } from '../lifeInsurance.constants'
import { QuotationFooter } from './quotationForm/components'

export const QuotationSummary = () => {
    const [openPayOptionsDialog, setOpenPayOptionsDialog] = useState(false)
    const { formatCurrency } = useCountryContext()
    const { handleShowSummary, quotationDetails } =
        useLifeInsuranceQuotationContext()
    const { selectedProduct, getLifeOffers } = useLifePolicyContext()

    if (!selectedProduct) {
        getLifeOffers()
    }

    const {
        planData,
        ridersData,
        totalPremium,
        totalSumAssured,
        amountIncludingTaxes,
    } = useGeneratedBIData(
        JSON.parse(
            quotationDetails?.quotationdetailList?.[0]?.outputstring ?? 'null'
        )
    )
    const [searchParams] = useSearchParams()
    const quotationId = searchParams.get('quotationId')

    const handleCloseSummary = () => {
        handleShowSummary(false)
    }
    const { customerData } = useCustomerContext()

    const generateQuotationPDF = useGenerateQuotationPDFMutation()

    const headerSubTitle = `${customerData?.fullName} - ${getDifferenceInYearsFromNow(customerData?.dob ?? '')}${customerData?.gender.toUpperCase()} - ${customerData?.smokingStatus ? 'Smoker' : 'Non Smoker'} - 20L`

    const imgData = selectedProduct?.companyID

    const handleRedirect = async (contentHeading: 'brochure' | 'Video') => {
        const content = selectedProduct?.productContent?.filter(
            (linkType) => linkType.contentHeading === contentHeading
        )
        if (content?.[0]?.contentURL) {
            if (contentHeading === 'brochure') {
                if (window.flutter_inappwebview) {
                    downloadFileUsingURL(content[0]?.contentURL)
                }
            } else if (contentHeading === 'Video')
                window.open(content[0]?.contentURL, '_blank') // '_blank' opens the link in a new tab
        }
    }

    return (
        <Container sx={{ px: 0 }}>
            <Header
                options={{
                    text: {
                        title: 'Quotation Summary',
                        subtitle: headerSubTitle,
                    },
                    icon: {
                        primary: <ArrowBack />,
                        secondary: <Share />,
                    },
                    iconAction: {
                        primary: handleCloseSummary,
                    },
                }}
            />
            <PayOptionsDialog
                openPayOptionsDialog={openPayOptionsDialog}
                setOpenPayOptionsDialog={setOpenPayOptionsDialog}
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
                                src={
                                    imgData
                                        ? `/assets/company-logos/${imgData}.png`
                                        : `/assets/images/logo.svg`
                                }
                                height={50}
                                width={100}
                                sx={{
                                    objectFit: 'contain',
                                    objectPosition: 'center',
                                }}
                                bgcolor="common.white"
                                borderRadius={3}
                                alt={planData.name}
                            />
                            <Stack direction="row">
                                <IconButton
                                    onClick={() => handleRedirect('Video')}
                                    aria-label="Video Play"
                                >
                                    <Box
                                        component="img"
                                        src="/assets/icons/play_circle.svg"
                                        alt="Video Icon"
                                    />
                                </IconButton>
                                <Divider orientation="vertical" />
                                <IconButton
                                    onClick={() => {
                                        if (!quotationId) {
                                            toast.error(
                                                'Quotation Id not found'
                                            )
                                            return
                                        }
                                        generateQuotationPDF(quotationId ?? '')
                                    }}
                                    aria-label="Download BI"
                                >
                                    <Box
                                        component="img"
                                        src="/assets/icons/download.svg"
                                        alt="Download Icon"
                                    />
                                </IconButton>
                            </Stack>
                        </Stack>

                        <PlanDetail {...planData}>
                            {/* <Stack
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
                            </Stack> */}
                        </PlanDetail>
                        {ridersData?.map((item) => (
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
                                    {formatCurrency(
                                        totalPremium,
                                        {
                                            notation: 'compact',
                                            currency: 'INR',
                                        },
                                        'IN'
                                    )}
                                    / M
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
                                    {formatCurrency(
                                        totalSumAssured,
                                        {
                                            currency: 'INR',
                                            notation: 'compact',
                                        },
                                        'IN'
                                    )}
                                    / M
                                </Typography>
                            </Stack>
                        </Stack>
                    </Stack>
                </Card>
                <ClientDetail />
                <TermsAndConditionsCard />
            </Stack>
            <QuotationFooter
                btnContent="PAY PREMIUM"
                amount={amountIncludingTaxes}
                // amount={totalPremium}
                onClick={() => setOpenPayOptionsDialog(true)}
            />
        </Container>
    )
}

interface IRiderProps {
    name: string
    modalPremium: number
    policyTerm: number
    premiumPaymentTerm: number
    sumAssured: number
}

const PlanDetail = ({
    children,
    name,
    modalPremium,
    policyTerm,
    premiumPaymentTerm,
    sumAssured,
}: PropsWithChildren<IRiderProps>) => {
    const { formatCurrency } = useCountryContext()
    return (
        <>
            <Stack gap={1}>
                <Stack direction="row" justifyContent="space-between">
                    <Typography variant="h6">{name}</Typography>
                    <Typography variant="overline" lineHeight={1.5}>
                        {formatCurrency(
                            modalPremium,
                            {
                                notation: 'compact',
                                currency: 'INR',
                            },
                            'IN'
                        )}
                        /M
                    </Typography>
                </Stack>
                <Grid container>
                    <Grid item container xs={4} direction="column">
                        <Typography
                            mb={0.5}
                            variant="body2"
                            fontSize={11}
                            color="common.lightgrey"
                        >
                            PT
                        </Typography>
                        <Typography variant="body2">
                            {getValueToDisplay(policyTerm)} Years
                        </Typography>
                    </Grid>
                    <Grid item container xs={4} direction="column">
                        <Typography
                            mb={0.5}
                            variant="body2"
                            fontSize={11}
                            color="common.lightgrey"
                        >
                            PPT
                        </Typography>
                        <Typography variant="body2">
                            {getValueToDisplay(premiumPaymentTerm)} Years
                        </Typography>
                    </Grid>
                    <Grid item container xs={4} direction="column">
                        <Typography
                            mb={0.5}
                            variant="body2"
                            fontSize={11}
                            color="common.lightgrey"
                        >
                            Benefits
                        </Typography>
                        <Typography variant="body2">
                            {formatCurrency(
                                sumAssured,
                                {
                                    notation: 'compact',
                                    currency: 'INR',
                                },
                                'IN'
                            )}
                        </Typography>
                    </Grid>
                </Grid>
                {children}
            </Stack>
            <Divider />
        </>
    )
}

const ClientDetail = () => {
    const { customerData } = useCustomerContext()
    const [searchParams] = useSearchParams()
    const customerAddress = useMemo(() => {
        const permanentAddress = customerData?.customerAddresses.find(
            ({ addressType }) => addressType === 'Permanent'
        )
        if (!permanentAddress) return '-'
        const {
            addressLine1,
            addressLine2,
            addressLine3,
            addressLine4,
            addressLine5,
            cityName,
            stateName,
            countryName,
            pinCode,
        } = permanentAddress
        const address = [
            addressLine1,
            addressLine2,
            addressLine3,
            addressLine4,
            addressLine5,
            cityName,
            stateName,
            countryName,
            pinCode,
        ]
            .filter((value) => !!value)
            .join(', ')
        return address
    }, [customerData?.customerAddresses])

    const education = OffersRecommendationSchema.find(
        (item) => item.key === 'educational-qualification'
    )?.options.find(
        (option) =>
            option.value === searchParams.get('educational-qualification')
    )?.label

    const incomeStability = OffersRecommendationSchema.find(
        (item) => item.key === 'financial-stability'
    )?.options.find(
        (option) => option.value === searchParams.get('financial-stability')
    )?.label

    const annualIncome = OffersRecommendationSchema.find(
        (item) => item.key === 'annual-income'
    )?.options.find(
        (option) =>
            option.value.toString() === searchParams.get('annual-income')
    )?.label

    return (
        <Card sx={{ borderRadius: 4 }}>
            <Stack p={2} gap={2}>
                <Typography variant="h6" fontSize={18}>
                    Client Details{' '}
                </Typography>
                <Stack gap={0.5}>
                    <Typography variant="body1" color="common.lightgrey">
                        Full Name
                    </Typography>
                    <Typography variant="h6">
                        {customerData?.fullName}
                    </Typography>
                </Stack>
                <Stack gap={0.5}>
                    <Typography variant="body1" color="common.lightgrey">
                        Date of Birth
                    </Typography>
                    <Typography variant="h6">
                        {format(
                            customerData?.dob
                                ? new Date(customerData?.dob)
                                : new Date(),
                            'dd/mm/yyyy'
                        )}
                    </Typography>
                </Stack>
                <Stack gap={0.5}>
                    <Typography variant="body1" color="common.lightgrey">
                        Gender
                    </Typography>
                    <Typography variant="h6" textTransform="capitalize">
                        {GenderMap[
                            (customerData?.gender ??
                                '') as keyof typeof GenderMap
                        ] ?? '-'}
                    </Typography>
                </Stack>
                <Stack gap={0.5}>
                    <Typography variant="body1" color="common.lightgrey">
                        Address
                    </Typography>
                    <Typography variant="h6">{customerAddress}</Typography>
                </Stack>
                <Divider />
                <Stack gap={0.5}>
                    <Typography variant="body1" color="common.lightgrey">
                        Smoking Status
                    </Typography>
                    <Typography variant="h6">
                        {customerData?.smokingStatus ? 'Smoker' : 'Non-Smoker'}
                    </Typography>
                </Stack>
                {education && (
                    <Stack gap={0.5}>
                        <Typography variant="body1" color="common.lightgrey">
                            Education Qualification
                        </Typography>
                        <Typography variant="h6"> {education}</Typography>
                    </Stack>
                )}

                {incomeStability && (
                    <Stack gap={0.5}>
                        <Typography variant="body1" color="common.lightgrey">
                            Income Stability
                        </Typography>
                        <Typography variant="h6">{incomeStability}</Typography>
                    </Stack>
                )}

                {annualIncome && (
                    <Stack gap={0.5}>
                        <Typography variant="body1" color="common.lightgrey">
                            Annual Income
                        </Typography>
                        <Typography variant="h6"> {annualIncome}</Typography>
                    </Stack>
                )}
                {/*  <Stack gap={0.5}>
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
                </Stack> */}
            </Stack>
        </Card>
    )
}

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
    setOpenPayOptionsDialog: React.Dispatch<React.SetStateAction<boolean>>
    onClose: () => void
}

const PayOptionsDialog = ({
    openPayOptionsDialog,
    setOpenPayOptionsDialog,
    onClose,
}: IPayOptionsDialogProps) => {
    const { postSaveApplication } = useGenerateProposalForm()
    const { productMaster } = useLifeInsuranceQuotationContext()
    const [searchParams] = useSearchParams()

    const handleRedirection = (arg: 'paynow' | 'paylater') => {
        postSaveApplication.mutate(undefined, {
            onSuccess: (res) => {
                const response = res.data?.response as ISaveApplication[]
                const proposalId = response?.find(
                    ({ proposaluniqueid }) => !!proposaluniqueid
                )?.proposaluniqueid
                if (!proposalId) return
                if (arg === 'paynow') {
                    navigate(
                        `/${customerId}/life-insurance/products/${productId}/pay-premium/${quotationId}/${proposalId}`
                    )
                }
                if (arg === 'paylater') {
                    navigate({
                        pathname: `/${customerId}/life-insurance/proposal-form/${proposalId}`,
                        search: createSearchParams({
                            productId: (
                                productMaster?.ProductId ?? ''
                            ).toString(),
                            quotationId: (quotationId ?? '').toString(),
                        })?.toString(),
                    })
                }
            },
        })
    }
    const navigate = useNavigate()
    const { customerId, productId } = useParams()
    const quotationId = searchParams.get('quotationId')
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
                    onClick={() => {
                        handleRedirection('paynow')
                    }}
                >
                    Pay Now - Send Link to Client
                </Button>
                <Button
                    variant="outlined"
                    onClick={() => handleRedirection('paylater')}
                >
                    Pay Later
                </Button>
            </Stack>
        </Dialog>
    )
}
