import { NavigateNext } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Collapse,
    Divider,
    FormControlLabel,
    IconButton,
    Radio,
    RadioGroup,
    Stack,
    Typography,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import {
    ButtonContainer,
    DropDown,
    RadioButtons,
    TextInput,
} from 'src/components'
import { useAddClientContext } from 'src/providers'
import {
    accountTypeMasters,
    communicationModeMasters,
    countryMasters,
    stateMasters,
} from 'src/utilities/masters'
import { useBankAccounts } from './useBankAccount'

const cityOptions = [
    { value: 'delhi', label: 'Delhi' },
    { value: 'noida', label: 'Noida' },
    { value: 'gurgaon', label: 'Gurgaon' },
    { value: 'ghaziabad', label: 'Ghaziabad' },
    { value: 'other', label: 'Other' },
]

interface IAddBankAccountProps {
    maxAccounts: number
    skipForNowAction: () => void
    saveAndExitAction?: () => void
    onSuccessAction: () => void
    customerId?: string
}
export const AddAccounts = ({
    maxAccounts,
    skipForNowAction,
    onSuccessAction,
    customerId,
    saveAndExitAction,
}: IAddBankAccountProps) => {
    const {
        bankDetailsForm,
        handleSubmit,
        onSaveAndExit,
        handleDeleteBankAccount,
        handleVerifyAccount,
    } = useBankAccounts({
        onSuccessAction,
        customerId,
        saveAndExitAction,
    })
    const [isBankDetailsExpanded, setIsBankDetailsExpanded] = useState(
        Array(maxAccounts).fill(false)
    )
    const { userType } = useAddClientContext()
    return (
        <Stack>
            <Stack minHeight="100vh" p={2} direction="column" gap={2}>
                <FormProvider {...bankDetailsForm}>
                    <RadioGroup
                        sx={{ display: 'grid', gap: 2 }}
                        value={bankDetailsForm
                            .watch('bankAccounts')
                            ?.find((item) => item.isPrimary)}
                    >
                        {bankDetailsForm
                            .watch('bankAccounts')
                            ?.map((item, index) => (
                                <Card
                                    key={item.id}
                                    sx={{
                                        p: 2,
                                        borderRadius: 5,
                                        display: 'grid',
                                        gap: 0.5,
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography
                                            fontSize={18}
                                            fontWeight={800}
                                        >
                                            {bankDetailsForm?.watch(
                                                `bankAccounts.${index}.bankName`
                                            )
                                                ? `${bankDetailsForm?.watch(
                                                      `bankAccounts.${index}.bankName`
                                                  )}`
                                                : `Bank Account ${index + 1}`}
                                        </Typography>
                                        {bankDetailsForm.watch(
                                            `bankAccounts.${index}.bankName`
                                        ) && (
                                            <IconButton
                                                sx={{ p: 0 }}
                                                onClick={() => {
                                                    if (item.bankRegId) {
                                                        handleDeleteBankAccount(
                                                            item.bankRegId
                                                        )
                                                        return
                                                    }
                                                    bankDetailsForm.setValue(
                                                        'bankAccounts',
                                                        bankDetailsForm
                                                            .getValues(
                                                                'bankAccounts'
                                                            )
                                                            ?.filter(
                                                                (_, i) =>
                                                                    i !== index
                                                            )
                                                    )
                                                }}
                                            >
                                                <Box
                                                    component="img"
                                                    src="/assets/icons/deleteIcon.svg"
                                                />
                                            </IconButton>
                                        )}
                                    </Stack>
                                    <Typography variant="body2">
                                        {bankDetailsForm.watch(
                                            `bankAccounts.${index}.accountType`
                                        )
                                            ? accountTypeMasters
                                                  .find(
                                                      (item) =>
                                                          bankDetailsForm.watch(
                                                              `bankAccounts.${index}.accountType`
                                                          ) === item.value
                                                  )
                                                  ?.label.concat(' Account')
                                            : null}
                                    </Typography>
                                    <Typography variant="body2">
                                        {bankDetailsForm.watch(
                                            `bankAccounts.${index}.bankAccountNumber`
                                        )
                                            ? 'XXXXXXXX'.concat(
                                                  bankDetailsForm
                                                      .watch(
                                                          `bankAccounts.${index}.bankAccountNumber`
                                                      )
                                                      .slice(-4)
                                              )
                                            : null}
                                    </Typography>
                                    {/* {bankDetailsForm.watch(
                                        `bankAccounts.${index}.isPrimary`
                                    ) && ( */}
                                    <FormControlLabel
                                        label={
                                            bankDetailsForm.watch(
                                                'primaryBankAccount'
                                            ) === index
                                                ? 'Default'
                                                : 'Make Default'
                                        }
                                        control={
                                            <Radio
                                                // name={`bankAccounts.${index}.isPrimary`}
                                                checked={
                                                    bankDetailsForm.watch(
                                                        'primaryBankAccount'
                                                    ) === index
                                                }
                                                onChange={(event) => {
                                                    bankDetailsForm.setValue(
                                                        'primaryBankAccount',
                                                        index
                                                    )
                                                }}
                                            />
                                        }
                                    />
                                    {/* )} */}
                                    <Collapse in={isBankDetailsExpanded[index]}>
                                        <Stack>
                                            <TextInput
                                                name={`bankAccounts.${index}.bankName`}
                                                label="Bank Name*"
                                                placeholder="Enter Bank Name"
                                            />
                                            <DropDown
                                                variant="dark"
                                                options={accountTypeMasters}
                                                label="Account Type*"
                                                name={`bankAccounts[${index}.accountType]`}
                                                placeholder="Enter Bank Account Type"
                                            />
                                            <TextInput
                                                name={`bankAccounts.${index}.bankAccountHolder`}
                                                label="Account Holder's Name*"
                                                placeholder="Enter Account Holder Name"
                                            />
                                            <TextInput
                                                name={`bankAccounts.${index}.bankAccountNumber`}
                                                label="Account Number*"
                                                placeholder="Enter Account Number"
                                                type="number"
                                            />{' '}
                                            <TextInput
                                                name={`bankAccounts.${index}.micrCode`}
                                                label="MICR Code"
                                                placeholder="Enter MICR Code"
                                            />
                                            <TextInput
                                                name={`bankAccounts.${index}.ifscCode`}
                                                label="IFSC Code*"
                                                placeholder="Enter IFSC Code"
                                                uppercaseOnly
                                            />
                                            {userType === 'agent' ? (
                                                <Button
                                                    sx={{ mt: 2 }}
                                                    onClick={() =>
                                                        handleVerifyAccount(
                                                            index
                                                        )
                                                    }
                                                    disabled={
                                                        !(
                                                            !!bankDetailsForm.getValues(
                                                                `bankAccounts.${index}.bankAccountHolder`
                                                            ) &&
                                                            !!bankDetailsForm.getValues(
                                                                `bankAccounts.${index}.bankAccountNumber`
                                                            ) &&
                                                            !!bankDetailsForm.getValues(
                                                                `bankAccounts.${index}.ifscCode`
                                                            )
                                                        )
                                                    }
                                                    variant="contained"
                                                    fullWidth
                                                >
                                                    Verify Bank A/C
                                                </Button>
                                            ) : (
                                                ''
                                            )}
                                            <Divider sx={{ mt: 2, mb: 2 }} />
                                            <Typography variant="h6">
                                                Branch&apos;s Details (optional)
                                            </Typography>
                                            <TextInput
                                                name={`bankAccounts.${index}.bankAddress`}
                                                label="Branch's Address"
                                                placeholder="Enter Bank Address"
                                                sx={{
                                                    height: '100px',
                                                }}
                                            />
                                            <TextInput
                                                name={`bankAccounts.${index}.branchPin`}
                                                label="Branch's PIN"
                                                placeholder="Enter Branch PIN"
                                                type="number"
                                            />
                                            <DropDown
                                                options={countryMasters}
                                                label="Branch's Country"
                                                name={`bankAccounts.${index}.country`}
                                                placeholder="Enter Branch's Country"
                                                variant="dark"
                                            />
                                            <DropDown
                                                variant="dark"
                                                options={stateMasters}
                                                label="Branch's State"
                                                value={
                                                    bankDetailsForm.watch(
                                                        'primaryBankAccount'
                                                    ) === index
                                                }
                                                name={`bankAccounts.${index}.state`}
                                                placeholder="Enter Branch's State"
                                            />
                                            <DropDown
                                                variant="dark"
                                                options={cityOptions}
                                                label="Branch's City"
                                                name={`bankAccounts.${index}.city`}
                                                placeholder="Enter Branch's City"
                                            />
                                            <TextInput
                                                name={`bankAccounts.${index}.bankEmail`}
                                                label="Branch's Email"
                                                placeholder="Enter Branch's Email"
                                            />
                                            <RadioButtons
                                                label="Set as default bank?"
                                                options={[
                                                    {
                                                        label: 'Yes',
                                                        value: true,
                                                    },
                                                    {
                                                        label: 'No',
                                                        value: false,
                                                    },
                                                ]}
                                                name={`bankAccounts.${index}.isPrimary`}
                                                row
                                                value={
                                                    bankDetailsForm.watch(
                                                        'primaryBankAccount'
                                                    ) === index
                                                }
                                                onChange={() => {
                                                    bankDetailsForm.setValue(
                                                        'primaryBankAccount',
                                                        index
                                                    )
                                                }}
                                            />
                                            <RadioButtons
                                                sx={{
                                                    gap: 0.5,
                                                    backgroundColor:
                                                        'background.default',
                                                    borderRadius: 0,
                                                }}
                                                divider
                                                variant="light"
                                                options={
                                                    communicationModeMasters
                                                }
                                                label="Preferred Communication Mode"
                                                name={`bankAccounts.${index}.preferredCommunicationMode`}
                                            />
                                            <Button
                                                sx={{ mt: 2 }}
                                                onClick={async () => {
                                                    const isValid =
                                                        await bankDetailsForm.trigger(
                                                            `bankAccounts.${index}`
                                                        )
                                                    if (isValid) {
                                                        const newValues = [
                                                            ...isBankDetailsExpanded,
                                                        ]
                                                        newValues[index] = false
                                                        setIsBankDetailsExpanded(
                                                            newValues
                                                        )
                                                    }
                                                }}
                                                variant="contained"
                                                fullWidth
                                            >
                                                Save
                                            </Button>
                                        </Stack>
                                    </Collapse>
                                    {!isBankDetailsExpanded[index] && (
                                        <Stack
                                            onClick={() => {
                                                setIsBankDetailsExpanded(
                                                    (p) => {
                                                        const newExpanded = [
                                                            ...p,
                                                        ]
                                                        newExpanded[index] =
                                                            true
                                                        return newExpanded
                                                    }
                                                )
                                            }}
                                        >
                                            <Divider />
                                            <Stack
                                                direction="row"
                                                gap={2}
                                                alignItems="center"
                                            >
                                                <Typography variant="overline">
                                                    {bankDetailsForm.watch(
                                                        `bankAccounts.${index}.bankName`
                                                    )
                                                        ? 'VIEW / EDIT DETAILS'
                                                        : ' ADD ACCOUNT DETAILS'}
                                                </Typography>
                                                <NavigateNext />
                                            </Stack>
                                        </Stack>
                                    )}
                                </Card>
                            ))}
                    </RadioGroup>
                </FormProvider>
                <Button
                    variant="text"
                    color="secondary"
                    disabled={
                        (bankDetailsForm?.getValues('bankAccounts')?.length ??
                            0) >
                        maxAccounts - 1
                    }
                    onClick={() => {
                        const newId =
                            (bankDetailsForm?.getValues('bankAccounts')?.at(-1)
                                ?.id ?? 0) + 1
                        bankDetailsForm.setValue('bankAccounts', [
                            ...(bankDetailsForm?.getValues('bankAccounts') ??
                                []),
                            {
                                id: newId,
                                bankName: '',
                                accountType: '',
                                micrCode: '',
                                bankAccountHolder: '',
                                bankAccountNumber: '',
                                ifscCode: '',
                                bankAddress: '',
                                preferredCommunicationMode:
                                    communicationModeMasters?.[0]?.value,
                                branchPin: '',
                                country: '',
                                state: '',
                                city: '',
                                bankEmail: '',
                                isPrimary: false,
                            },
                        ])
                    }}
                    sx={{
                        border: '1px dashed',
                        // backgroundImage: `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' stroke='white' stroke-width='1' stroke-dasharray='30%2c 25' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e")`,
                        borderRadius: 0,
                        p: 1,
                    }}
                >
                    ADD ANOTHER ACCOUNT
                </Button>

                <Typography variant="body2" textAlign="center">
                    Up to {maxAccounts} accounts can be added
                </Typography>
                {/* <Button
                    onClick={skipForNowAction}
                    sx={{ mt: 8 }}
                    variant="text"
                    color="secondary"
                >
                    SKIP FOR NOW
                </Button> */}
            </Stack>

            <ButtonContainer>
                <Button
                    onClick={onSaveAndExit}
                    fullWidth
                    variant="outlined"
                    color="secondary"
                >
                    Save And Exit
                </Button>
                <Button
                    onClick={() => handleSubmit('next')}
                    fullWidth
                    variant="contained"
                >
                    Next Step
                </Button>
            </ButtonContainer>
        </Stack>
    )
}
