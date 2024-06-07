import { InfoOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Container,
    IconButton,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { FormProvider } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { useHealthContext } from 'src/providers'
import { Addons, CustomInputs, PlanDetailsHeader, Riders } from '.'
import { useCustomiseHealth } from '../../hooks'
import { HealthHeader } from '../Common'

export const CustomiseHealthPlan = () => {
    const navigate = useNavigate()
    const { customerId } = useParams()
    const { isDesktop } = useViewPort()
    const { selectedProductData } = useHealthContext()

    const { filteredInputFields, customInputsForm, isInputsApiLoading } =
        useCustomiseHealth()

    // TODO: Integrate the custom inputs suggestions api
    // TODO: dont miss dependency -> it is used for show hide inputs / options in data

    return (
        <HealthCashlessHospitalStyle>
            <HealthHeader customTitle="Customise Plan" />
            <Container
                sx={{
                    marginBottom: isDesktop ? 0 : 10,
                }}
            >
                <FormProvider {...customInputsForm}>
                    <Box>
                        <Stack className="page-title-block">
                            <Box
                                className="img-filler"
                                component="img"
                                src="https://picsum.photos/100/50"
                            />

                            <Typography variant="h6" flex={1}>
                                {`${selectedProductData?.productName} - ${selectedProductData?.suggestionName}`}
                            </Typography>
                        </Stack>

                        <PlanDetailsHeader />

                        {(filteredInputFields?.length ?? 0) > 0 ? (
                            <CustomInputs
                                filteredInputFields={filteredInputFields}
                            />
                        ) : null}

                        {/* // TODO: handle the riders selection */}
                        {(selectedProductData?.riders.length ?? 0) > 0 ? (
                            <Riders
                                ridersList={selectedProductData?.riders ?? []}
                            />
                        ) : null}

                        <Addons />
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
                                {/* // TODO: Fix the premium values */}
                                <Typography variant="body2">
                                    ₹13,403 / M
                                </Typography>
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
                            onClick={() =>
                                customInputsForm.handleSubmit((values) =>
                                    console.log(values)
                                )()
                            }
                        >
                            Gen. Quote
                        </Button>
                    </Stack>
                </FormProvider>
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
    '.price-text': {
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
