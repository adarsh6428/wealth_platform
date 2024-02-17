import {
    Box,
    Button,
    Card,
    Checkbox,
    CircularProgress,
    FormControlLabel,
    Grid,
    Stack,
    Typography,
    alpha,
    styled,
    useTheme,
} from '@mui/material'
import { FormProvider } from 'react-hook-form'
import {
    AutoCompleteInput,
    ButtonContainer,
    DarkPaper,
    DateInput,
    DropDown,
    TextInput,
} from 'src/components'
import { EAddClientSteps, useAddClientContext } from 'src/providers'
import { countryMasters, stateMasters } from 'src/utilities/masters'
import { COUNTRY_INDIA, maxDOB } from '../constant'
import { useKycSummaryDetails } from '../hooks/useKycSummaryDetails'

export const KycSummaryDetails = () => {
    const { clientData, activeStep, isSkippingKyc, setIsAddClientOpen } =
        useAddClientContext()
    const { kycSummaryForm, onSummaryDetailsSubmit, isApiLoading } =
        useKycSummaryDetails()

    function handleSaveAndExit() {
        setIsAddClientOpen(false)
    }

    const onCountryChange = (value: string, index: number) => {
        const { resetField, setValue } = kycSummaryForm
        setValue(`addresses.${index}.countryName`, value)
        resetField(`addresses.${index}.state`)
    }
    const theme = useTheme()

    return (
        <Stack>
            <KycSummaryDetailsStyled>
                <Grid container spacing={2} display="flex">
                    <FormProvider {...kycSummaryForm}>
                        <Grid item md={6}>
                            {activeStep !== EAddClientSteps.personalDetails &&
                                !isSkippingKyc && (
                                    <Stack className="success-header" mb={2}>
                                        <Box
                                            component="img"
                                            src="/assets/images/success.png"
                                            height="54px"
                                        />
                                        <Typography variant="h4">
                                            Data fetched successfully!
                                        </Typography>
                                    </Stack>
                                )}
                            {activeStep !== EAddClientSteps.personalDetails && (
                                <Card className="kyc-detail-card">
                                    <TextInput
                                        disabled={
                                            !isSkippingKyc ||
                                            !!clientData?.aadharNumber
                                        }
                                        name="aadhaarNo"
                                        fullWidth
                                        label="Client's Aadhaar *"
                                        type="number"
                                        maxLength={12}
                                    />
                                    <TextInput
                                        disabled={
                                            !isSkippingKyc ||
                                            !!clientData?.panNumber
                                        }
                                        name="panNo"
                                        fullWidth
                                        label="Client's PAN *"
                                        maxLength={10}
                                        uppercaseOnly
                                    />
                                </Card>
                            )}

                            <Card className="personal-info-card">
                                <Grid container spacing={1}>
                                    <Grid item md={4} xs={4}>
                                        <DropDown
                                            name="title"
                                            label="Title *"
                                            fullWidth
                                            disabled={
                                                activeStep ===
                                                EAddClientSteps.personalDetails
                                            }
                                            variant="dark"
                                            options={[
                                                {
                                                    label: 'Mr',
                                                    value: 'Mr',
                                                },
                                                {
                                                    label: 'Mrs',
                                                    value: 'Mrs',
                                                },
                                                {
                                                    label: 'Miss',
                                                    value: 'Miss',
                                                },
                                            ]}
                                        />
                                    </Grid>
                                    <Grid item md={8} xs={8}>
                                        <TextInput
                                            name="fullName"
                                            fullWidth
                                            label="Full Name *"
                                            disabled={
                                                activeStep ===
                                                EAddClientSteps.personalDetails
                                            }
                                        />
                                    </Grid>
                                </Grid>
                                <DateInput
                                    name="dateOfBirth"
                                    fullWidth
                                    label="Date Of Birth *"
                                    disabled={
                                        activeStep ===
                                        EAddClientSteps.personalDetails
                                    }
                                    disableHighlightToday
                                    maxDate={maxDOB}
                                />
                                <DropDown
                                    name="gender"
                                    label="Gender"
                                    disabled={
                                        activeStep ===
                                        EAddClientSteps.personalDetails
                                    }
                                    variant="dark"
                                    options={[
                                        {
                                            label: 'Male',
                                            value: 'm',
                                        },
                                        {
                                            label: 'Female',
                                            value: 'f',
                                        },
                                        {
                                            label: 'Others',
                                            value: 'o',
                                        },
                                    ]}
                                />
                                <Typography variant="overline">
                                    Address
                                </Typography>
                                <Typography variant="overline" fontSize={11}>
                                    Permanent Address
                                </Typography>

                                <TextInput
                                    fullWidth
                                    name="addresses.0.line1"
                                    label="Line 1 *"
                                    disabled={
                                        activeStep ===
                                        EAddClientSteps.personalDetails
                                    }
                                />
                                <TextInput
                                    fullWidth
                                    name="addresses.0.line2"
                                    label="Line 2 *"
                                    disabled={
                                        activeStep ===
                                        EAddClientSteps.personalDetails
                                    }
                                />
                                <AutoCompleteInput
                                    variant="dark"
                                    options={countryMasters}
                                    fullWidth
                                    name="addresses.0.countryName"
                                    label="Country *"
                                    disabled={
                                        activeStep ===
                                        EAddClientSteps.personalDetails
                                    }
                                    onChange={(e, value) => {
                                        onCountryChange(
                                            (value ?? '')?.toString(),
                                            0
                                        )
                                    }}
                                />
                                {kycSummaryForm.watch(
                                    'addresses.0.countryName'
                                ) === COUNTRY_INDIA ? (
                                    <AutoCompleteInput
                                        variant="dark"
                                        options={stateMasters}
                                        fullWidth
                                        name="addresses.0.state"
                                        label="State *"
                                        disabled={
                                            activeStep ===
                                                EAddClientSteps.personalDetails ||
                                            !kycSummaryForm.watch(
                                                'addresses.0.countryName'
                                            )
                                        }
                                    />
                                ) : (
                                    <TextInput
                                        fullWidth
                                        name="addresses.0.state"
                                        label="State *"
                                        disabled={
                                            activeStep ===
                                                EAddClientSteps.personalDetails ||
                                            !kycSummaryForm.watch(
                                                'addresses.0.countryName'
                                            )
                                        }
                                        alphabetsOnly
                                    />
                                )}

                                <TextInput
                                    fullWidth
                                    name="addresses.0.city"
                                    label="City *"
                                    alphabetsOnly
                                    disabled={
                                        activeStep ===
                                        EAddClientSteps.personalDetails
                                    }
                                />
                                <TextInput
                                    type="number"
                                    fullWidth
                                    name="addresses.0.pinCode"
                                    label="Pin Code *"
                                    disabled={
                                        activeStep ===
                                        EAddClientSteps.personalDetails
                                    }
                                />

                                {activeStep !==
                                    EAddClientSteps.personalDetails && (
                                    <Box component={DarkPaper} padding={2}>
                                        <FormControlLabel
                                            {...kycSummaryForm.register(
                                                'isCommunicationAddSame',
                                                {
                                                    onChange(event) {
                                                        const value =
                                                            event.target.checked
                                                        kycSummaryForm.setValue(
                                                            'isCommunicationAddSame',
                                                            value
                                                        )
                                                        if (value) {
                                                            kycSummaryForm.setValue(
                                                                'addresses.1.line1',
                                                                kycSummaryForm.watch(
                                                                    'addresses.0.line1'
                                                                )
                                                            )
                                                            kycSummaryForm.setValue(
                                                                'addresses.1.line2',
                                                                kycSummaryForm.watch(
                                                                    'addresses.0.line2'
                                                                )
                                                            )
                                                            kycSummaryForm.setValue(
                                                                'addresses.1.state',
                                                                kycSummaryForm.watch(
                                                                    'addresses.0.state'
                                                                )
                                                            )
                                                            kycSummaryForm.setValue(
                                                                'addresses.1.city',
                                                                kycSummaryForm.watch(
                                                                    'addresses.0.city'
                                                                )
                                                            )
                                                            kycSummaryForm.setValue(
                                                                'addresses.1.pinCode',
                                                                kycSummaryForm.watch(
                                                                    'addresses.0.pinCode'
                                                                )
                                                            )
                                                            kycSummaryForm.setValue(
                                                                'addresses.1.countryName',
                                                                kycSummaryForm.watch(
                                                                    'addresses.0.countryName'
                                                                )
                                                            )
                                                        } else {
                                                            kycSummaryForm.setValue(
                                                                'addresses.1.line1',
                                                                ''
                                                            )
                                                            kycSummaryForm.setValue(
                                                                'addresses.1.line2',
                                                                ''
                                                            )
                                                            kycSummaryForm.setValue(
                                                                'addresses.1.state',
                                                                ''
                                                            )
                                                            kycSummaryForm.setValue(
                                                                'addresses.1.city',
                                                                ''
                                                            )
                                                            kycSummaryForm.setValue(
                                                                'addresses.1.pinCode',
                                                                ''
                                                            )
                                                            kycSummaryForm.setValue(
                                                                'addresses.1.countryName',
                                                                ''
                                                            )
                                                        }
                                                    },
                                                }
                                            )}
                                            control={
                                                <Checkbox
                                                    checked={
                                                        kycSummaryForm.watch(
                                                            'isCommunicationAddSame'
                                                        ) || false
                                                    }
                                                />
                                            }
                                            label="Is this address same as current / communication address?"
                                        />
                                    </Box>
                                )}
                                {((activeStep ===
                                    EAddClientSteps.personalDetails &&
                                    clientData?.isCommunicationAddSame ===
                                        false) ||
                                    activeStep === EAddClientSteps.kyc) && (
                                    <>
                                        <Typography
                                            variant="overline"
                                            fontSize={11}
                                        >
                                            Communication Address
                                        </Typography>

                                        <TextInput
                                            fullWidth
                                            name="addresses.1.line1"
                                            disabled={
                                                activeStep ===
                                                EAddClientSteps.personalDetails
                                            }
                                            label="Line 1 *"
                                        />
                                        <TextInput
                                            fullWidth
                                            name="addresses.1.line2"
                                            disabled={
                                                activeStep ===
                                                EAddClientSteps.personalDetails
                                            }
                                            label="Line 2 *"
                                        />
                                        <AutoCompleteInput
                                            variant="dark"
                                            options={countryMasters}
                                            fullWidth
                                            name="addresses.1.countryName"
                                            label="Country *"
                                            disabled={
                                                activeStep ===
                                                EAddClientSteps.personalDetails
                                            }
                                            onChange={(e, value) => {
                                                onCountryChange(
                                                    (value ?? '')?.toString(),
                                                    1
                                                )
                                            }}
                                        />
                                        {kycSummaryForm.watch(
                                            'addresses.1.countryName'
                                        ) === COUNTRY_INDIA ? (
                                            <AutoCompleteInput
                                                variant="dark"
                                                options={stateMasters}
                                                name="addresses.1.state"
                                                disabled={
                                                    activeStep ===
                                                        EAddClientSteps.personalDetails ||
                                                    !kycSummaryForm.watch(
                                                        'addresses.1.countryName'
                                                    )
                                                }
                                                label="State *"
                                            />
                                        ) : (
                                            <TextInput
                                                fullWidth
                                                name="addresses.1.state"
                                                disabled={
                                                    activeStep ===
                                                        EAddClientSteps.personalDetails ||
                                                    !kycSummaryForm.watch(
                                                        'addresses.1.countryName'
                                                    )
                                                }
                                                label="State *"
                                                alphabetsOnly
                                            />
                                        )}

                                        <TextInput
                                            fullWidth
                                            name="addresses.1.city"
                                            disabled={
                                                activeStep ===
                                                EAddClientSteps.personalDetails
                                            }
                                            label="City *"
                                            alphabetsOnly
                                        />
                                        <TextInput
                                            fullWidth
                                            type="number"
                                            name="addresses.1.pinCode"
                                            disabled={
                                                activeStep ===
                                                EAddClientSteps.personalDetails
                                            }
                                            label="Pin Code *"
                                        />
                                    </>
                                )}
                                {!isSkippingKyc && (
                                    <Stack>
                                        <Stack>
                                            <Typography
                                                color={alpha(
                                                    theme.palette.common.white,
                                                    0.6
                                                )}
                                                fontWeight={400}
                                                variant="h6"
                                            >
                                                KYC Type
                                            </Typography>
                                            <Typography variant="h6">
                                                {clientData?.kycType ?? 'C-KYC'}
                                            </Typography>
                                        </Stack>
                                        <Stack>
                                            <Typography
                                                color={alpha(
                                                    theme.palette.common.white,
                                                    0.6
                                                )}
                                                fontWeight={800}
                                                variant="h6"
                                            >
                                                C-KYC Number
                                            </Typography>
                                            <Typography variant="h6">
                                                {clientData?.cKycNumber ??
                                                    '1232112341'}
                                            </Typography>
                                        </Stack>
                                    </Stack>
                                )}
                            </Card>
                        </Grid>
                    </FormProvider>
                </Grid>
            </KycSummaryDetailsStyled>
            {activeStep === EAddClientSteps.kyc && (
                <ButtonContainer>
                    <Button
                        onClick={onSummaryDetailsSubmit}
                        // onClick={() => handleSummarySubmit()}
                        sx={{ flex: { xs: 1, md: 'none' } }}
                        variant="contained"
                    >
                        {isApiLoading ? (
                            <CircularProgress color="secondary" size={20} />
                        ) : (
                            'Next Step'
                        )}
                    </Button>
                </ButtonContainer>
            )}
        </Stack>
    )
}

const KycSummaryDetailsStyled = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(3),
    padding: theme.spacing(2),
    '.success-header': {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'start',
        gap: theme.spacing(2),
        // h4: {
        //     width: 'min-content',
        // },
    },
    '.kyc-detail-card': {
        padding: theme.spacing(2),
        paddingTop: theme.spacing(3),
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(2),

        '.edit-kyc-info': {
            position: 'absolute',
            right: 0,
            top: 0,
        },
    },
    '.personal-info-card': {
        padding: theme.spacing(2),
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(2),
    },
}))
