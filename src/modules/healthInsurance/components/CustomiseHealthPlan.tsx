import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import {
    Box,
    Button,
    Card,
    Checkbox,
    Container,
    Divider,
    FormControlLabel,
    IconButton,
    OutlinedInput,
    Radio,
    RadioGroup,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { Header, InputWrapper } from 'src/components'
import { useViewPort } from 'src/hooks'
import { ApiSetObjectState, useHealthContext } from 'src/providers/health'
import { HealthInsuranceSteps } from 'src/utilities'
import { ProductRiderMap } from '../health.constants'
import { useHealthApiRequest } from '../hooks'

export const CustomiseHealthPlan = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { customerId } = useParams()
    const { isDesktop } = useViewPort()
    const { setActiveStep, apiHeaderData } = useHealthContext()

    const [sumAssured, setSumAssured] = useState<number>(10000000)

    const handleSumAssuredInput = (event: { target: { value: string } }) => {
        const inputValue = event.target.value
        const numericValue = inputValue.replace(/[^\d]/g, '')
        const parsedValue = numericValue === '' ? 0 : parseInt(numericValue, 10)
        setSumAssured(parsedValue)
    }

    const selectedCoverType =
        (apiHeaderData as ApiSetObjectState).PolicyDetails.find(
            (item) => item.key === '@COVERAGETYPE'
        )?.value || ''

    console.log(selectedCoverType)

    const location = useLocation()
    const searchParams = new URLSearchParams(location.search)
    const productID = searchParams.get('productID')

    const { healthProductSuggestion } = useHealthApiRequest()
    const healthOfferPlan = healthProductSuggestion.find(
        (item) => item.ProductID.toString() === productID
    )

    useEffect(() => setActiveStep(HealthInsuranceSteps.customisePlan))

    const Content1 = (
        <>
            <Typography>1Y Term</Typography>
            <Typography sx={{ fontWeight: '700', marginTop: '8px' }}>
                ₹12,492
            </Typography>
            <Typography sx={{ fontSize: '11px' }}>yearly</Typography>
        </>
    )

    const Content2 = (
        <>
            <Typography>2Y Term</Typography>
            <Typography sx={{ marginTop: '8px', fontWeight: '700' }}>
                ₹21,301
            </Typography>
            <Typography sx={{ fontSize: '11px' }}>yearly</Typography>
            <Typography sx={{ fontSize: '11px' }}>₹2,300 OFF</Typography>
        </>
    )

    const Content3 = (
        <>
            <Typography>3Y Term</Typography>
            <Typography sx={{ fontWeight: '700', marginTop: '8px' }}>
                ₹32,103
            </Typography>
            <Typography sx={{ fontSize: '11px' }}>yearly</Typography>
            <Typography sx={{ fontSize: '11px' }}>₹3,500 OFF</Typography>
        </>
    )

    const DividerElement = () => (
        <Divider
            sx={{
                background: theme.palette.divider,
                marginTop: '15px',
                marginBottom: '15px',
            }}
        />
    )

    return (
        <HealthCashlessHospitalStyle>
            <Header
                options={{
                    icon: {
                        secondary: <InfoOutlinedIcon />,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                    text: {
                        title: 'Customise Plan',
                        subtitle: 'Rohan Sharma - 32M - Mumbai',
                    },
                }}
            />
            <Container
                sx={{
                    marginBottom: isDesktop ? '0' : '80px',
                }}
            >
                <Box>
                    <Stack className="page-title-block">
                        <Box
                            className="img-filler"
                            component="img"
                            src="https://picsum.photos/100/50"
                        />

                        <Typography
                            variant="body1"
                            fontSize={16}
                            lineHeight={1.5}
                            fontWeight={700}
                            flex={1}
                        >
                            Family Health Protector
                        </Typography>
                    </Stack>

                    <Card className="customise-plan-card">
                        <Typography className="customise-plan-card-title">
                            Plan Details
                        </Typography>

                        <InputWrapper label="Sum Assured">
                            <OutlinedInput
                                type="text"
                                sx={{
                                    background: '#1B4753',
                                }}
                                onChange={handleSumAssuredInput}
                                value={`₹ ${sumAssured.toLocaleString(
                                    'en-IN'
                                )}`}
                            />
                        </InputWrapper>

                        <Typography
                            sx={{
                                marginTop: '16px',
                                fontWeight: '700',
                            }}
                        >
                            Plan Term
                        </Typography>

                        <RadioGroup
                            sx={{
                                display: 'flex',
                                flexDirection: 'row',
                                flexWrap: 'nowrap',
                                textAlign: 'center',
                                padding: '12px',
                                marginTop: '8px',
                                borderRadius: '8px',
                                backgroundColor: '#1B4753',
                            }}
                            name="plan-term"
                        >
                            <FormControlLabel
                                value="1st"
                                control={<Radio color="secondary" />}
                                label={Content1}
                                sx={{ flex: 1 }}
                                labelPlacement="bottom"
                            />
                            <Divider
                                flexItem
                                sx={{
                                    background: theme.palette.divider,
                                    borderWidth: '1px',
                                }}
                            />
                            <FormControlLabel
                                value="2nd"
                                control={<Radio color="secondary" />}
                                label={Content2}
                                sx={{ flex: 1 }}
                                labelPlacement="bottom"
                            />
                            <Divider
                                flexItem
                                sx={{
                                    background: theme.palette.divider,
                                    borderWidth: '1px',
                                }}
                            />
                            <FormControlLabel
                                value="3rd"
                                control={<Radio color="secondary" />}
                                label={Content3}
                                sx={{ flex: 1 }}
                                labelPlacement="bottom"
                            />
                        </RadioGroup>
                    </Card>

                    <Card className="customise-plan-card">
                        <Typography className="customise-plan-card-title">
                            Riders
                        </Typography>

                        {ProductRiderMap.map((rider) =>
                            rider.CoverageType === selectedCoverType ? (
                                <Box key={rider.ProductName}>
                                    <Stack className="card-checkbox-grid">
                                        <FormControlLabel
                                            control={
                                                <Checkbox color="secondary" />
                                            }
                                            sx={{
                                                '& .MuiButtonBase-root': {
                                                    color: 'common.white',
                                                },
                                            }}
                                            label=""
                                        />
                                        <Typography className="side-text">
                                            TO BE CALCULATED
                                        </Typography>
                                    </Stack>

                                    <Typography fontWeight={700}>
                                        {rider.ProductName}
                                    </Typography>
                                    <Typography
                                        fontSize={14}
                                        sx={{ marginTop: '5px' }}
                                    >
                                        Test
                                    </Typography>
                                </Box>
                            ) : null
                        )}

                        {/* <Box>
                            <Stack className="card-checkbox-grid">
                                <FormControlLabel
                                    control={<Checkbox color="secondary" />}
                                    sx={{
                                        '& .MuiButtonBase-root': {
                                            color: 'common.white',
                                        },
                                    }}
                                    label=""
                                />
                                <Typography className="side-text">
                                    TO BE CALCULATED
                                </Typography>
                            </Stack>

                            <Typography fontWeight={700}>
                                Enhanced Cover
                            </Typography>
                            <Typography fontSize={14} sx={{ marginTop: '5px' }}>
                                Get guaranteed cumulative bonus, unlimited
                                reinstatement of sum insured and consumable
                                cover.
                            </Typography>
                        </Box>

                        <DividerElement />

                        <Box>
                            <Stack className="card-checkbox-grid">
                                <FormControlLabel
                                    control={<Checkbox color="secondary" />}
                                    sx={{
                                        '& .MuiButtonBase-root': {
                                            color: 'common.white',
                                        },
                                    }}
                                    label=""
                                />
                                <Typography className="side-text">
                                    +₹995 / Y
                                </Typography>
                            </Stack>

                            <Typography fontWeight={700}>
                                Double Cover
                            </Typography>
                            <Typography fontSize={14} sx={{ marginTop: '5px' }}>
                                Get an additional 100% of base sum-insured on
                                same claim, in single hospitalisation after
                                exhaustion of base sum insured
                            </Typography>
                        </Box>

                        <DividerElement />

                        <Box>
                            <Stack className="card-checkbox-grid">
                                <FormControlLabel
                                    control={<Checkbox color="secondary" />}
                                    sx={{
                                        '& .MuiButtonBase-root': {
                                            color: 'common.white',
                                        },
                                    }}
                                    label=""
                                />

                                <Typography className="side-text">
                                    +₹995 / Y
                                </Typography>
                            </Stack>

                            <Typography fontWeight={700}>
                                Family Care Cover
                            </Typography>
                            <Typography fontSize={14} sx={{ marginTop: '5px' }}>
                                Get home care treatment, companion cover and
                                child care cover
                            </Typography>

                            <Typography
                                fontWeight={700}
                                sx={{ marginTop: '14px', marginBottom: '8px' }}
                            >
                                Policy Term
                            </Typography>
                            <Select
                                color="info"
                                value="test1"
                                sx={{
                                    width: '100%',
                                    color: 'common.white',
                                    background: '#1B4753',
                                    borderRadius: '8px',
                                }}
                            >
                                <MenuItem value="test1" selected>
                                    1 Year
                                </MenuItem>
                                <MenuItem value="test2">2 Years</MenuItem>
                                <MenuItem value="test3">3 Years</MenuItem>
                            </Select>
                        </Box>

                        <DividerElement />

                        <Box>
                            <Stack className="card-checkbox-grid">
                                <FormControlLabel
                                    control={<Checkbox color="secondary" />}
                                    sx={{
                                        '& .MuiButtonBase-root': {
                                            color: 'common.white',
                                        },
                                    }}
                                    label=""
                                />

                                <Typography className="side-text">
                                    +₹995 / Y
                                </Typography>
                            </Stack>

                            <Typography fontWeight={700}>
                                Preventive Care
                            </Typography>
                            <Typography fontSize={14} sx={{ marginTop: '5px' }}>
                                Get health checkup and vaccination cover
                            </Typography>
                        </Box> */}
                    </Card>

                    <Card className="customise-plan-card">
                        <Typography className="customise-plan-card-title">
                            Add-ons
                        </Typography>

                        <Box className="button-grid">
                            {healthOfferPlan?.AddOns.map((addon) => (
                                <Button
                                    color="info"
                                    key={addon}
                                    variant="contained"
                                >
                                    {addon}
                                </Button>
                            ))}
                            <Button color="info" variant="contained">
                                Personal Accident
                            </Button>
                            <Button
                                variant="contained"
                                sx={{
                                    background:
                                        theme.palette.common.lightThemeBlue,
                                }}
                            >
                                Critical Illness
                            </Button>
                        </Box>

                        <DividerElement />

                        <Box>
                            <Stack className="card-checkbox-grid">
                                <FormControlLabel
                                    control={<Checkbox color="secondary" />}
                                    sx={{
                                        '& .MuiButtonBase-root': {
                                            color: 'common.white',
                                        },
                                    }}
                                    label=""
                                />
                                <Typography className="side-text">
                                    +995 / Y
                                </Typography>
                            </Stack>

                            <Box
                                component="img"
                                src="https://picsum.photos/100/50"
                                sx={{
                                    marginTop: '8px',
                                    borderRadius: 1,
                                }}
                            />

                            <Typography
                                fontWeight={700}
                                sx={{ marginTop: '20px' }}
                            >
                                Supra Super Topup (I)
                            </Typography>
                            <Typography fontSize={14} sx={{ marginTop: '5px' }}>
                                Get an additional 100% of base sum-insured on
                                same claim, in single hospitalisation after
                                exhaustion of base sum insured
                            </Typography>
                        </Box>

                        <DividerElement />

                        <Box>
                            <Stack className="card-checkbox-grid">
                                <FormControlLabel
                                    control={<Checkbox color="secondary" />}
                                    sx={{
                                        '& .MuiButtonBase-root': {
                                            color: 'common.white',
                                        },
                                    }}
                                    label=""
                                />
                                <Typography className="side-text">
                                    +995 / Y
                                </Typography>
                            </Stack>

                            <Typography fontWeight={700}>
                                Health Recharge
                            </Typography>
                            <Typography fontSize={14} sx={{ marginTop: '5px' }}>
                                Get an additional 100% of base sum-insured on
                                same claim, in single hospitalisation after
                                exhaustion of base sum insured
                            </Typography>
                        </Box>

                        <DividerElement />

                        <Box>
                            <Stack className="card-checkbox-grid">
                                <FormControlLabel
                                    control={<Checkbox color="secondary" />}
                                    sx={{
                                        '& .MuiButtonBase-root': {
                                            color: 'common.white',
                                        },
                                    }}
                                    label=""
                                />
                                <Typography className="side-text">
                                    +995 / Y
                                </Typography>
                            </Stack>

                            <Typography fontWeight={700}>
                                Super Mediclaim - Cancer Indemnity
                            </Typography>
                            <Typography fontSize={14} sx={{ marginTop: '5px' }}>
                                Get health checkup and vaccination cover
                            </Typography>
                        </Box>
                    </Card>
                </Box>

                <Stack className="footer-container">
                    <IconButton
                        onClick={() =>
                            navigate(
                                `/${customerId}/health-insurance/premium-breakup`
                            )
                        }
                        sx={{
                            padding: 0,
                        }}
                    >
                        <InfoOutlinedIcon />
                    </IconButton>
                    <Box sx={{ flex: 1 }}>
                        <Stack
                            sx={{
                                display: 'flex',
                                gap: 1,
                                flexDirection: 'row',
                                alignItems: 'flex-end',
                            }}
                        >
                            <Typography fontSize="14px">₹13,403 / M</Typography>
                            <Typography fontSize="10px">(inc.taxes)</Typography>
                        </Stack>
                        <Typography fontSize="11px">Payable Premium</Typography>
                    </Box>
                    <Button
                        variant="contained"
                        color="info"
                        onClick={() => navigate('/')}
                    >
                        Gen. Quote
                    </Button>
                </Stack>
            </Container>
        </HealthCashlessHospitalStyle>
    )
}

const HealthCashlessHospitalStyle = styled(Stack)(({ theme }) => ({
    '.customise-plan-card': {
        borderRadius: '18px',
        padding: '15px',
        marginTop: '16px',
        display: 'flex',
        flexDirection: 'column',
    },
    '.customise-plan-card-title': {
        fontSize: '24px',
        fontWeight: '700',
        lineHeight: '34px',
    },
    '.side-text': {
        fontSize: '11px',
        fontWeight: '700',
        padding: theme.spacing(0.5),
        background: theme.palette.common.greenWarm,
        borderRadius: theme.spacing(0.5),
    },
    '.footer-container': {
        gap: '8px',
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: theme.palette.common.black,
        padding: '16px',
        justifyContent: 'center',
        marginTop: 0,
        alignItems: 'center',
        flexDirection: 'row',
        [theme.breakpoints.up('md')]: {
            position: 'relative',
            backgroundColor: '',
            justifyContent: 'flex-end',
        },
    },
    '.page-title-block': {
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
        gap: '16px',
        marginTop: theme.spacing(2),
        '& .img-filler': {
            width: 100,
            height: 50,
            background: theme.palette.common.black,
            borderRadius: '8px',
        },
    },
    '.card-checkbox-grid': {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    '.button-grid': {
        display: 'flex',
        justifyContent: 'flex-start',
        marginTop: '16px',
        width: '100%',
        gap: '16px',
        overflowX: 'auto',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': {
            display: 'none',
        },
        '&-ms-overflow-style:': {
            display: 'none',
        },
        '& button': {
            flex: 'none',
            padding: '10px 20px',
            fontSize: '14px',
            '&:hover': {
                background: theme.palette.background.default,
            },
        },
    },
}))
