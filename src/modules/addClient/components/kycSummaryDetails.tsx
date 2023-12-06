import {
    Box,
    Button,
    Card,
    Checkbox,
    FormControlLabel,
    Stack,
    Typography,
    alpha,
    styled,
    useTheme,
} from '@mui/material'
import { FormProvider } from 'react-hook-form'
import {
    ButtonContainer,
    DarkPaper,
    DateInput,
    DropDown,
    TextInput,
} from 'src/components'
import { EAddClientSteps, useAddClientContext } from 'src/providers'
import { stateMasters } from 'src/utilities/masters'
import { CustomAddressCountryMasters, maxDOB } from '../constant'
import { useKycSummaryDetails } from '../hooks/useKycSummaryDetails'

export const KycSummaryDetails = () => {
    const { clientData, activeStep, isSkippingKyc } = useAddClientContext()
    const { kycSummaryForm, onSummaryDetailsSubmit } = useKycSummaryDetails()

    const { setIsAddClientOpen } = useAddClientContext()

    function handleSaveAndExit() {
        // console.log(form.getValues())
        setIsAddClientOpen(false)
    }
    const theme = useTheme()

    return (
        <Stack>
            <KycSummaryDetailsStyled>
                <FormProvider {...kycSummaryForm}>
                    {activeStep !== EAddClientSteps.addDetail && clientData && (
                        <Stack className="success-header">
                            <Box
                                component="img"
                                src="/assets/images/success.png"
                            />
                            <Typography variant="h4">
                                Data fetched successfully!
                            </Typography>
                        </Stack>
                    )}
                    {activeStep !== EAddClientSteps.addDetail && (
                        <Card className="kyc-detail-card">
                            <TextInput
                                disabled={
                                    !isSkippingKyc || !!clientData?.aadharNumber
                                }
                                name="aadhaarNo"
                                fullWidth
                                label="Client's Aadhaar"
                                type="number"
                                maxLength={12}
                            />
                            <TextInput
                                disabled={
                                    !isSkippingKyc || !!clientData?.panNumber
                                }
                                name="panNo"
                                fullWidth
                                label="Client's pan"
                                maxLength={10}
                            />
                        </Card>
                    )}

                    <Card className="personal-info-card">
                        <Stack direction="row" gap={2} width="100%">
                            <DropDown
                                name="title"
                                label="Title"
                                disabled={
                                    activeStep === EAddClientSteps.addDetail
                                }
                                sx={{ height: 50, width: 90 }}
                                options={[
                                    {
                                        label: 'Mr',
                                        value: 'mr',
                                    },
                                    {
                                        label: 'Mrs',
                                        value: 'mrs',
                                    },
                                    {
                                        label: 'Miss',
                                        value: 'miss',
                                    },
                                ]}
                            />
                            <Stack flex={1}>
                                <TextInput
                                    name="fullName"
                                    fullWidth
                                    label="Full Name"
                                    disabled={
                                        activeStep === EAddClientSteps.addDetail
                                    }
                                />
                            </Stack>
                        </Stack>
                        <DateInput
                            name="dateOfBirth"
                            fullWidth
                            label="Date Of Birth"
                            disabled={activeStep === EAddClientSteps.addDetail}
                            disableHighlightToday
                            maxDate={maxDOB}
                        />
                        <DropDown
                            name="gender"
                            label="Gender"
                            disabled={activeStep === EAddClientSteps.addDetail}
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
                                    label: 'Transgender',
                                    value: 't',
                                },
                            ]}
                        />
                        <Typography variant="overline">Address</Typography>
                        <Typography variant="overline" fontSize={11}>
                            Permanent Address
                        </Typography>

                        <TextInput
                            fullWidth
                            name="addresses.0.line1"
                            label="Line 1"
                            disabled={activeStep === EAddClientSteps.addDetail}
                        />
                        <TextInput
                            fullWidth
                            name="addresses.0.line2"
                            label="Line 2"
                            disabled={activeStep === EAddClientSteps.addDetail}
                        />
                        <DropDown
                            variant="dark"
                            options={CustomAddressCountryMasters}
                            fullWidth
                            name="addresses.0.countryName"
                            label="Country"
                            disabled={activeStep === EAddClientSteps.addDetail}
                        />
                        <DropDown
                            variant="dark"
                            options={stateMasters}
                            fullWidth
                            name="addresses.0.state"
                            label="State"
                            disabled={activeStep === EAddClientSteps.addDetail}
                        />
                        <TextInput
                            fullWidth
                            name="addresses.0.city"
                            label="City"
                            disabled={activeStep === EAddClientSteps.addDetail}
                        />
                        <TextInput
                            type="number"
                            fullWidth
                            name="addresses.0.pinCode"
                            label="Pin Code"
                            disabled={activeStep === EAddClientSteps.addDetail}
                        />

                        {activeStep !== EAddClientSteps.addDetail && (
                            <Box component={DarkPaper} padding={2}>
                                <FormControlLabel
                                    {...kycSummaryForm.register(
                                        'permanentCommonAddressSame',
                                        {
                                            onChange(event) {
                                                const value =
                                                    event.target.checked
                                                kycSummaryForm.setValue(
                                                    'permanentCommonAddressSame',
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
                                                        clientData
                                                            ?.customerAddresses[1]
                                                            .addressLine1 ?? ''
                                                    )
                                                    kycSummaryForm.setValue(
                                                        'addresses.1.line2',
                                                        clientData
                                                            ?.customerAddresses[1]
                                                            .addressLine2 ?? ''
                                                    )
                                                    kycSummaryForm.setValue(
                                                        'addresses.1.state',
                                                        clientData
                                                            ?.customerAddresses[1]
                                                            .stateName ?? ''
                                                    )
                                                    kycSummaryForm.setValue(
                                                        'addresses.1.city',
                                                        clientData
                                                            ?.customerAddresses[1]
                                                            .cityName ?? ''
                                                    )
                                                    kycSummaryForm.setValue(
                                                        'addresses.1.pinCode',
                                                        clientData
                                                            ?.customerAddresses[1]
                                                            .pinCode ?? ''
                                                    )
                                                    kycSummaryForm.setValue(
                                                        'addresses.1.countryName',
                                                        clientData
                                                            ?.customerAddresses[1]
                                                            .countryName ?? ''
                                                    )
                                                }
                                            },
                                        }
                                    )}
                                    control={
                                        <Checkbox
                                            checked={kycSummaryForm.watch(
                                                'permanentCommonAddressSame'
                                            )}
                                        />
                                    }
                                    label="Is this address same as current / communication address?"
                                />
                            </Box>
                        )}
                        {((activeStep === EAddClientSteps.addDetail &&
                            clientData?.permanentCommonAddressSame === false) ||
                            activeStep === EAddClientSteps.kyc) && (
                            <>
                                <Typography variant="overline" fontSize={11}>
                                    Communication Address
                                </Typography>

                                <TextInput
                                    fullWidth
                                    // name="addresses[1].line1"
                                    disabled={
                                        activeStep === EAddClientSteps.addDetail
                                    }
                                    label="Line 1"
                                    defaultValue={kycSummaryForm.watch(
                                        'addresses.1.line1'
                                    )}
                                    {...kycSummaryForm.register(
                                        'addresses.1.line1'
                                    )}
                                />
                                <TextInput
                                    fullWidth
                                    // name="addresses[1].line2"
                                    disabled={
                                        activeStep === EAddClientSteps.addDetail
                                    }
                                    label="Line 2"
                                    defaultValue={kycSummaryForm.watch(
                                        'addresses.1.line2'
                                    )}
                                    {...kycSummaryForm.register(
                                        'addresses.1.line2'
                                    )}
                                />
                                <DropDown
                                    variant="dark"
                                    options={stateMasters}
                                    // name="addresses[1].state"
                                    disabled={
                                        activeStep === EAddClientSteps.addDetail
                                    }
                                    label="State"
                                    defaultValue={kycSummaryForm.watch(
                                        'addresses.1.state'
                                    )}
                                    {...kycSummaryForm.register(
                                        'addresses.1.state'
                                    )}
                                />
                                <DropDown
                                    variant="dark"
                                    options={CustomAddressCountryMasters}
                                    // name="addresses[1].state"
                                    disabled={
                                        activeStep === EAddClientSteps.addDetail
                                    }
                                    label="State"
                                    defaultValue={kycSummaryForm.watch(
                                        'addresses.1.countryName'
                                    )}
                                    {...kycSummaryForm.register(
                                        'addresses.1.countryName'
                                    )}
                                />
                                <TextInput
                                    fullWidth
                                    // name="addresses[1].city"
                                    disabled={
                                        activeStep === EAddClientSteps.addDetail
                                    }
                                    label="City"
                                    defaultValue={kycSummaryForm.watch(
                                        'addresses.1.city'
                                    )}
                                    {...kycSummaryForm.register(
                                        'addresses.1.city'
                                    )}
                                />
                                <TextInput
                                    fullWidth
                                    type="number"
                                    // name="addresses[1].pinCode"
                                    disabled={
                                        activeStep === EAddClientSteps.addDetail
                                    }
                                    label="Pin Code"
                                    defaultValue={kycSummaryForm.watch(
                                        'addresses.1.pinCode'
                                    )}
                                    {...kycSummaryForm.register(
                                        'addresses.1.pinCode'
                                    )}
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
                                        {clientData?.cKycNumber ?? '1232112341'}
                                    </Typography>
                                </Stack>
                            </Stack>
                        )}
                    </Card>
                    {/* {activeStep !== EAddClientSteps.addDetail && clientData && (
                        <Card sx={{ padding: 1 }}>
                            {clientData?.docs.map((card, cardIndex) => (
                                <Card
                                    key={card.type}
                                    id={card.type}
                                    className="card"
                                >
                                    <Box
                                        display="flex"
                                        justifyContent="space-between"
                                        padding={2}
                                    >
                                        <Typography
                                            textTransform="uppercase"
                                            variant="h6"
                                        >
                                            {card.type}
                                        </Typography>
                                        <IconButton
                                            onClick={() =>
                                                openFilePreview({
                                                    files:
                                                        card?.artifacts ?? [],
                                                })
                                            }
                                        >
                                            <OpenInFullOutlined />
                                        </IconButton>
                                    </Box>
                                </Card>
                            ))}
                        </Card>
                    )} */}
                </FormProvider>
            </KycSummaryDetailsStyled>
            {activeStep === EAddClientSteps.kyc && (
                <ButtonContainer>
                    <Button
                        onClick={() => handleSaveAndExit()}
                        sx={{ flex: { xs: 1, md: 'none' } }}
                        variant="outlined"
                        color="secondary"
                    >
                        Save and Exit
                    </Button>
                    <Button
                        onClick={onSummaryDetailsSubmit}
                        // onClick={() => handleSummarySubmit()}
                        sx={{ flex: { xs: 1, md: 'none' } }}
                        variant="contained"
                    >
                        Next Step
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
        justifyContent: 'center',
        gap: theme.spacing(2),
        h4: {
            width: 'min-content',
        },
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
