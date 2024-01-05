import { Button, Stack, Typography } from '@mui/material'
import { AxiosResponse } from 'axios'
import { useFormContext } from 'react-hook-form'
import { UseQueryResult } from 'react-query'
import { CurrencyInput, DateInput, DropDown, TextInput } from 'src/components'
import { PhysicalMandateVerification } from './physicalMandate'

export const paymentOptions = [
    { label: 'Physical Mandate', value: 'X' },
    { label: 'Netbanking', value: 'N' },
]

export const AddMandateForm = ({
    isAddingNewBankAccount,
    setIsAddingNewBankAccount,
    bankAccountOptions,
    // handleAddBankAccount,
    setIsDetailEditable,
    getMandatesFromBse,
}: {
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
}) => {
    const { watch, trigger } = useFormContext()
    return (
        <Stack>
            <TextInput
                variant="light"
                name="name"
                label="Mandate Name"
                placeholder="Enter Mandate Name"
                fullWidth
                disabled={watch('physicalAuthUrl')}
            />
            <CurrencyInput
                type="number"
                variant="light"
                name="maxLimit"
                label="Maximum Limit"
                disabled={watch('physicalAuthUrl')}
            />
            <Typography variant="body2" fontSize={11}>
                This is the maximum permissible limit. Deductions will be made
                according to purchase value only.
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
                    name="startDate"
                    label="Start Date"
                    disabled
                />
                <DateInput
                    variant="light"
                    name="endDate"
                    label="End Date"
                    disablePast
                    disabled={watch('physicalAuthUrl')}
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
                        disabled={watch('physicalAuthUrl')}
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
                    name="paymentMethod"
                    options={paymentOptions}
                    variant="light"
                    disabled={watch('physicalAuthUrl')}
                    placeholder="Select Payment Method"
                />
                <Typography variant="body2" fontSize={11} pt={2}>
                    Please ask the client to approve the payment request of ₹1
                    on the selected bank account.
                </Typography>
            </Stack>
            {watch('paymentMethod') === 'X' && (
                <PhysicalMandateVerification
                    formLink={watch('physicalAuthUrl')}
                    setIsDetailEditable={setIsDetailEditable}
                    getMandatesFromBse={getMandatesFromBse}
                />
            )}
        </Stack>
    )
}
