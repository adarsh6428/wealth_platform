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
import { useCallback } from 'react'
import { FormProvider } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import {
    AutoCompleteInput,
    ButtonContainer,
    DarkPaper,
    DateInput,
    DropDown,
    TextInput,
} from 'src/components'
import { EAddAgentSteps, useAddAgentContext } from 'src/providers/addAgent'
import { TAgentAddressSchema } from 'src/utilities'
import { stateMasters } from 'src/utilities/masters'
import { AddAgentDocuments } from '.'
import { CustomAddressCountryMasters, maxDOB } from '../constant'
import { useAgentKycSummaryDetails } from '../hooks/useAgentKycSummaryDetails'

export const AgentKycSummaryDetails = () => {
    const { AgentData, activeStep, setIsAddAgentOpen } = useAddAgentContext()
    const [param] = useSearchParams()
    const customerId = param.get('id')
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )

    const {
        kycSummaryForm,
        onSummaryDetailsSubmit,
        handleSetUploadedDocs,
        educationOptions,
        onSaveAndExit,
    } = useAgentKycSummaryDetails()

    const theme = useTheme()

    const isCommunicationAddSame =
        kycSummaryForm.getValues('isCommunicationAddSame') || false
    const syncAddress = useCallback(
        (name: keyof TAgentAddressSchema, value: string) => {
            if (!isCommunicationAddSame) return
            kycSummaryForm.setValue(`addresses.1.${name}`, value)
        },
        [isCommunicationAddSame, kycSummaryForm]
    )

    return (
        <Stack>
            <KycSummaryDetailsStyled>
                <Grid container spacing={2} display="flex" className="cls11">
                    <FormProvider {...kycSummaryForm}>
                        <Grid item xs={12} md={10} lg={8}>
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
                            {/* {activeStep !== EAddAgentSteps.addDetail && ( */}
                            <Grid md={12} padding="16px 0px 0px 0px" mb={2}>
                                <Card className="kyc-detail-card">
                                    <Grid container spacing={1}>
                                        <Grid item md={12}>
                                            <Typography variant="h6">
                                                KYC Credentials
                                            </Typography>
                                        </Grid>
                                        <Grid item xs={12} md={6}>
                                            <TextInput
                                                disabled={
                                                    !!AgentData?.panNumber
                                                }
                                                name="panNo"
                                                fullWidth
                                                label="PAN *"
                                                maxLength={10}
                                                uppercaseOnly
                                                autoComplete="off"
                                                inputType="PAN"
                                            />
                                        </Grid>
                                        <Grid item xs={12} md={6}>
                                            <TextInput
                                                disabled={!!AgentData?.aadharNo}
                                                name="aadhaarNo"
                                                fullWidth
                                                label="Aadhaar *"
                                                type="number"
                                                maxLength={12}
                                                autoComplete="off"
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
                                            <Grid item md={12} xs={12}>
                                                <TextInput
                                                    name="fullName"
                                                    fullWidth
                                                    label="Full Name *"
                                                    disabled={
                                                        !!AgentData?.firstName
                                                    }
                                                    autoComplete="off"
                                                />
                                            </Grid>
                                            <Grid item md={12} xs={12}>
                                                <DateInput
                                                    name="dateOfBirth"
                                                    fullWidth
                                                    label="Date Of Birth *"
                                                    disabled={!!AgentData?.dob}
                                                    disableHighlightToday
                                                    maxDate={maxDOB}
                                                />
                                            </Grid>
                                            <Grid item md={12} xs={12}>
                                                <DropDown
                                                    name="gender"
                                                    label="Gender *"
                                                    disabled={
                                                        !!AgentData?.gender
                                                    }
                                                    variant="dark"
                                                    options={[
                                                        {
                                                            label: 'Male',
                                                            value: 'Male',
                                                        },
                                                        {
                                                            label: 'Female',
                                                            value: 'Female',
                                                        },
                                                        {
                                                            label: 'Transgender',
                                                            value: 'Transgender',
                                                        },
                                                    ]}
                                                />
                                            </Grid>
                                            <Grid item md={12} xs={12}>
                                                <Typography variant="overline">
                                                    Address
                                                </Typography>
                                            </Grid>
                                            <Grid item md={12}>
                                                <Typography variant="overline">
                                                    Permanent Address
                                                </Typography>
                                            </Grid>
                                            <Grid item md={12} xs={12}>
                                                <TextInput
                                                    fullWidth
                                                    name="addresses.0.line1"
                                                    maxLength={40}
                                                    label="Line 1 *"
                                                    disabled={
                                                        !!AgentData
                                                            ?.userAddresses?.[0]
                                                            ?.addressline1
                                                    }
                                                    onChangeAction={(value) =>
                                                        syncAddress(
                                                            'line1',
                                                            value?.toString()
                                                        )
                                                    }
                                                    autoComplete="off"
                                                    multiline
                                                    maxRows={2}
                                                    addressInput
                                                />
                                            </Grid>
                                            <Grid item md={12} xs={12}>
                                                <TextInput
                                                    fullWidth
                                                    name="addresses.0.line2"
                                                    maxLength={40}
                                                    label="Line 2"
                                                    disabled={
                                                        !!AgentData
                                                            ?.userAddresses
                                                            ?.length
                                                    }
                                                    onChangeAction={(value) =>
                                                        syncAddress(
                                                            'line2',
                                                            value?.toString()
                                                        )
                                                    }
                                                    autoComplete="off"
                                                    multiline
                                                    maxRows={2}
                                                    addressInput
                                                />
                                            </Grid>

                                            <Grid item md={12} xs={12}>
                                                <TextInput
                                                    fullWidth
                                                    name="addresses.0.line3"
                                                    maxLength={40}
                                                    label="Line 3"
                                                    disabled={
                                                        !!AgentData
                                                            ?.userAddresses
                                                            ?.length
                                                    }
                                                    onChangeAction={(value) =>
                                                        syncAddress(
                                                            'line3',
                                                            value?.toString()
                                                        )
                                                    }
                                                    autoComplete="off"
                                                    multiline
                                                    maxRows={2}
                                                    addressInput
                                                />
                                            </Grid>
                                            <Grid item md={12} xs={12}>
                                                <AutoCompleteInput
                                                    variant="dark"
                                                    options={
                                                        CustomAddressCountryMasters
                                                    }
                                                    fullWidth
                                                    name="addresses.0.countryName"
                                                    label="Country *"
                                                    disabled={
                                                        !!AgentData
                                                            ?.userAddresses?.[0]
                                                            ?.countryname
                                                    }
                                                    onChangeAction={(value) =>
                                                        syncAddress(
                                                            'countryName',
                                                            (
                                                                value ?? ''
                                                            )?.toString()
                                                        )
                                                    }
                                                />
                                            </Grid>
                                            <Grid item md={12} xs={12}>
                                                {kycSummaryForm.watch(
                                                    'addresses.0.countryName'
                                                ) === 'India' ? (
                                                    <AutoCompleteInput
                                                        variant="dark"
                                                        options={stateMasters}
                                                        fullWidth
                                                        name="addresses.0.state"
                                                        label="State *"
                                                        disabled={
                                                            !!AgentData
                                                                ?.userAddresses?.[0]
                                                                ?.statename
                                                        }
                                                        onChangeAction={(
                                                            value
                                                        ) =>
                                                            syncAddress(
                                                                'state',
                                                                (
                                                                    value ?? ''
                                                                )?.toString()
                                                            )
                                                        }
                                                    />
                                                ) : (
                                                    <TextInput
                                                        variant="dark"
                                                        fullWidth
                                                        name="addresses.0.state"
                                                        label="State *"
                                                        disabled={
                                                            !!AgentData
                                                                ?.userAddresses?.[0]
                                                                ?.statename
                                                        }
                                                        onChangeAction={(
                                                            value
                                                        ) =>
                                                            syncAddress(
                                                                'state',
                                                                value?.toString()
                                                            )
                                                        }
                                                        autoComplete="off"
                                                    />
                                                )}
                                            </Grid>
                                            <Grid item md={12} xs={12}>
                                                <TextInput
                                                    fullWidth
                                                    name="addresses.0.city"
                                                    label="City *"
                                                    disabled={
                                                        !!AgentData
                                                            ?.userAddresses?.[0]
                                                            ?.cityname
                                                    }
                                                    onChangeAction={(value) =>
                                                        syncAddress(
                                                            'city',
                                                            value?.toString()
                                                        )
                                                    }
                                                    autoComplete="off"
                                                />
                                            </Grid>
                                            <Grid item md={12} xs={12}>
                                                <TextInput
                                                    type="number"
                                                    fullWidth
                                                    name="addresses.0.pinCode"
                                                    label="Pin Code *"
                                                    disabled={
                                                        !!AgentData
                                                            ?.userAddresses?.[0]
                                                            ?.pincode
                                                    }
                                                    onChangeAction={(value) =>
                                                        syncAddress(
                                                            'pinCode',
                                                            value?.toString()
                                                        )
                                                    }
                                                    autoComplete="off"
                                                    maxLength={6}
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
                                                                    'addresses.1.line3',
                                                                    kycSummaryForm.watch(
                                                                        'addresses.0.line3'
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
                                                                    'addresses.1.line3',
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
                                                            kycSummaryForm.trigger(
                                                                'addresses.1'
                                                            )
                                                        },
                                                    }
                                                )}
                                                control={
                                                    <Checkbox
                                                        checked={
                                                            isCommunicationAddSame
                                                        }
                                                    />
                                                }
                                                label="Is this address same as current / communication address?"
                                            />
                                        </Box>
                                        {/* )} */}
                                        {/* {((activeStep ===
                                            EAddAgentSteps.addDetail && */}
                                        {(AgentData?.iscommunicationaddsame ===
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
                                                    label="Line 1 *"
                                                    disabled={
                                                        isCommunicationAddSame
                                                    }
                                                    maxLength={40}
                                                    autoComplete="off"
                                                    multiline
                                                    maxRows={2}
                                                    addressInput
                                                />
                                                <TextInput
                                                    fullWidth
                                                    name="addresses.1.line2"
                                                    // disabled={
                                                    //     activeStep ===
                                                    //     EAddAgentSteps.addDetail
                                                    // }
                                                    disabled={
                                                        isCommunicationAddSame
                                                    }
                                                    maxLength={40}
                                                    label="Line 2"
                                                    autoComplete="off"
                                                    multiline
                                                    maxRows={2}
                                                    addressInput
                                                />

                                                <TextInput
                                                    fullWidth
                                                    name="addresses.1.line3"
                                                    // disabled={
                                                    //     activeStep ===
                                                    //     EAddAgentSteps.addDetail
                                                    // }
                                                    disabled={
                                                        isCommunicationAddSame
                                                    }
                                                    maxLength={40}
                                                    label="Line 3"
                                                    autoComplete="off"
                                                    multiline
                                                    maxRows={2}
                                                    addressInput
                                                />

                                                <AutoCompleteInput
                                                    variant="dark"
                                                    options={
                                                        CustomAddressCountryMasters
                                                    }
                                                    name="addresses.1.countryName"
                                                    // disabled={
                                                    //     activeStep ===
                                                    //     EAddAgentSteps.addDetail
                                                    // }
                                                    label="Country *"
                                                    disabled={
                                                        isCommunicationAddSame
                                                    }
                                                />
                                                {kycSummaryForm.watch(
                                                    'addresses.1.countryName'
                                                ) === 'India' ? (
                                                    <AutoCompleteInput
                                                        variant="dark"
                                                        options={stateMasters}
                                                        name="addresses.1.state"
                                                        // disabled={
                                                        //     activeStep ===
                                                        //     EAddAgentSteps.addDetail
                                                        // }
                                                        disabled={
                                                            isCommunicationAddSame
                                                        }
                                                        label="State *"
                                                    />
                                                ) : (
                                                    <TextInput
                                                        variant="dark"
                                                        name="addresses.1.state"
                                                        label="State *"
                                                        disabled={
                                                            isCommunicationAddSame
                                                        }
                                                        autoComplete="off"
                                                        alphabetsOnly
                                                    />
                                                )}

                                                <TextInput
                                                    fullWidth
                                                    name="addresses.1.city"
                                                    // disabled={
                                                    //     activeStep ===
                                                    //     EAddAgentSteps.addDetail
                                                    // }
                                                    disabled={
                                                        isCommunicationAddSame
                                                    }
                                                    label="City *"
                                                    alphabetsOnly
                                                    autoComplete="off"
                                                    maxLength={40}
                                                />
                                                <TextInput
                                                    fullWidth
                                                    type="number"
                                                    name="addresses.1.pinCode"
                                                    // disabled={
                                                    //     activeStep ===
                                                    //     EAddAgentSteps.addDetail
                                                    // }
                                                    disabled={
                                                        isCommunicationAddSame
                                                    }
                                                    label="Pin Code *"
                                                    autoComplete="off"
                                                    maxLength={6}
                                                />
                                            </>
                                        )}
                                        <Stack direction="column" gap={2}>
                                            <>
                                                <Divider />
                                                <Typography variant="h4">
                                                    Education Details
                                                </Typography>
                                                <DropDown
                                                    name="education"
                                                    label="Select Education *"
                                                    options={
                                                        educationOptions ?? []
                                                    }
                                                    variant="dark"
                                                    placeholder="Select Education"
                                                />
                                            </>
                                            <>
                                                {AgentData?.userRole ===
                                                    'EUIN' ||
                                                    (AgentData?.userRole ===
                                                        'SUBR' && (
                                                        <>
                                                            <Divider />
                                                            <Typography variant="h4">
                                                                Licensing
                                                                Details
                                                            </Typography>
                                                        </>
                                                    ))}

                                                {AgentData?.userRole ===
                                                    'EUIN' ||
                                                    (AgentData?.userRole ===
                                                        'SUBR' && (
                                                        <TextInput
                                                            name="euin"
                                                            placeholder="Enter EUIN"
                                                            label="EUIN *"
                                                            maxLength={7}
                                                            uppercaseOnly
                                                            alphaNumericOnly
                                                            autoComplete="off"
                                                        />
                                                    ))}

                                                {AgentData?.userRole ===
                                                    'SUBR' && (
                                                    <TextInput
                                                        name="arn"
                                                        placeholder="Enter ARN"
                                                        label="ARN *"
                                                        maxLength={6}
                                                        type="number"
                                                        autoComplete="off"
                                                    />
                                                )}
                                            </>
                                        </Stack>
                                        <Stack direction="column" gap={2}>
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
                    onClick={onSaveAndExit}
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
