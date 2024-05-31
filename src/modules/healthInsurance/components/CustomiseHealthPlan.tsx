import { InfoOutlined } from '@mui/icons-material'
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
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { InputWrapper } from 'src/components'
import { useViewPort } from 'src/hooks'
import { IHealthApiSetObjectState, useHealthContext } from 'src/providers'
import { ProductRiderMap } from '../health.constants'
import { HealthHeader } from './Common'

export const CustomiseHealthPlan = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { customerId } = useParams()
    const { isDesktop } = useViewPort()
    const { apiHealthData } = useHealthContext()

    const [sumAssured, setSumAssured] = useState<number>(10000000)

    const handleSumAssuredInput = (event: { target: { value: string } }) => {
        const inputValue = event.target.value
        const numericValue = inputValue.replace(/[^\d]/g, '')
        const parsedValue = numericValue === '' ? 0 : parseInt(numericValue, 10)
        setSumAssured(parsedValue)
    }

    const selectedCoverType =
        (apiHealthData as IHealthApiSetObjectState).PolicyDetails.find(
            (item) => item.key === '@COVERAGETYPE'
        )?.value || ''

    // TODO: To update the Customise health plan options
    // const location = useLocation()
    // const searchParams = new URLSearchParams(location.search)
    // const productID = searchParams.get('productID')

    // const { healthProductSuggestion } = useHealthApiRequest()
    // const healthOfferPlan = healthProductSuggestion.find(
    //     (item) => item.ProductID.toString() === productID
    // )
    // TODO: Update the params condition

    // TODO: Update the dropdown options to allow proper option selection & loop elements
    const Content1 = (
        <>
            <Typography variant="body1">1Y Term</Typography>
            <Typography variant="h6" mt={1}>
                ₹12,492
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '11px' }}>
                yearly
            </Typography>
        </>
    )

    const Content2 = (
        <>
            <Typography variant="body1">2Y Term</Typography>
            <Typography variant="h6" mt={1}>
                ₹21,301
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '11px' }}>
                yearly
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '11px' }}>
                ₹2,300 OFF
            </Typography>
        </>
    )

    const Content3 = (
        <>
            <Typography variant="body1">3Y Term</Typography>
            <Typography variant="h6" mt={1}>
                ₹32,103
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '11px' }}>
                yearly
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '11px' }}>
                ₹3,500 OFF
            </Typography>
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
            <HealthHeader customTitle="Customise Plan" />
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

                        <Typography variant="h6" flex={1}>
                            Family Health Protector
                        </Typography>
                    </Stack>

                    <Card className="customise-plan-card">
                        <Typography
                            variant="h4"
                            className="customise-plan-card-title"
                        >
                            Plan Details
                        </Typography>

                        <InputWrapper label="Sum Assured">
                            <OutlinedInput
                                type="text"
                                sx={{
                                    backgroundColor: 'primary.dark',
                                }}
                                onChange={handleSumAssuredInput}
                                value={`₹ ${sumAssured.toLocaleString(
                                    'en-IN'
                                )}`}
                            />
                        </InputWrapper>

                        <Typography variant="h6">Plan Term</Typography>

                        <RadioGroup
                            className="plan-term-container"
                            name="plan-term"
                        >
                            {/* // TODO: Update the radio buttons */}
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
                        <Typography
                            variant="h4"
                            className="customise-plan-card-title"
                        >
                            Riders
                        </Typography>

                        {
                            // TODO: Remove the ProductRiderMap
                            ProductRiderMap.map((rider) =>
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
                                            variant="body2"
                                            sx={{ marginTop: '5px' }}
                                        >
                                            Test
                                        </Typography>
                                    </Box>
                                ) : null
                            )
                        }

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
                            <Typography variant="body2" sx={{ marginTop: '5px' }}>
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
                            <Typography variant="body2" sx={{ marginTop: '5px' }}>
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
                            <Typography variant="body2" sx={{ marginTop: '5px' }}>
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
                            <Typography variant="body2" sx={{ marginTop: '5px' }}>
                                Get health checkup and vaccination cover
                            </Typography>
                        </Box> */}
                    </Card>

                    <Card className="customise-plan-card">
                        <Typography
                            variant="h4"
                            className="customise-plan-card-title"
                        >
                            Add-ons
                        </Typography>

                        <Stack className="button-grid">
                            {/* {healthOfferPlan?.AddOns.map((addon) => (
                                <Button
                                    color="info"
                                    key={addon}
                                    variant="contained"
                                >
                                    {addon}
                                </Button>
                            ))} */}
                            {/* <Chip
                                label="Personal Accident"
                                sx={{ fontSize: '16px', height: '40px' }}
                                color="info"
                            />
                            <Chip
                                label="Critical Illness"
                                sx={{ fontSize: '16px', height: '40px' }}
                                color="primary"
                            /> */}
                            <Button color="info" variant="contained">
                                Personal Accident
                            </Button>
                            <Button
                                variant="contained"
                                sx={{
                                    backgroundColor: 'common.lightThemeBlue',
                                }}
                            >
                                Critical Illness
                            </Button>
                        </Stack>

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

                            {/* // TODO: Use proper img for health Product */}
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
                            <Typography
                                variant="body2"
                                sx={{ marginTop: '5px' }}
                            >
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

                            <Typography variant="h6">
                                Health Recharge
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{ marginTop: '5px' }}
                            >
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

                            <Typography variant="body1" fontWeight={700}>
                                Super Mediclaim - Cancer Indemnity
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{ marginTop: '5px' }}
                            >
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
                        <InfoOutlined />
                    </IconButton>
                    <Box sx={{ flex: 1 }}>
                        <Stack className="footer-text">
                            <Typography variant="body2">₹13,403 / M</Typography>
                            <Typography variant="body2" fontSize="11px">
                                (inc.taxes)
                            </Typography>
                        </Stack>
                        <Typography variant="body2" fontSize="11px">
                            Payable Premium
                        </Typography>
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
        borderRadius: theme.spacing(2.25),
        padding: theme.spacing(2),
        marginTop: theme.spacing(2),
        display: 'flex',
        flexDirection: 'column',
    },
    '.customise-plan-card-title': {
        fontSize: theme.spacing(3),
        fontWeight: '700',
        lineHeight: '34px',
    },
    '.plan-term-container': {
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'nowrap',
        textAlign: 'center',
        padding: theme.spacing(1.5),
        marginTop: theme.spacing(1),
        borderRadius: theme.spacing(1),
        backgroundColor: theme.palette.primary.dark,
    },
    '.side-text': {
        fontSize: '11px',
        fontWeight: '700',
        padding: theme.spacing(0.5),
        background: theme.palette.common.greenWarm,
        borderRadius: theme.spacing(0.5),
    },
    '.footer-container': {
        gap: theme.spacing(1),
        position: 'fixed',
        bottom: theme.spacing(0),
        left: theme.spacing(0),
        right: theme.spacing(0),
        backgroundColor: theme.palette.common.black,
        padding: theme.spacing(2),
        justifyContent: 'center',
        marginTop: theme.spacing(0),
        alignItems: 'center',
        flexDirection: 'row',
        [theme.breakpoints.up('md')]: {
            position: 'relative',
            backgroundColor: 'none',
            justifyContent: 'flex-end',
        },
        '& .footer-text': {
            gap: theme.spacing(1),
            flexDirection: 'row',
            alignItems: 'flex-end',
        },
    },
    '.page-title-block': {
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
        gap: theme.spacing(2),
        marginTop: theme.spacing(2),
        '& .img-filler': {
            width: 100,
            height: 50,
            background: theme.palette.common.black,
            borderRadius: theme.spacing(1),
        },
    },
    '.card-checkbox-grid': {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    '.button-grid': {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        marginTop: theme.spacing(2),
        width: '100%',
        gap: theme.spacing(1),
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
            padding: theme.spacing(1.25, 2.5),
            fontSize: theme.spacing(1.75),
            '&:hover': {
                background: theme.palette.background.default,
            },
        },
    },
}))
