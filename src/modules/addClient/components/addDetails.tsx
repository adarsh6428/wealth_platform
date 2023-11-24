import { ExpandMore } from '@mui/icons-material'
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Box,
    Button,
    Divider,
    Paper,
    Stack,
    Theme,
    Typography,
    useMediaQuery,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import {
    ButtonContainer,
    DropDown,
    PhoneInput,
    RadioButtons,
    TextInput,
} from 'src/components'
import { useAddClientContext } from 'src/providers'
import { SmokingStatusOption, useDetails } from '../hooks'
import { KycSummaryDetails } from './kycSummaryDetails'

const occupationOptions = [
    { label: 'Salaried', value: 'salaried' },
    { label: 'Self Employed', value: 'selfEmployed' },
    { label: 'Business', value: 'business' },
    { label: 'Retired', value: 'retired' },
]

const taxStatus = [
    { label: 'Resident', value: 'resident' },
    { label: 'Non Resident', value: 'nonResident' },
    { label: 'Resident but not ordinarily resident', value: 'notOrdinary' },
]
const belongsTo = [
    { label: 'Myself', value: 'myself' },
    { label: 'Spouse', value: 'spouse' },
    { label: 'Father', value: 'father' },
    { label: 'Mother', value: 'mother' },
    { label: 'Son', value: 'son' },
    { label: 'Daughter', value: 'daughter' },
]
export function AddDetail() {
    const [isDetailsExpanded, setsDetailsExpanded] = useState(false)
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    const { setIsAddClientOpen } = useAddClientContext()
    const { clientDetailsForm, onUserDetailsSubmit } = useDetails()

    const onSaveAndExit = () => {
        console.log(clientDetailsForm.getValues())
        setIsAddClientOpen(false)
    }

    // const onAddBankAccount = () => {
    //     const currentValues = clientDetailsForm.getValues()
    //     const newBankAccount = {
    //         bankAccountHolder: '',
    //         bankAccountNumber: '',
    //         ifscCode: '',
    //         isPrimary: false,
    //     }
    //     const updatedBankAccounts = [
    //         ...(currentValues.bankAccounts || []),
    //         newBankAccount,
    //     ]
    //     clientDetailsForm.setValue('bankAccounts', updatedBankAccounts)
    // }

    return (
        <Stack>
            <Stack>
                <FormProvider {...clientDetailsForm}>
                    <Box
                        display="flex"
                        sx={{ flexDirection: { xs: 'column', md: 'row' } }}
                    >
                        <Stack flex={1}>
                            <Accordion
                                sx={{ backgroundColor: 'background.default' }}
                                onClick={
                                    isDesktop
                                        ? undefined
                                        : () => setsDetailsExpanded((p) => !p)
                                }
                                elevation={0}
                                expanded={isDesktop || isDetailsExpanded}
                            >
                                <AccordionSummary
                                    expandIcon={
                                        !isDesktop ? (
                                            <ExpandMore color="secondary" />
                                        ) : null
                                    }
                                >
                                    <Typography variant="h5">
                                        Fetched Details
                                    </Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <KycSummaryDetails />
                                </AccordionDetails>
                            </Accordion>
                        </Stack>

                        <Box
                            flex={1}
                            padding={2}
                            display="flex"
                            flexDirection="column"
                            gap={3}
                            component={Paper}
                        >
                            <Stack gap={1}>
                                <Typography variant="h5">
                                    Additional Details
                                </Typography>
                                <RadioButtons
                                    label="Smoking Status*"
                                    name="smokingStatus"
                                    row
                                    options={SmokingStatusOption}
                                />
                            </Stack>
                            <Divider variant="fullWidth" />

                            <DropDown
                                placeholder="Select Occupation"
                                sx={{ backgroundColor: 'background.default' }}
                                options={occupationOptions}
                                label="Occupation"
                                name="occupation"
                            />
                            <DropDown
                                placeholder="Select Tax Status"
                                sx={{ backgroundColor: 'background.default' }}
                                options={taxStatus}
                                label="Tax Status"
                                name="taxStatus"
                            />
                            <Divider variant="fullWidth" />

                            <Stack gap={1}>
                                <Typography variant="h5">
                                    Contact Details
                                </Typography>

                                <PhoneInput
                                    label="Phone*"
                                    name="mobileNo"
                                    placeholder="Enter phone number"
                                    type="number"
                                    variant="dark"
                                />
                                <DropDown
                                    placeholder="Select Phone Holder"
                                    sx={{
                                        backgroundColor: 'background.default',
                                    }}
                                    options={belongsTo}
                                    label="Phone No. belongs to"
                                    name="phoneNoBelongsTo"
                                />
                                <TextInput
                                    label="Email Address"
                                    fullWidth
                                    name="emailId"
                                    placeholder="Enter email address"
                                />
                                <DropDown
                                    placeholder="Select Email's Holder"
                                    sx={{
                                        backgroundColor: 'background.default',
                                    }}
                                    options={belongsTo}
                                    label="Email belongs to"
                                    name="emailBelongsTo"
                                />
                            </Stack>
                            {/* <Divider variant="fullWidth" />
                            <Stack gap={1}>
                                <Typography variant="h5">
                                    Bank Details
                                </Typography>
                                <RadioGroup
                                    value={clientDetailsForm
                                        .watch('bankAccounts')
                                        ?.findIndex(
                                            (account) => account.isPrimary
                                        )
                                        .toString()}
                                    {...clientDetailsForm.register(
                                        'primaryBankAccount'
                                    )}
                                >
                                    {clientDetailsForm
                                        .watch('bankAccounts')
                                        ?.map((bank, index) => (
                                            <Stack
                                                key={
                                                    bank.ifscCode +
                                                    bank.bankAccountNumber
                                                }
                                                paddingTop={1.5}
                                            >
                                                <Box
                                                    display="flex"
                                                    justifyContent="space-between"
                                                >
                                                    <FormControlLabel
                                                        label="Is this your primary account"
                                                        control={
                                                            <Checkbox
                                                                name={`bankAccounts[${index}].isPrimary`}
                                                                checked={
                                                                    bank.isPrimary
                                                                }
                                                                onChange={(
                                                                    event
                                                                ) => {
                                                                    const updatedBankAccounts =
                                                                        clientDetailsForm
                                                                            .watch(
                                                                                'bankAccounts'
                                                                            )
                                                                            ?.map(
                                                                                (
                                                                                    account,
                                                                                    i
                                                                                ) => ({
                                                                                    ...account,
                                                                                    isPrimary:
                                                                                        i ===
                                                                                        index,
                                                                                })
                                                                            )
                                                                    clientDetailsForm.setValue(
                                                                        'bankAccounts',
                                                                        updatedBankAccounts
                                                                    )
                                                                }}
                                                            />
                                                        }
                                                    />
                                                    <IconButton
                                                        onClick={() => {
                                                            const updatedBankAccounts =
                                                                clientDetailsForm
                                                                    .getValues()
                                                                    .bankAccounts?.filter(
                                                                        (
                                                                            account,
                                                                            i
                                                                        ) =>
                                                                            i !==
                                                                            index
                                                                    )
                                                            clientDetailsForm.setValue(
                                                                'bankAccounts',
                                                                updatedBankAccounts
                                                            )
                                                        }}
                                                    >
                                                        <Delete />
                                                    </IconButton>
                                                </Box>
                                                <TextInput
                                                    label="Account Holder Name"
                                                    fullWidth
                                                    name={`bankAccounts[${index}].bankAccountHolder`}
                                                    placeholder="Enter Account Holder Name"
                                                />
                                                <TextInput
                                                    label="Bank Account Number"
                                                    fullWidth
                                                    name={`bankAccounts[${index}].bankAccountNumber`}
                                                    placeholder="Enter Bank Account Number"
                                                    type="number"
                                                />
                                                <TextInput
                                                    uppercaseOnly
                                                    label="IFSC Code"
                                                    fullWidth
                                                    name={`bankAccounts[${index}].ifscCode`}
                                                    placeholder="Enter IFSC Code"
                                                />
                                            </Stack>
                                        ))}
                                </RadioGroup>
                                <Button
                                    onClick={() => onAddBankAccount()}
                                    variant="text"
                                    color="info"
                                >
                                    Add Account
                                </Button>
                            </Stack> */}
                        </Box>
                    </Box>
                </FormProvider>
            </Stack>
            <ButtonContainer>
                <Button
                    onClick={() => onSaveAndExit()}
                    sx={{ flex: { xs: 1, md: 'none' } }}
                    variant="outlined"
                    color="secondary"
                >
                    Save and Exit
                </Button>
                <Button
                    onClick={onUserDetailsSubmit}
                    sx={{ flex: { xs: 1, md: 'none' } }}
                    variant="contained"
                    color="info"
                >
                    Next Step
                </Button>
            </ButtonContainer>
        </Stack>
    )
}
