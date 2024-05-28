import { Close } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import { Button, Dialog, Stack, Typography } from '@mui/material'
import { AxiosResponse } from 'axios'
import { useFormContext } from 'react-hook-form'
import { UseQueryResult } from 'react-query'
import {
    ButtonContainer,
    CurrencyInput,
    DateInput,
    DropDown,
    Header,
    TextInput,
} from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCustomerContext } from 'src/providers'
import { PhysicalMandateVerification } from './physicalMandate'

export const paymentOptions = [
    { label: 'Physical Mandate', value: 'X' },
    { label: 'Netbanking', value: 'N' },
]

interface AddMandateFormDialogProps {
    open: boolean
    onClose: () => void
    isAddingNewBankAccount: boolean
    setIsAddingNewBankAccount: React.Dispatch<React.SetStateAction<boolean>>
    bankAccountOptions:
        | {
              label: string
              value: string
          }[]
        | undefined
    // handleAddBankAccount: () => void
    setIsDetailEditable: React.Dispatch<React.SetStateAction<boolean>>
    getMandatesFromBse: UseQueryResult<AxiosResponse, unknown>
    onMandateFormSubmit: (
        e?: React.BaseSyntheticEvent | undefined
    ) => Promise<void>
    isLoading: boolean
    isApproved: boolean
}
export const AddMandateFormDialog = ({
    open,
    onClose,
    isAddingNewBankAccount,
    setIsAddingNewBankAccount,
    bankAccountOptions,
    // handleAddBankAccount,
    setIsDetailEditable,
    getMandatesFromBse,
    onMandateFormSubmit,
    isLoading,
    isApproved,
}: AddMandateFormDialogProps) => {
    const { watch, trigger } = useFormContext()
    const { isMobile } = useViewPort()
    const { customerData } = useCustomerContext()
    const mandateForm = useFormContext()
    return (
        <Dialog
            open={open}
            fullScreen={isMobile}
            maxWidth="md"
            PaperProps={{
                sx: {
                    backgroundColor: 'background.default',
                    scrollbarWidth: 'none',
                    '&::-webkit-scrollbar': {
                        display: 'none',
                    },
                },
            }}
        >
            <Header
                disableBack
                options={{
                    icon: {
                        secondary: <Close />,
                    },
                    iconAction: {
                        secondary: () => {
                            onClose()
                        },
                    },
                    text: {
                        title: 'Mandate Registration',
                        subtitle: customerData?.fullName,
                    },
                }}
            />
            <Stack p={2}>
                <TextInput
                    variant="light"
                    name="mandatename"
                    label="Mandate Name"
                    placeholder="Enter Mandate Name"
                    fullWidth
                    disabled={watch('mandateFormUrl') || isApproved}
                />
                <CurrencyInput
                    type="number"
                    variant="light"
                    name="amount"
                    label="Maximum Limit"
                    disabled={watch('mandateFormUrl') || isApproved}
                    inputProps={{
                        maxLength: 8,
                    }}
                    onChangeAction={() => mandateForm.trigger('amount')}
                />
                <Typography variant="body2" fontSize={11}>
                    This is the maximum permissible limit. Deductions will be
                    made according to purchase value only.
                </Typography>
                {/* <DropDown
                sx={{ backgroundColor: 'background.paper' }}
                label="Frequency"
                name="frequency"
                options={frequencyOptions}
            /> */}
                <Stack direction="row" gap={2}>
                    <DateInput
                        variant="light"
                        name="startdate"
                        label="Start Date"
                        disabled
                    />
                    <DateInput
                        variant="light"
                        name="enddate"
                        label="End Date"
                        disablePast
                        disabled={watch('mandateFormUrl') || isApproved}
                    />
                </Stack>
                <Stack
                    direction="row"
                    alignItems="center"
                    width="100%"
                    gap={2}
                    // justifyContent="space-between"
                >
                    <Stack width="100%">
                        <DropDown
                            name="bankAccount"
                            label="Select Bank Account"
                            options={bankAccountOptions || []}
                            placeholder="Select Bank Account"
                            variant="light"
                            disabled={watch('mandateFormUrl') || isApproved}
                        />
                    </Stack>
                    {/* <Stack direction="row" gap={3} alignSelf="end">
                    <Divider
                        sx={{ height: 50, alignSelf: 'end' }}
                        orientation="vertical"
                    />
                    <Stack onClick={() => setIsAddingNewBankAccount(true)}>
                        <Fab
                            color="primary"
                            sx={{ alignSelf: 'end', zIndex: -1 }}
                        >
                            <Add />
                        </Fab>
                    </Stack>
                </Stack> */}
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
                            name="newAccount.accHolderName"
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
                                const isValid = await trigger('newAccount')

                                if (isValid && watch('newAccount')) {
                                    // handleAddBankAccount()
                                } else {
                                    return null
                                }
                            }}
                        >
                            Add
                        </Button>
                    </Stack>
                )}
                <Stack width="100%">
                    <DropDown
                        label="Method"
                        name="mandatetype"
                        options={paymentOptions}
                        variant="light"
                        disabled={watch('mandateFormUrl') || isApproved}
                        placeholder="Select Payment Method"
                        onChange={(e) => {
                            mandateForm.register('mandatetype').onChange(e)
                            mandateForm.trigger('amount')
                        }}
                    />
                    <Typography variant="body2" fontSize={11} pt={2}>
                        Please ask the client to approve the payment request of
                        ₹1 on the selected bank account.
                    </Typography>
                </Stack>
                {watch('mandatetype') === 'X' && (
                    <PhysicalMandateVerification
                        formLink={watch('mandateFormUrl')}
                        setIsDetailEditable={setIsDetailEditable}
                        getMandatesFromBse={getMandatesFromBse}
                        isApproved={isApproved}
                    />
                )}
            </Stack>
            <ButtonContainer>
                <LoadingButton
                    fullWidth
                    variant="contained"
                    onClick={() => {
                        if (mandateForm.watch('mandateFormUrl')) {
                            setIsDetailEditable(false)
                            return
                        }
                        onMandateFormSubmit()
                    }}
                    loading={isLoading}
                    disabled={
                        isApproved || !!mandateForm.watch('mandateFormUrl')
                    }
                >
                    Save Mandate
                </LoadingButton>
            </ButtonContainer>
        </Dialog>
    )
}
