import { yupResolver } from '@hookform/resolvers/yup'
import { CheckBox, Delete, ExpandMore } from '@mui/icons-material'
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Box,
    Button,
    Checkbox,
    Divider,
    FormControlLabel,
    IconButton,
    Paper,
    Radio,
    RadioGroup,
    Stack,
    Theme,
    Typography,
    useMediaQuery,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { ButtonContainer, RadioButtons, TextInput } from 'src/components'
import { EAddClientSteps, useAddClientContext } from 'src/providers'
import {
    TAddDetailFormSchema,
    TBankAccountSchema,
    addDetailSchema,
} from 'src/utilities'
import { SmokingStatusOption } from '../hooks'
import { KycSummaryDetails } from './kycSummaryDetails'

export function AddDetail() {
    const [isDetailsExpanded, setsDetailsExpanded] = useState(false)
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    const { setActiveStep, setIsAddClientOpen } = useAddClientContext()

    const form = useForm<TAddDetailFormSchema>({
        resolver: yupResolver(addDetailSchema),
        defaultValues: {
            phone: '',
            email: '',
            bankAccounts: [
                { bankAccountHolder: '', bankAccountNumber: '', ifscCode: '' },
            ] as TBankAccountSchema[],
            primaryBankAccount: '',
        },
    })

    const onDetailsSubmit = form.handleSubmit((value) => {
        console.log(value)
        setActiveStep(EAddClientSteps.addDoc)
    })

    const onSaveAndExit = () => {
        console.log(form.getValues())
        setIsAddClientOpen(false)
    }

    const onAddBankAccount = () => {
        const currentValues = form.getValues()
        const newBankAccount = {
            bankAccountHolder: '',
            bankAccountNumber: '',
            ifscCode: '',
            isPrimary: false,
        }
        const updatedBankAccounts = [
            ...(currentValues.bankAccounts || []),
            newBankAccount,
        ]
        form.setValue('bankAccounts', updatedBankAccounts)
    }
    return (
        <Stack>
            <Stack>
                <FormProvider {...form}>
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

                            <Stack gap={1}>
                                <Typography variant="h5">
                                    Contact Details
                                </Typography>
                                <TextInput
                                    label="Phone*"
                                    fullWidth
                                    name="phone"
                                    placeholder="Enter phone number"
                                    type="number"
                                />
                                <TextInput
                                    label="Email Address"
                                    fullWidth
                                    name="email"
                                    placeholder="Enter email address"
                                />
                            </Stack>
                            <Divider variant="fullWidth" />
                            <Stack gap={1}>
                                <Typography variant="h5">
                                    Bank Details
                                </Typography>
                                <RadioGroup
                                    value={form
                                        .watch('bankAccounts')
                                        ?.findIndex(
                                            (account) => account.isPrimary
                                        )
                                        .toString()}
                                    {...form.register('primaryBankAccount')}
                                >
                                    {form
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
                                                                        form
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
                                                                    form.setValue(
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
                                                                form
                                                                    .getValues()
                                                                    .bankAccounts?.filter(
                                                                        (
                                                                            account,
                                                                            i
                                                                        ) =>
                                                                            i !==
                                                                            index
                                                                    )
                                                            form.setValue(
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
                            </Stack>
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
                    onClick={onDetailsSubmit}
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
