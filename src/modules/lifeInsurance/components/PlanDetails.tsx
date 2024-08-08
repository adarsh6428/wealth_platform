import {
    Close,
    FileDownloadOutlined,
    PlayCircleFilledWhiteOutlined,
    Share,
} from '@mui/icons-material'
import {
    Box,
    Button,
    ButtonGroup,
    Card,
    Container,
    Divider,
    IconButton,
    Stack,
    styled,
    Tab,
    Tabs,
    Typography,
} from '@mui/material'
import React, { Fragment, useCallback, useMemo, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { ButtonContainer } from 'src/components'
import { useCountryContext } from 'src/providers'
import { useLifePolicyContext } from 'src/providers/lifeInsurancePolicy'
import {
    downloadFileUsingURL,
    handleDownloadFile,
    TabPanelProps,
} from 'src/utilities'
import { PlanBenefits } from './PlanBenefits'

const QUOTATION_FORM_PRODUCT_ID = 60001

export function PlanDetails() {
    const { symbol, formatCurrency } = useCountryContext()
    const { lifeInsuranceOffers } = useLifePolicyContext()
    const { customerId } = useParams()
    const [searchParams, setSearchParams] = useSearchParams()
    const productId = searchParams.get('productId')
    const selectedProduct = useMemo(
        () =>
            lifeInsuranceOffers.find(
                (product) => product.productId.toString() === productId
            ),
        [lifeInsuranceOffers, productId]
    )
    const [tabValue, setTabValue] = useState(0)
    function a11yProps(index: number) {
        return {
            id: `simple-tab-${index}`,
            'aria-controls': `simple-tabpanel-${index}`,
        }
    }

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue)
    }
    const OnCloseClick = useCallback(() => {
        const np = new URLSearchParams(searchParams)
        np.delete('productId')
        setSearchParams(np, {
            replace: true,
        })
    }, [searchParams, setSearchParams])

    const DetailsHeader = () => (
        <DetailsHeaderStyled>
            <Typography variant="h6">Plan Details</Typography>
            <IconButton onClick={OnCloseClick} aria-label="Close Button">
                <Close />
            </IconButton>
        </DetailsHeaderStyled>
    )

    if (!selectedProduct) return

    const handleRedirect = async (contentHeading: 'brochure' | 'Video') => {
        const content = selectedProduct?.productContent?.filter(
            (linkType) => linkType.contentHeading === contentHeading
        )
        if (content[0]?.contentURL) {
            if (contentHeading === 'brochure') {
                if (window.flutter_inappwebview) {
                    downloadFileUsingURL(content[0]?.contentURL)
                } else {
                    const blob = await fetch(content[0]?.contentURL).then((r) =>
                        r.blob()
                    )
                    handleDownloadFile(blob, 'policy-brochure')
                }
            } else if (contentHeading === 'Video')
                window.open(content[0]?.contentURL, '_blank') // '_blank' opens the link in a new tab
        }
    }
    return (
        <Stack gap={3} flex={1}>
            <DetailsHeader />

            <PlanDetailsStyled>
                <Container sx={{ px: 0 }}>
                    <Stack px={2} mb={1} className="policyDetail-container">
                        <Stack className="detail-header">
                            <Box className="header">
                                <Box
                                    component="img"
                                    srcSet={`/assets/company-logos/${selectedProduct?.companyID}.png, /assets/images/logo.svg`}
                                    height={50}
                                    width={100}
                                    sx={{
                                        objectFit: 'contain',
                                        objectPosition: 'center',
                                    }}
                                    bgcolor="common.white"
                                    borderRadius={3}
                                    alt={selectedProduct?.productName}
                                />
                                <Typography variant="h6">
                                    {selectedProduct?.productName}
                                </Typography>
                            </Box>
                            <Typography variant="body2">
                                In case of your death before age of 65 years,
                                your nominee will get an amount of ₹2CR, Tax
                                free.
                            </Typography>
                        </Stack>
                        <Stack p={2} gap={1.5}>
                            <Stack
                                direction="row"
                                gap={1}
                                className="chip-container"
                            >
                                {[
                                    'Trending',
                                    'Waiver of Premium on Disability',
                                ].map((tag, index) => (
                                    <Fragment key={tag}>
                                        {index !== 0 && (
                                            <Divider
                                                orientation="vertical"
                                                color="secondary"
                                            />
                                        )}
                                        <Typography
                                            variant="body2"
                                            fontSize={11}
                                            color="common.lightgrey"
                                        >
                                            {tag}
                                        </Typography>
                                    </Fragment>
                                ))}
                            </Stack>
                            <CustomGrid>
                                <Stack gap={0.5}>
                                    <Typography
                                        variant="body2"
                                        fontSize={11}
                                        color="common.lightgrey"
                                    >
                                        Coverage
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        fontWeight={700}
                                    >
                                        {formatCurrency(
                                            selectedProduct.sumAssured,
                                            {
                                                style: 'currency',
                                                currency: 'INR',
                                                notation: 'compact',
                                            },
                                            'IN'
                                        )}
                                    </Typography>
                                </Stack>
                                <Stack gap={0.5} className="coverage-upto">
                                    <Typography
                                        variant="body2"
                                        fontSize={11}
                                        color="common.lightgrey"
                                    >
                                        Coverage upto
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        fontWeight={700}
                                    >
                                        {selectedProduct.premiumPaymentTerm}{' '}
                                        Years
                                    </Typography>
                                </Stack>

                                <Stack gap={0.5}>
                                    <Typography
                                        variant="body2"
                                        fontSize={11}
                                        color="common.lightgrey"
                                    >
                                        Claim Settled
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        fontWeight={700}
                                    >
                                        {selectedProduct.claimSettlment}%
                                    </Typography>
                                </Stack>
                                <Stack gap={0.5}>
                                    <Typography
                                        variant="body2"
                                        fontSize={11}
                                        color="common.lightgrey"
                                    >
                                        Premium Paying Term
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        fontWeight={700}
                                    >
                                        {selectedProduct.premiumPaymentTerm}{' '}
                                        Years
                                    </Typography>
                                </Stack>
                                <Stack gap={0.5}>
                                    <Typography
                                        variant="body2"
                                        fontSize={11}
                                        color="common.lightgrey"
                                    >
                                        Max Tenure Limit
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        fontWeight={700}
                                    >
                                        {selectedProduct.policyTerm} Years
                                    </Typography>
                                </Stack>
                            </CustomGrid>
                        </Stack>
                        <ButtonGroup
                            disableElevation
                            variant="contained"
                            fullWidth
                            size="large"
                        >
                            <Button
                                sx={{ py: 1.5 }}
                                onClick={() => handleRedirect('Video')}
                                aria-label="Video"
                            >
                                <PlayCircleFilledWhiteOutlined />
                            </Button>
                            <Button
                                sx={{ py: 1.5 }}
                                onClick={() => handleRedirect('brochure')}
                                aria-label="Download"
                            >
                                <FileDownloadOutlined />
                            </Button>
                            <Button sx={{ py: 1.5 }} aria-label="Share">
                                <Share />
                            </Button>
                        </ButtonGroup>
                    </Stack>

                    <Stack className="benefitsAndCoverages">
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                            <Tabs
                                textColor="secondary"
                                indicatorColor="secondary"
                                value={tabValue}
                                onChange={handleChange}
                                variant="fullWidth"
                                sx={{
                                    '.Mui-selected': {
                                        fontWeight: 700,
                                    },
                                }}
                            >
                                <Tab
                                    label="Benefits"
                                    sx={{
                                        textTransform: 'none',
                                        fontWeight: 400,
                                        color: 'unset',
                                    }}
                                    {...a11yProps(0)}
                                />
                                <Tab
                                    label="Coverages"
                                    sx={{
                                        textTransform: 'none',
                                        fontWeight: 400,
                                        color: 'unset',
                                    }}
                                    {...a11yProps(1)}
                                />
                            </Tabs>
                        </Box>
                        <CustomTabPanel value={tabValue} index={0}>
                            <Stack mx={2} gap={4}>
                                <Stack gap={2}>
                                    <Typography fontSize={18} fontWeight={800}>
                                        FREE BENEFITS
                                    </Typography>
                                    <PlanBenefits
                                        benefits={(
                                            selectedProduct.productContent ?? []
                                        )?.filter(
                                            (item) =>
                                                item.type === 'Benefits' &&
                                                item.contentHeading ===
                                                    'Free Benefits'
                                        )}
                                    />
                                </Stack>
                                <Stack gap={2}>
                                    <Typography fontSize={18} fontWeight={800}>
                                        PAID BENEFITS
                                    </Typography>
                                    <PlanBenefits
                                        benefits={(
                                            selectedProduct.productContent ?? []
                                        )?.filter(
                                            (item) =>
                                                item.type === 'Benefits' &&
                                                item.contentHeading ===
                                                    'Paid Benefits'
                                        )}
                                    />
                                </Stack>
                            </Stack>
                        </CustomTabPanel>
                        <CustomTabPanel value={tabValue} index={1}>
                            <Stack mx={2} gap={1}>
                                <PlanBenefits
                                    benefits={selectedProduct.productContent?.filter(
                                        (item) => item.type === 'Coverages'
                                    )}
                                />
                            </Stack>
                        </CustomTabPanel>
                    </Stack>
                </Container>
            </PlanDetailsStyled>
            <ButtonContainer>
                <Card
                    sx={{
                        display: { xs: 'none', md: 'flex' },
                        justifyContent: 'space-between',
                        borderRadius: 24,
                        width: '50%',
                    }}
                >
                    <IconButton>
                        <PlayCircleFilledWhiteOutlined />
                    </IconButton>
                    <Divider orientation="vertical" flexItem />
                    <IconButton>
                        <FileDownloadOutlined />
                    </IconButton>
                    <Divider orientation="vertical" flexItem />
                    <IconButton>
                        <Share />
                    </IconButton>
                </Card>
                <Button
                    sx={{ flex: { xs: 1, md: 'none' } }}
                    variant="contained"
                    color="info"
                    href={`/${customerId}/life-insurance/products/${productId}/quotation-form?${searchParams}`}
                >
                    CUSTOMISE PLAN ({symbol}
                    {Math.ceil((selectedProduct.modalPremium ?? 0) / 12)})
                </Button>
            </ButtonContainer>
        </Stack>
    )
}

function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props

    return (
        <Box
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box paddingTop={3}>{children}</Box>}
        </Box>
    )
}

const CustomGrid = styled(Box)(({ theme }) => ({
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(52px, auto))',
    gap: theme.spacing(2),
    '.coverage-upto': {
        gridColumnEnd: 'span 2',
    },
}))

const PlanDetailsStyled = styled(Stack)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    '.policyDetail-container': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(2),
        '.detail-header': {
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(2),

            '.header': {
                display: 'flex',
                alignItems: 'center',
                gap: theme.spacing(2),
            },
        },
        '.options': {
            display: 'flex',
            justifyContent: 'space-between',
            padding: theme.spacing(1),
            borderRadius: 24,
            [theme.breakpoints.up('md')]: {
                display: 'none',
            },
        },
    },
}))

const DetailsHeaderStyled = styled(Stack)(({ theme }) => ({
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing(2),
    backgroundColor: theme.palette.common.black,
    height: 55,
    position: 'sticky',
    top: 0,
    zIndex: 10000,
}))
