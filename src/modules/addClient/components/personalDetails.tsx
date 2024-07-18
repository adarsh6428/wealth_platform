import {
    KeyboardArrowDown,
    KeyboardArrowUp,
    SmokeFree,
    SmokingRooms,
} from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Checkbox,
    Collapse,
    Divider,
    FormControlLabel,
    RadioGroup,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { format } from 'date-fns'
import { useCallback, useState } from 'react'
import { FormProvider } from 'react-hook-form'
import {
    AutoCompleteInput,
    ButtonContainer,
    DateInput,
    PhoneInput,
    RadioButtons,
    TextInput,
} from 'src/components'
import { useAddClientContext } from 'src/providers'
import { ESmokingStatus, TAgentAddressSchema } from 'src/utilities'
import {
    TaxStatusMastersToUse,
    countryMasters,
    emailPhoneBelongsToMasters,
    occupationCodeMasters,
    stateMasters,
} from 'src/utilities/masters'
import { COUNTRY_INDIA, maxDOB } from '../constant'
import { useKycSummaryDetails } from '../hooks/useKycSummaryDetails'

export const PersonalDetails = () => {
    const { clientData, isSkippingKyc } = useAddClientContext()
    const [isMicsCollapse, setIsMicsCollapse] = useState<boolean>(true)
    const { kycSummaryForm, onSummaryDetailsSubmit, isApiLoading } =
        useKycSummaryDetails()

    const onCountryChange = (value: string, index: number) => {
        const { resetField, setValue } = kycSummaryForm
        setValue(`addresses.${index}.countryName`, value)
        resetField(`addresses.${index}.state`)
    }

    const clientPermanentAddress = clientData?.customerAddresses?.find(
        (address) =>
            address.addressType === 'Permanent' || address.addressType === null
    )

    // const clientCommunicationAddress = clientData?.customerAddresses?.find(
    //     (address) =>
    //         clientData?.isCommunicationAddSame
    //             ? address.addressType === 'Permanent'
    //             : address.addressType === 'Communication'
    // )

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
                <FormProvider {...kycSummaryForm}>
                    <form autoComplete="off">
                        <Stack direction="column" gap={2}>
                            <>
                                <Typography variant="h4" fontWeight={800}>
                                    Personal Details
                                </Typography>
                                <TextInput
                                    name="fullName"
                                    fullWidth
                                    label="Name *"
                                    variant="light"
                                    placeholder="Enter Name"
                                    disabled={
                                        !isSkippingKyc && !!clientData?.fullName
                                    }
                                />
                                <RadioButtons
                                    name="gender"
                                    label="Gender *"
                                    divider
                                    variant="light"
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
                                            value: 'o',
                                        },
                                        // {
                                        //     label: 'Others',
                                        //     value: 'o',
                                        // },
                                    ]}
                                    sx={{
                                        gap: 0,
                                        p: 1,
                                    }}
                                />
                                <DateInput
                                    name="dateOfBirth"
                                    fullWidth
                                    label="Date Of Birth *"
                                    disableHighlightToday
                                    maxDate={maxDOB}
                                    variant="light"
                                    placeholder="Select Date of Birth"
                                    disabled={
                                        !isSkippingKyc && !!clientData?.dob
                                    }
                                />
                            </>
                            <Divider />
                            <>
                                <Typography variant="h4" fontWeight={800}>
                                    Credentials
                                </Typography>
                                <TextInput
                                    variant="light"
                                    fullWidth
                                    name="pan"
                                    label="PAN *"
                                    placeholder="Enter PAN"
                                    uppercaseOnly
                                    maxLength={10}
                                    disabled={
                                        !isSkippingKyc &&
                                        !!clientData?.panNumber
                                    }
                                    inputType="PAN"
                                />
                                <TextInput
                                    variant="light"
                                    fullWidth
                                    name="aadhaar"
                                    label="Aadhaar Number *"
                                    placeholder="Enter Aadhaar Number"
                                    maxLength={12}
                                    type="number"
                                    disabled={
                                        !isSkippingKyc &&
                                        !!clientData?.aadharNumber
                                    }
                                />
                            </>

                            <Divider />

                            <>
                                <Typography variant="h4" fontWeight={800}>
                                    Address
                                </Typography>
                                <Typography variant="overline" fontSize={11}>
                                    Permanent Address
                                </Typography>

                                <TextInput
                                    variant="light"
                                    fullWidth
                                    name="addresses.0.line1"
                                    label="Line 1 *"
                                    placeholder="Enter Line 1"
                                    onChangeAction={(value) =>
                                        syncAddress('line1', value?.toString())
                                    }
                                    maxLength={40}
                                    autoComplete="off"
                                    multiline
                                    maxRows={2}
                                    disabled={
                                        !isSkippingKyc &&
                                        !!clientPermanentAddress?.addressLine1
                                    }
                                    addressInput
                                />
                                <TextInput
                                    variant="light"
                                    fullWidth
                                    name="addresses.0.line2"
                                    label={
                                        isSkippingKyc ? 'Line 2 *' : 'Line 2'
                                    }
                                    placeholder="Enter Line 2"
                                    onChangeAction={(value) =>
                                        syncAddress('line2', value?.toString())
                                    }
                                    maxLength={40}
                                    autoComplete="off"
                                    multiline
                                    maxRows={2}
                                    disabled={
                                        !isSkippingKyc &&
                                        !!clientPermanentAddress?.addressLine2
                                    }
                                    addressInput
                                />
                                <TextInput
                                    variant="light"
                                    fullWidth
                                    name="addresses.0.line3"
                                    label="Line 3"
                                    placeholder="Enter Line 3"
                                    onChangeAction={(value) =>
                                        syncAddress('line3', value?.toString())
                                    }
                                    maxLength={40}
                                    autoComplete="off"
                                    multiline
                                    maxRows={2}
                                    disabled={
                                        !isSkippingKyc &&
                                        !!clientPermanentAddress?.addressLine3
                                    }
                                    addressInput
                                />
                                <AutoCompleteInput
                                    variant="light"
                                    options={countryMasters}
                                    fullWidth
                                    name="addresses.0.countryName"
                                    placeholder="Select Country"
                                    label="Country *"
                                    onChangeAction={(value) => {
                                        syncAddress(
                                            'countryName',
                                            (value ?? '')?.toString()
                                        )
                                    }}
                                    disabled={
                                        !isSkippingKyc &&
                                        !!clientPermanentAddress?.countryName
                                    }
                                />
                                {kycSummaryForm.watch(
                                    'addresses.0.countryName'
                                ) === COUNTRY_INDIA ? (
                                    <AutoCompleteInput
                                        variant="light"
                                        options={stateMasters}
                                        fullWidth
                                        name="addresses.0.state"
                                        label="State *"
                                        placeholder="Select State"
                                        onChangeAction={(value) =>
                                            syncAddress(
                                                'state',
                                                (value ?? '')?.toString()
                                            )
                                        }
                                        disabled={
                                            !isSkippingKyc &&
                                            !!clientPermanentAddress?.stateName
                                        }
                                    />
                                ) : (
                                    <TextInput
                                        fullWidth
                                        name="addresses.0.state"
                                        label="State *"
                                        alphabetsOnly
                                        variant="light"
                                        placeholder="Enter State"
                                        onChangeAction={(value) =>
                                            syncAddress(
                                                'state',
                                                (value ?? '')?.toString()
                                            )
                                        }
                                        disabled={
                                            !isSkippingKyc &&
                                            !!clientPermanentAddress?.stateName
                                        }
                                    />
                                )}

                                <TextInput
                                    variant="light"
                                    fullWidth
                                    name="addresses.0.city"
                                    label="City *"
                                    alphabetsOnly
                                    placeholder="Enter City"
                                    onChangeAction={(value) =>
                                        syncAddress('city', value?.toString())
                                    }
                                    autoComplete="off"
                                    maxLength={40}
                                    disabled={
                                        !isSkippingKyc &&
                                        !!clientPermanentAddress?.cityName
                                    }
                                />
                                <TextInput
                                    variant="light"
                                    type="number"
                                    fullWidth
                                    name="addresses.0.pinCode"
                                    label="Pin Code *"
                                    placeholder="Enter Pin Code"
                                    maxLength={6}
                                    onChangeAction={(value) =>
                                        syncAddress(
                                            'pinCode',
                                            value?.toString()
                                        )
                                    }
                                    autoComplete="off"
                                    disabled={
                                        !isSkippingKyc &&
                                        !!clientPermanentAddress?.pinCode
                                    }
                                />

                                <Stack
                                    borderRadius={4}
                                    bgcolor="background.paper"
                                    padding={2}
                                >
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
                                </Stack>

                                <Typography variant="overline" fontSize={11}>
                                    Communication Address
                                </Typography>

                                <TextInput
                                    variant="light"
                                    fullWidth
                                    name="addresses.1.line1"
                                    label="Line 1 *"
                                    maxLength={40}
                                    placeholder="Enter Line 1 "
                                    multiline
                                    maxRows={2}
                                    addressInput
                                />
                                <TextInput
                                    variant="light"
                                    fullWidth
                                    name="addresses.1.line2"
                                    label={
                                        isSkippingKyc ? 'Line 2 *' : 'Line 2'
                                    }
                                    maxLength={40}
                                    placeholder="Enter Line 2 "
                                    multiline
                                    maxRows={2}
                                    addressInput
                                />
                                <TextInput
                                    variant="light"
                                    fullWidth
                                    name="addresses.1.line3"
                                    label="Line 3"
                                    maxLength={40}
                                    placeholder="Enter Line 3 "
                                    multiline
                                    maxRows={2}
                                    addressInput
                                />
                                <AutoCompleteInput
                                    variant="light"
                                    options={countryMasters}
                                    fullWidth
                                    name="addresses.1.countryName"
                                    label="Country *"
                                    placeholder="Select Country "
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
                                        variant="light"
                                        options={stateMasters}
                                        name="addresses.1.state"
                                        label="State *"
                                        placeholder="Select State "
                                    />
                                ) : (
                                    <TextInput
                                        variant="light"
                                        fullWidth
                                        name="addresses.1.state"
                                        label="State *"
                                        alphabetsOnly
                                        placeholder="Enter State "
                                    />
                                )}

                                <TextInput
                                    variant="light"
                                    fullWidth
                                    name="addresses.1.city"
                                    label="City *"
                                    alphabetsOnly
                                    placeholder="Enter City"
                                    maxLength={40}
                                />
                                <TextInput
                                    variant="light"
                                    fullWidth
                                    type="number"
                                    name="addresses.1.pinCode"
                                    label="Pin Code *"
                                    placeholder="Enter Pin Code "
                                    maxLength={6}
                                />
                            </>
                            <Divider />
                            <>
                                <Typography variant="h4" fontWeight={800}>
                                    Other Details
                                </Typography>
                                <RadioGroup
                                    row
                                    sx={{
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        ml: 0,
                                        mr: 0,
                                        gap: 1,
                                    }}
                                >
                                    <FormControlLabel
                                        onClick={() => {
                                            kycSummaryForm.setValue(
                                                'smokingStatus',
                                                ESmokingStatus.smoker
                                            )
                                        }}
                                        control={
                                            <Stack
                                                flex={1}
                                                p={2}
                                                borderRadius={4}
                                                alignItems="center"
                                                border="1px solid"
                                                bgcolor={
                                                    kycSummaryForm.watch(
                                                        'smokingStatus'
                                                    ) === ESmokingStatus.smoker
                                                        ? 'primary.dark'
                                                        : 'background.paper'
                                                }
                                                borderColor={
                                                    kycSummaryForm.watch(
                                                        'smokingStatus'
                                                    ) === ESmokingStatus.smoker
                                                        ? 'info.light'
                                                        : 'background.paper'
                                                }
                                            >
                                                <SmokingRooms />
                                            </Stack>
                                        }
                                        label=""
                                        value={ESmokingStatus.smoker}
                                        sx={{ flex: 1, ml: 0, mr: 0 }}
                                    />
                                    <FormControlLabel
                                        onClick={() => {
                                            kycSummaryForm.setValue(
                                                'smokingStatus',
                                                ESmokingStatus.nonSmoker
                                            )
                                        }}
                                        control={
                                            <Stack
                                                flex={1}
                                                p={2}
                                                borderRadius={4}
                                                alignItems="center"
                                                bgcolor={
                                                    kycSummaryForm.watch(
                                                        'smokingStatus'
                                                    ) ===
                                                    ESmokingStatus.nonSmoker
                                                        ? 'primary.dark'
                                                        : 'background.paper'
                                                }
                                                border="1px solid"
                                                borderColor={
                                                    kycSummaryForm.watch(
                                                        'smokingStatus'
                                                    ) ===
                                                    ESmokingStatus.nonSmoker
                                                        ? 'info.light'
                                                        : 'background.paper'
                                                }
                                            >
                                                <SmokeFree />
                                            </Stack>
                                        }
                                        label=""
                                        value={ESmokingStatus.nonSmoker}
                                        sx={{ flex: 1, ml: 0, mr: 0 }}
                                    />
                                </RadioGroup>
                                <AutoCompleteInput
                                    placeholder="Select Occupation"
                                    options={occupationCodeMasters}
                                    variant="light"
                                    label="Occupation *"
                                    name="occupation"
                                />
                                <AutoCompleteInput
                                    placeholder="Select Tax Status"
                                    options={TaxStatusMastersToUse ?? []}
                                    variant="light"
                                    label="Tax Status"
                                    name="taxStatus"
                                />
                            </>
                            <Divider />

                            <>
                                <Typography variant="h4" fontWeight={800}>
                                    Contact Details
                                </Typography>

                                <PhoneInput
                                    label="Phone *"
                                    name="mobileNo"
                                    placeholder="Enter phone number"
                                    variant="light"
                                    numericOnly
                                    maxLength={10}
                                />
                                <AutoCompleteInput
                                    placeholder="Select Phone Holder"
                                    variant="light"
                                    options={emailPhoneBelongsToMasters}
                                    label="Phone No. belongs to *"
                                    name="phoneNoBelongsTo"
                                />
                                <TextInput
                                    label="Email Address *"
                                    fullWidth
                                    name="emailId"
                                    placeholder="Enter email address"
                                    maxLength={50}
                                    variant="light"
                                />
                                <AutoCompleteInput
                                    placeholder="Select Email's Holder"
                                    variant="light"
                                    options={emailPhoneBelongsToMasters}
                                    label="Email belongs to *"
                                    name="emailBelongsTo"
                                />
                            </>
                            <Divider />
                            {isSkippingKyc || !clientData?.panDetails ? null : (
                                <>
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                        onClick={() =>
                                            setIsMicsCollapse(!isMicsCollapse)
                                        }
                                    >
                                        <Typography variant="h4">
                                            Misc Details
                                        </Typography>
                                        {isMicsCollapse ? (
                                            <KeyboardArrowUp />
                                        ) : (
                                            <KeyboardArrowDown />
                                        )}
                                    </Stack>
                                    <Collapse in={isMicsCollapse}>
                                        <Stack gap={2.5}>
                                            <Stack gap={0.5}>
                                                <Typography
                                                    variant="body1"
                                                    sx={{ opacity: 0.6 }}
                                                >
                                                    PAN Status
                                                </Typography>
                                                <Typography variant="h6">
                                                    {
                                                        clientData?.panDetails
                                                            ?.status
                                                    }
                                                </Typography>
                                            </Stack>
                                            {clientData?.panDetails
                                                ?.issueDate ? (
                                                <Stack gap={0.5}>
                                                    <Typography
                                                        variant="body1"
                                                        sx={{ opacity: 0.6 }}
                                                    >
                                                        PAN Issue Date
                                                    </Typography>
                                                    <Typography variant="h6">
                                                        {format(
                                                            new Date(
                                                                clientData?.panDetails?.issueDate
                                                            ),
                                                            'do LLL,yyy'
                                                        )}
                                                    </Typography>
                                                </Stack>
                                            ) : null}
                                            <Stack gap={0.5}>
                                                <Typography
                                                    variant="body1"
                                                    sx={{ opacity: 0.6 }}
                                                >
                                                    Aadhaar Link Status
                                                </Typography>
                                                <Typography variant="h6">
                                                    {clientData?.aadhaarLinked
                                                        ? 'Linked'
                                                        : 'Not Linked'}
                                                </Typography>
                                            </Stack>
                                            <Stack gap={0.5}>
                                                <Typography
                                                    variant="body1"
                                                    sx={{ opacity: 0.6 }}
                                                >
                                                    Aadhaar Match Status
                                                </Typography>
                                                <Typography variant="h6">
                                                    {clientData?.aadhaarMatch
                                                        ? 'Matched'
                                                        : 'Not Matched'}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                    </Collapse>
                                </>
                            )}
                        </Stack>
                    </form>
                </FormProvider>
            </KycSummaryDetailsStyled>
            <ButtonContainer>
                <LoadingButton
                    onClick={onSummaryDetailsSubmit}
                    variant="contained"
                    loading={
                        isApiLoading || kycSummaryForm.formState.isSubmitting
                    }
                    fullWidth
                    sx={{
                        fontSize: '0.875rem',
                    }}
                >
                    Next Step
                </LoadingButton>
            </ButtonContainer>
        </Stack>
    )
}

const KycSummaryDetailsStyled = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(3),
    padding: theme.spacing(2),
}))
