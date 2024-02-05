import { Check } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import { Button, Divider, Grid, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { ButtonContainer, TextInput } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useBankAccounts } from '../../hooks/useBankAccount'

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
        handleVerifyAccount,
        agentBankAccountVerification,
        handleAddAgentBankAccounts,
    } = useBankAccounts({
        onSuccessAction,
        customerId,
        saveAndExitAction,
    })

    const { watch, formState } = bankDetailsForm
    const { isMobile } = useViewPort()
    const [selectedBank, setSelectedBank] = useState<number>(0)
    const isBankVerified = watch(`bankAccounts.${selectedBank}.isVerified`)

    return (
        <Stack flex={1}>
            <Stack p={2} direction="column" gap={2}>
                <Grid container spacing={2}>
                    <FormProvider {...bankDetailsForm}>
                        <Stack
                            direction={!isMobile ? 'row' : 'column'}
                            gap={2}
                            width="100%"
                            p={2}
                            pr={isMobile ? 0 : 30}
                        >
                            <Stack direction="column" gap={2} flex={0.7}>
                                {watch('bankAccounts')?.map((bank, index) => (
                                    <Stack
                                        key={
                                            bank.id +
                                            bank.bankAccountNumber +
                                            bank.bankRegId
                                        }
                                        direction="column"
                                        gap={2}
                                        bgcolor="background.paper"
                                        borderRadius={4}
                                        p={2}
                                        maxHeight={200}
                                    >
                                        <Typography
                                            fontSize={18}
                                            fontWeight={800}
                                        >
                                            {bank.bankAccountHolder ||
                                                `Bank Account ${index + 1}`}
                                        </Typography>
                                        <Divider />
                                        <Button
                                            onClick={() =>
                                                setSelectedBank(bank.id ?? 0)
                                            }
                                            fullWidth
                                            variant="text"
                                        >
                                            ADD BANK ACCOUNT DETAILS
                                        </Button>
                                    </Stack>
                                ))}
                                <Button
                                    variant="text"
                                    color="secondary"
                                    disabled={
                                        (bankDetailsForm?.getValues(
                                            'bankAccounts'
                                        )?.length ?? 0) >
                                        maxAccounts - 1
                                    }
                                    onClick={() => {
                                        bankDetailsForm.setValue(
                                            'bankAccounts',
                                            [
                                                ...(watch('bankAccounts') ??
                                                    []),
                                                {
                                                    id: watch('bankAccounts')
                                                        ?.length,
                                                    bankAccountHolder: '',
                                                    bankAccountNumber: '',
                                                    ifscCode: '',
                                                },
                                            ]
                                        )
                                    }}
                                    sx={{
                                        border: '1px dashed',
                                        borderRadius: 0,
                                        p: 1,
                                    }}
                                >
                                    ADD ANOTHER ACCOUNT
                                </Button>

                                <Typography
                                    variant="body2"
                                    textAlign="center"
                                    mt={1}
                                >
                                    Up to {maxAccounts} accounts can be added
                                </Typography>
                            </Stack>
                            <Stack
                                direction="column"
                                gap={2}
                                bgcolor="background.paper"
                                borderRadius={4}
                                p={2}
                                height={350}
                                flex={1}
                            >
                                <Typography variant="h5">
                                    Account Details{' '}
                                </Typography>
                                <Stack direction="row" gap={1}>
                                    <TextInput
                                        key={`${selectedBank} number`}
                                        label="Bank Account Number"
                                        name={`bankAccounts.${selectedBank}.bankAccountNumber`}
                                        type="number"
                                    />
                                    <TextInput
                                        key={`${selectedBank} ifsc`}
                                        label="IFSC Code"
                                        name={`bankAccounts.${selectedBank}.ifscCode`}
                                        alphaNumericOnly
                                        uppercaseOnly
                                    />
                                </Stack>
                                <Stack
                                    direction={isMobile ? 'column' : 'row'}
                                    gap={2}
                                >
                                    {isBankVerified && (
                                        <Stack
                                            borderRadius={3}
                                            bgcolor="success.main"
                                            p={2}
                                            direction="row"
                                            flex={1}
                                            gap={2}
                                        >
                                            <Check
                                                sx={{
                                                    backgroundColor:
                                                        'success.light',
                                                    borderRadius: '100%',
                                                    color: 'background.paper',
                                                }}
                                            />
                                            <Typography>
                                                Name at bank:{' '}
                                                {watch(
                                                    `bankAccounts.${selectedBank}.bankAccountHolder`
                                                )}
                                            </Typography>
                                        </Stack>
                                    )}
                                    {(!watch(
                                        `bankAccounts.${selectedBank}.isVerified`
                                    ) ||
                                        formState.dirtyFields?.bankAccounts?.[
                                            selectedBank
                                        ]?.bankAccountNumber ||
                                        formState.dirtyFields?.bankAccounts?.[
                                            selectedBank
                                        ]?.ifscCode) && (
                                        <LoadingButton
                                            loading={
                                                agentBankAccountVerification?.isLoading
                                            }
                                            onClick={() =>
                                                handleVerifyAccount(
                                                    selectedBank
                                                )
                                            }
                                            variant={
                                                watch(
                                                    `bankAccounts.${selectedBank}.isVerified`
                                                )
                                                    ? 'outlined'
                                                    : 'contained'
                                            }
                                        >
                                            {!watch(
                                                `bankAccounts.${selectedBank}.isVerified`
                                            )
                                                ? ' VERIFY BANK A/C'
                                                : 'RETRY VERIFICATION'}
                                        </LoadingButton>
                                    )}
                                </Stack>
                                <Divider />
                                <Button
                                    onClick={() =>
                                        handleAddAgentBankAccounts(selectedBank)
                                    }
                                    sx={{ alignSelf: 'end', width: '20%' }}
                                    variant="contained"
                                    disabled={
                                        !watch(
                                            `bankAccounts.${selectedBank}.isVerified`
                                        ) ||
                                        formState.dirtyFields?.bankAccounts?.[
                                            selectedBank
                                        ]?.bankAccountNumber ||
                                        formState.dirtyFields?.bankAccounts?.[
                                            selectedBank
                                        ]?.ifscCode
                                    }
                                >
                                    Save
                                </Button>
                            </Stack>
                        </Stack>
                    </FormProvider>
                </Grid>
            </Stack>

            <ButtonContainer>
                <Button
                    onClick={onSaveAndExit}
                    variant="outlined"
                    color="secondary"
                >
                    Save And Exit
                </Button>
                <Button
                    onClick={() => handleSubmit('next')}
                    variant="contained"
                >
                    Next Step
                </Button>
            </ButtonContainer>
        </Stack>
    )
}
