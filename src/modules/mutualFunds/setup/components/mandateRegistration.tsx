import { Add, BorderColorOutlined } from '@mui/icons-material'
import {
    Button,
    Card,
    Container,
    Divider,
    Fab,
    IconButton,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import {
    ButtonContainer,
    CurrencyInput,
    DateInput,
    DropDown,
    TextInput,
} from 'src/components'
import { useCountryContext } from 'src/providers'
import { useMandateRegistration } from '..'
import { MandateRegistrationSuccess } from '../..'

export const frequencyOptions = [
    { label: 'As and When Presented', value: 'As and When Presented' },
    { label: 'Monthly', value: 'Monthly' },
    { label: 'Quarterly', value: 'Quarterly' },
    { label: 'Half Yearly', value: 'Half Yearly' },
    { label: 'Yearly', value: 'Yearly' },
]
const paymentOptions = [
    { label: 'Net Banking', value: 'Net Banking' },
    { label: 'Debit Card', value: 'Debit Card' },
    { label: 'UPI', value: 'UPI' },
    { label: 'Wallet', value: 'Wallet' },
]

const bankAccounts = [
    { label: 'HDFC 121211', value: 'hdfc123' },
    { label: 'AXIS 312211', value: 'axis123' },
]

export function MandateRegistration() {
    const [isDetailEditable, setIsDetailEditable] = useState(false)
    const [bankAccountOptions, setBankAccountOptions] = useState(bankAccounts)
    const [isAddingNewBankAccount, setIsAddingNewBankAccount] = useState(false)
    const { mandateRegistrationForm, onMandateFormSubmit } =
        useMandateRegistration(isAddingNewBankAccount)
    const { symbol } = useCountryContext()

    return (
        <MandateFormStyled disableGutters>
            <MandateRegistrationSuccess isPending />
            <Stack className="form-container">
                <FormProvider {...mandateRegistrationForm}>
                    <Typography fontSize={18} fontWeight={800}>
                        Let &apos;s setup a mandate for seamless mutual fund
                        transactions.
                    </Typography>

                    {!isDetailEditable && (
                        <Card className="mandateDetail-card">
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                            >
                                <Typography fontSize={18} fontWeight={800}>
                                    Mandate Details
                                </Typography>
                                <IconButton
                                    onClick={() => setIsDetailEditable(true)}
                                >
                                    <BorderColorOutlined />
                                </IconButton>
                            </Stack>
                            <Stack direction="column">
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                >
                                    <Typography
                                        variant="overline"
                                        textTransform="inherit"
                                    >
                                        Maximum Limit
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        color="common.lightGreen"
                                    >
                                        {symbol}{' '}
                                        {mandateRegistrationForm
                                            .getValues('maxLimit')
                                            .toLocaleString()}
                                    </Typography>
                                </Stack>
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                >
                                    <Typography
                                        variant="overline"
                                        textTransform="inherit"
                                    >
                                        Frequency
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        color="common.lightGreen"
                                    >
                                        {mandateRegistrationForm.getValues(
                                            'frequency'
                                        )}
                                    </Typography>
                                </Stack>

                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                >
                                    <Typography
                                        variant="overline"
                                        textTransform="inherit"
                                    >
                                        Start Date
                                    </Typography>
                                    <Typography variant="body2">
                                        {mandateRegistrationForm
                                            .getValues('startDate')
                                            .toDateString()}
                                    </Typography>
                                </Stack>

                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                >
                                    <Typography
                                        variant="overline"
                                        textTransform="inherit"
                                    >
                                        End Date
                                    </Typography>
                                    <Typography variant="body2">
                                        {mandateRegistrationForm
                                            .getValues('endDate')
                                            .toDateString()}
                                    </Typography>
                                </Stack>
                            </Stack>
                        </Card>
                    )}
                    <TextInput
                        variant="light"
                        name="name"
                        label="Mandate Name"
                        placeholder="Enter Name"
                    />
                    {isDetailEditable && (
                        <>
                            <CurrencyInput
                                type="number"
                                variant="light"
                                name="maxLimit"
                                label="Maximum Limit"
                            />
                            <Typography variant="body2" fontSize={11}>
                                This is the maximum permissible limit.
                                Deductions will be made according to purchase
                                value only.
                            </Typography>
                            <DropDown
                                sx={{ backgroundColor: 'background.paper' }}
                                label="Frequency"
                                name="frequency"
                                options={frequencyOptions}
                            />
                            <Stack direction="row" gap={2}>
                                <DateInput
                                    disabled
                                    variant="light"
                                    name="startDate"
                                    label="Start Date"
                                />
                                <DateInput
                                    variant="light"
                                    name="endDate"
                                    label="End Date"
                                />
                            </Stack>
                        </>
                    )}
                    <Stack
                        direction="row"
                        alignItems="center"
                        width="100%"
                        gap={2}
                        // justifyContent="space-between"
                    >
                        <Stack width="80%">
                            <DropDown
                                sx={{ backgroundColor: 'background.paper' }}
                                name="bankAccount"
                                label="Select Bank Account"
                                options={bankAccountOptions}
                            />
                        </Stack>
                        <Stack direction="row" gap={3} alignSelf="end">
                            <Divider
                                sx={{ height: 50, alignSelf: 'end' }}
                                orientation="vertical"
                            />
                            <Stack
                                onClick={() => setIsAddingNewBankAccount(true)}
                            >
                                <Fab
                                    color="primary"
                                    sx={{ alignSelf: 'end', zIndex: -1 }}
                                >
                                    <Add />
                                </Fab>
                            </Stack>
                        </Stack>
                    </Stack>
                    {isAddingNewBankAccount && (
                        <Stack>
                            <TextInput
                                label="Bank Name"
                                fullWidth
                                name="newAccount.bankName"
                                variant="light"
                                placeholder="Enter Bank Name"
                            />
                            <TextInput
                                label="Account Holder Name"
                                fullWidth
                                name="newAccount.accountHolderName"
                                placeholder="Enter Account Holder Name"
                                variant="light"
                            />
                            <TextInput
                                label="Bank Account Number"
                                fullWidth
                                name="newAccount.accountNumber"
                                placeholder="Enter Bank Account Number"
                                variant="light"
                                type="number"
                            />
                            <TextInput
                                uppercaseOnly
                                label="IFSC Code"
                                fullWidth
                                name="newAccount.ifscCode"
                                placeholder="Enter IFSC Code"
                                variant="light"
                            />
                            <Button
                                variant="text"
                                onClick={async () => {
                                    const isValid =
                                        await mandateRegistrationForm.trigger(
                                            'newAccount'
                                        )

                                    if (
                                        isValid &&
                                        mandateRegistrationForm.watch(
                                            'newAccount'
                                        )
                                    ) {
                                        setBankAccountOptions((prev) => [
                                            ...prev,
                                            {
                                                label:
                                                    mandateRegistrationForm.watch(
                                                        'newAccount.bankName'
                                                    ) +
                                                    mandateRegistrationForm
                                                        .watch(
                                                            'newAccount.accountNumber'
                                                        )
                                                        .slice(-4),
                                                value: mandateRegistrationForm.watch(
                                                    'newAccount.ifscCode'
                                                ),
                                            },
                                        ])
                                        setIsAddingNewBankAccount(false)
                                    } else {
                                        return null
                                    }
                                }}
                            >
                                Add
                            </Button>
                        </Stack>
                    )}
                    <Stack width="75%">
                        <DropDown
                            sx={{ backgroundColor: 'background.paper' }}
                            label="Method"
                            name="paymentMethod"
                            options={paymentOptions}
                        />
                        <Typography variant="body2" fontSize={11} pt={2}>
                            Please ask the client to approve the payment request
                            of ₹1 on the selected bank account.
                        </Typography>
                    </Stack>
                </FormProvider>
            </Stack>
            <ButtonContainer>
                <Button fullWidth variant="outlined" color="secondary">
                    Save and Exit
                </Button>
                <Button
                    fullWidth
                    variant="contained"
                    onClick={onMandateFormSubmit}
                >
                    Next Step
                </Button>
            </ButtonContainer>
        </MandateFormStyled>
    )
}

const MandateFormStyled = styled(Container)(({ theme }) => ({
    '.form-container': {
        padding: theme.spacing(2),
        height: '100%',
        overflow: 'scroll',
        '.mandateDetail-card': {
            padding: theme.spacing(2),
            display: 'flex',
            flexDirection: 'column',
            borderRadius: theme.spacing(1.5),
            minHeight: 220,
        },
    },
    '.button-container': {
        position: 'sticky',
        backgroundColor: theme.palette.common.black,
        bottom: 0,
        padding: theme.spacing(2),
        width: '100%',
        left: 0,
        marginTop: 'auto',
    },
}))
