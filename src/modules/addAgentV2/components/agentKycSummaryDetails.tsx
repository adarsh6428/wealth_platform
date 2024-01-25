import {
    Box,
    Button,
    Card,
    Checkbox,
    Divider,
    FormControlLabel,
    Grid,
    Stack,
    Theme,
    Typography,
    alpha,
    styled,
    useMediaQuery,
    useTheme,
} from '@mui/material'
import { FormProvider } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import {
    AutoCompleteInput,
    ButtonContainer,
    DarkPaper,
    DateInput,
    DropDown,
    PhoneInput,
    RadioButtons,
    TextInput,
} from 'src/components'
import { EAddAgentSteps, useAddAgentContext } from 'src/providers/addAgent'
import { ESmokingStatus } from 'src/utilities'
import {
    TaxStatusMastersToUse,
    emailPhoneBelongsToMasters,
    occupationCodeMasters,
    stateMasters,
} from 'src/utilities/masters'
import { AddAgentDocuments } from '.'
import { CustomAddressCountryMasters, maxDOB } from '../constant'
import { SmokingStatusOption } from '../hooks'
import { useAgentKycSummaryDetails } from '../hooks/useAgentKycSummaryDetails'

export const AgentKycSummaryDetails = () => {
    const { AgentData, activeStep, isSkippingKyc, setIsAddAgentOpen } =
        useAddAgentContext()
    const [param] = useSearchParams()
    const customerId = param.get('id')
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )

    const { kycSummaryForm, onSummaryDetailsSubmit, handleSetUploadedDocs } =
        useAgentKycSummaryDetails()
    const handleSaveAndExit = () => setIsAddAgentOpen(false)

    const theme = useTheme()

    return (
        <Stack>
            <KycSummaryDetailsStyled>
                <Grid container spacing={2} display="flex" className="cls11">
                    <FormProvider {...kycSummaryForm}>
                        <Grid item md={8}>
                            {!isSkippingKyc && (
                                <Grid padding="16px 0px 0px 0px">
                                    <Grid item md={7}>
                                        <Typography
                                            className="dialog-label"
                                            variant="h3"
                                        >
                                            Let&apos;s do your KYC first..
                                        </Typography>
                                    </Grid>
                                    <Grid
                                        item
                                        md={7}
                                        className="success-header"
                                        display="flex"
                                        direction="row"
                                        my={3}
                                    >
                                        <Box
                                            component="img"
                                            src="/assets/images/success.png"
                                            height="44px"
                                        />
                                        <Typography variant="h4">
                                            Data fetched successfully!
                                        </Typography>
                                    </Grid>
                                </Grid>
                            )}
                            {/* {activeStep !== EAddAgentSteps.addDetail && ( */}
                            <Grid md={12} padding="16px 0px 0px 0px" mb={2}>
                                <Card className="kyc-detail-card">
                                    <Grid container spacing={1}>
                                        <Grid item md={12}>
                                            <Typography variant="h6">
                                                KYC Credentials
                                            </Typography>
                                        </Grid>
                                        <Grid item md={6}>
                                            <TextInput
                                                disabled={
                                                    !isSkippingKyc ||
                                                    !!AgentData?.panNumber
                                                }
                                                name="panNo"
                                                fullWidth
                                                label="PAN"
                                                maxLength={10}
                                                uppercaseOnly
                                            />
                                        </Grid>
                                        <Grid item md={6}>
                                            <TextInput
                                                disabled={
                                                    !isSkippingKyc ||
                                                    !!AgentData?.aadharNumber
                                                }
                                                name="aadhaarNo"
                                                fullWidth
                                                label="Aadhaar"
                                                type="number"
                                                maxLength={12}
                                            />
                                        </Grid>
                                    </Grid>
                                </Card>
                            </Grid>
                            {/* )} */}
                            <Grid
                                container
                                // gap={1}
                                spacing={1}
                                mt={3}
                            >
                                <Grid md={6} px={1}>
                                    <Typography variant="h4" mb={1}>
                                        Details
                                    </Typography>
                                    <Card className="personal-details-card">
                                        <Grid container spacing={1}>
                                            {isSkippingKyc && (
                                                <Grid item md={3} xs={3}>
                                                    <DropDown
                                                        name="title"
                                                        label="Title"
                                                        variant="dark"
                                                        fullWidth
                                                        // disabled={
                                                        //     activeStep ===
                                                        //     EAddAgentSteps.addDetail
                                                        // }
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
                                                </Grid>
                                            )}
                                            <Grid
                                                item
                                                md={!isSkippingKyc ? 12 : 9}
                                                xs={!isSkippingKyc ? 12 : 9}
                                            >
                                                <TextInput
                                                    name="fullName"
                                                    fullWidth
                                                    label="Full Name"
                                                    disabled={
                                                        !isSkippingKyc ||
                                                        !!AgentData?.fullName
                                                    }
                                                />
                                            </Grid>
                                            <Grid item md={12}>
                                                <DateInput
                                                    name="dateOfBirth"
                                                    fullWidth
                                                    label="Date Of Birth"
                                                    disabled={
                                                        !isSkippingKyc ||
                                                        !!AgentData?.dob
                                                    }
                                                    disableHighlightToday
                                                    maxDate={maxDOB}
                                                />
                                            </Grid>
                                            <Grid item md={12}>
                                                <DropDown
                                                    name="gender"
                                                    label="Gender"
                                                    disabled={
                                                        !isSkippingKyc ||
                                                        !!AgentData?.gender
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
                                                            label: 'Transgender',
                                                            value: 't',
                                                        },
                                                    ]}
                                                />
                                            </Grid>
                                            <Grid item md={12}>
                                                <Typography variant="overline">
                                                    Address
                                                </Typography>
                                            </Grid>
                                            <Grid item md={12}>
                                                <Typography variant="overline">
                                                    Permanent Address
                                                </Typography>
                                            </Grid>
                                            <Grid item md={12}>
                                                <TextInput
                                                    fullWidth
                                                    name="addresses.0.line1"
                                                    label="Line 1"
                                                    disabled={
                                                        !isSkippingKyc &&
                                                        !!AgentData
                                                            ?.userAddresses?.[0]
                                                            ?.addressLine1
                                                    }
                                                />
                                            </Grid>
                                            <Grid item md={12}>
                                                <TextInput
                                                    fullWidth
                                                    name="addresses.0.line2"
                                                    label="Line 2"
                                                    disabled={
                                                        !isSkippingKyc &&
                                                        !!AgentData
                                                            ?.userAddresses?.[0]
                                                            ?.addressLine2
                                                    }
                                                />
                                            </Grid>
                                            <Grid item md={12}>
                                                <DropDown
                                                    variant="dark"
                                                    options={
                                                        CustomAddressCountryMasters
                                                    }
                                                    fullWidth
                                                    name="addresses.0.countryName"
                                                    label="Country"
                                                    disabled={
                                                        !isSkippingKyc &&
                                                        !!AgentData
                                                            ?.userAddresses?.[0]
                                                            ?.countryName
                                                    }
                                                />
                                            </Grid>
                                            <Grid item md={12}>
                                                {' '}
                                                <DropDown
                                                    variant="dark"
                                                    options={stateMasters}
                                                    fullWidth
                                                    name="addresses.0.state"
                                                    label="State"
                                                    disabled={
                                                        !isSkippingKyc &&
                                                        !!AgentData
                                                            ?.userAddresses?.[0]
                                                            ?.stateName
                                                    }
                                                />
                                            </Grid>
                                            <Grid item md={12}>
                                                <TextInput
                                                    fullWidth
                                                    name="addresses.0.city"
                                                    label="City"
                                                    disabled={
                                                        !isSkippingKyc &&
                                                        !!AgentData
                                                            ?.userAddresses?.[0]
                                                            ?.cityName
                                                    }
                                                />
                                            </Grid>
                                            <Grid item md={12}>
                                                <TextInput
                                                    type="number"
                                                    fullWidth
                                                    name="addresses.0.pinCode"
                                                    label="Pin Code"
                                                    disabled={
                                                        !isSkippingKyc &&
                                                        !!AgentData
                                                            ?.userAddresses?.[0]
                                                            ?.pinCode
                                                    }
                                                />
                                            </Grid>
                                        </Grid>
                                        {/* {activeStep !==
                                            EAddAgentSteps.addDetail && ( */}
                                        <Box component={DarkPaper} padding={2}>
                                            <FormControlLabel
                                                {...kycSummaryForm.register(
                                                    'isCommunicationAddSame',
                                                    {
                                                        onChange(event) {
                                                            const value =
                                                                event.target
                                                                    .checked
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
                                        {/* )} */}
                                        {/* {((activeStep ===
                                            EAddAgentSteps.addDetail && */}
                                        {(AgentData?.permanentCommonAddressSame ===
                                            false ||
                                            activeStep ===
                                                EAddAgentSteps.kyc) && (
                                            <>
                                                <Typography variant="overline">
                                                    Communication Address
                                                </Typography>

                                                <TextInput
                                                    fullWidth
                                                    name="addresses.1.line1"
                                                    // disabled={
                                                    //     activeStep ===
                                                    //     EAddAgentSteps.addDetail
                                                    // }
                                                    label="Line 1"
                                                />
                                                <TextInput
                                                    fullWidth
                                                    name="addresses.1.line2"
                                                    // disabled={
                                                    //     activeStep ===
                                                    //     EAddAgentSteps.addDetail
                                                    // }
                                                    label="Line 2"
                                                />

                                                <DropDown
                                                    variant="dark"
                                                    options={
                                                        CustomAddressCountryMasters
                                                    }
                                                    name="addresses.1.countryName"
                                                    // disabled={
                                                    //     activeStep ===
                                                    //     EAddAgentSteps.addDetail
                                                    // }
                                                    label="Country"
                                                />
                                                <DropDown
                                                    variant="dark"
                                                    options={stateMasters}
                                                    name="addresses.1.state"
                                                    // disabled={
                                                    //     activeStep ===
                                                    //     EAddAgentSteps.addDetail
                                                    // }
                                                    label="State"
                                                />

                                                <TextInput
                                                    fullWidth
                                                    name="addresses.1.city"
                                                    // disabled={
                                                    //     activeStep ===
                                                    //     EAddAgentSteps.addDetail
                                                    // }
                                                    label="City"
                                                />
                                                <TextInput
                                                    fullWidth
                                                    type="number"
                                                    name="addresses.1.pinCode"
                                                    // disabled={
                                                    //     activeStep ===
                                                    //     EAddAgentSteps.addDetail
                                                    // }
                                                    label="Pin Code"
                                                />
                                            </>
                                        )}
                                        <Stack direction="column" gap={2}>
                                            <>
                                                <Divider />
                                                <Typography variant="h4">
                                                    Other Details
                                                </Typography>
                                                <RadioButtons
                                                    label="Smoking Status*"
                                                    name="smokingStatus"
                                                    row
                                                    options={
                                                        SmokingStatusOption
                                                    }
                                                    defaultValue={
                                                        ESmokingStatus.nonSmoker
                                                    }
                                                />
                                                <AutoCompleteInput
                                                    placeholder="Select Occupation"
                                                    options={
                                                        occupationCodeMasters
                                                    }
                                                    variant="dark"
                                                    label="Occupation"
                                                    name="occupation"
                                                />
                                                <AutoCompleteInput
                                                    placeholder="Select Tax Status"
                                                    options={
                                                        TaxStatusMastersToUse ??
                                                        []
                                                    }
                                                    variant="dark"
                                                    label="Tax Status"
                                                    name="taxStatus"
                                                />
                                            </>
                                            <>
                                                <Divider />
                                                <Typography variant="h4">
                                                    Licensing Details
                                                </Typography>
                                                <TextInput
                                                    name="euin"
                                                    placeholder="Enter EUIN"
                                                    label="EUIN"
                                                    maxLength={50}
                                                />
                                                <TextInput
                                                    name="arn"
                                                    placeholder="Enter ARN"
                                                    label="ARN"
                                                    maxLength={50}
                                                />
                                            </>
                                            <>
                                                <Divider />
                                                <Typography variant="h4">
                                                    Contact Details
                                                </Typography>
                                                <PhoneInput
                                                    label="Phone*"
                                                    name="mobileNo"
                                                    placeholder="Enter phone number"
                                                    type="number"
                                                    variant="dark"
                                                />
                                                <AutoCompleteInput
                                                    placeholder="Select Phone Holder"
                                                    variant="dark"
                                                    options={
                                                        emailPhoneBelongsToMasters
                                                    }
                                                    label="Phone No. belongs to"
                                                    name="phoneNoBelongsTo"
                                                />
                                                <TextInput
                                                    label="Email Address"
                                                    fullWidth
                                                    name="emailId"
                                                    placeholder="Enter email address"
                                                    maxLength={50}
                                                />
                                                <AutoCompleteInput
                                                    placeholder="Select Email's Holder"
                                                    variant="dark"
                                                    options={
                                                        emailPhoneBelongsToMasters
                                                    }
                                                    label="Email belongs to"
                                                    name="emailBelongsTo"
                                                />
                                            </>
                                        </Stack>
                                        {!isSkippingKyc && (
                                            <Stack>
                                                <Stack>
                                                    <Typography
                                                        color={alpha(
                                                            theme.palette.common
                                                                .white,
                                                            0.6
                                                        )}
                                                        fontWeight={400}
                                                        variant="h6"
                                                    >
                                                        KYC Type
                                                    </Typography>
                                                    <Typography variant="h6">
                                                        {AgentData?.kycType ??
                                                            'C-KYC'}
                                                    </Typography>
                                                </Stack>
                                                <Stack>
                                                    <Typography
                                                        color={alpha(
                                                            theme.palette.common
                                                                .white,
                                                            0.6
                                                        )}
                                                        fontWeight={800}
                                                        variant="h6"
                                                    >
                                                        C-KYC Number
                                                    </Typography>
                                                    <Typography variant="h6">
                                                        {AgentData?.cKycNumber ??
                                                            '1232112341'}
                                                    </Typography>
                                                </Stack>
                                            </Stack>
                                        )}
                                    </Card>
                                </Grid>
                                <Grid md={6} px={1}>
                                    <Typography variant="h4" mb={1}>
                                        Documents
                                    </Typography>
                                    <Card className="Documents-card">
                                        <AddAgentDocuments
                                            handleSetUploadedDocs={
                                                handleSetUploadedDocs
                                            }
                                        />
                                    </Card>
                                </Grid>
                            </Grid>
                        </Grid>
                    </FormProvider>
                </Grid>
            </KycSummaryDetailsStyled>
            {/* {activeStep === EAddAgentSteps.kyc && (
                <ButtonContainer>
                    <Button
                        onClick={onSummaryDetailsSubmit}
                        // onClick={() => handleSummarySubmit()}
                        sx={{ flex: { xs: 1, md: 'none' } }}
                        variant="contained"
                    >
                        Next Step
                    </Button>
                </ButtonContainer> 
            )} */}
            <ButtonContainer>
                <Button
                    fullWidth={!isDesktop}
                    color="secondary"
                    variant="outlined"
                    onClick={handleSaveAndExit}
                >
                    SAVE AND EXIT
                </Button>
                <Button
                    fullWidth={!isDesktop}
                    onClick={onSummaryDetailsSubmit}
                    variant="contained"
                >
                    NEXT STEP
                </Button>
            </ButtonContainer>
        </Stack>
    )
}

const KycSummaryDetailsStyled = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(3),
    padding: theme.spacing(2),
    '.success-header': {
        alignItems: 'center',
        gap: theme.spacing(2),
        marginBottom: theme.spacing(2),
    },
    '.kyc-detail-card': {
        padding: theme.spacing(2),
        paddingTop: theme.spacing(3),
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(2),
        borderRadius: '18px',

        '.edit-kyc-info': {
            position: 'absolute',
            right: 0,
            top: 0,
        },
    },
    '.personal-details-card': {
        padding: theme.spacing(2),
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(2),
        borderRadius: '18px',
    },
    '.Documents-card': {
        padding: theme.spacing(2),
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(2),
        borderRadius: '18px',
    },
}))
