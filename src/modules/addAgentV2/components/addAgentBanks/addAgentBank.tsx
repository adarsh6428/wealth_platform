import { Check, Edit } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Box,
    Button,
    Divider,
    FormControlLabel,
    Grid,
    IconButton,
    Radio,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { ButtonContainer, TextInput } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useBankAccounts } from '../../hooks/useBankAccount'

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
    const [selectedBankIndex, setSelectedBankIndex] = useState<number>(0)

    const {
        bankDetailsForm,
        handleSubmit,
        onSaveAndExit,
        handleVerifyAccount,
        handleDeleteBankAccount,
        agentBankAccountVerification,
        handleAddAgentBankAccounts,
        updateBankAccount,
        addAgentBankAccounts,
    } = useBankAccounts({
        onSuccessAction,
        customerId,
        saveAndExitAction,
        setSelectedBankIndex,
    })

    const { watch, formState } = bankDetailsForm
    const { isMobile } = useViewPort()
    const isBankVerified = watch(`bankAccounts.${selectedBankIndex}.isVerified`)
    const theme = useTheme()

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
                            pr={isMobile ? 0 : 15}
                        >
                            <Stack direction="column" gap={2} flex={0.6}>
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
                                        sx={{
                                            border:
                                                index === selectedBankIndex
                                                    ? `1px solid ${theme.palette.info.main}`
                                                    : '',
                                        }}
                                        onClick={() => {
                                            setSelectedBankIndex(bank.id ?? 0)
                                        }}
                                    >
                                        <Stack
                                            flexDirection="row"
                                            justifyContent="space-between"
                                        >
                                            <FormControlLabel
                                                label="Default Account"
                                                sx={{
                                                    opacity:
                                                        bankDetailsForm.watch(
                                                            'primaryBankAccount'
                                                        ) === index
                                                            ? '1'
                                                            : '0.3',
                                                }}
                                                control={
                                                    <Radio
                                                        name={`bankAccounts.${index}.isPrimary`}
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

                                            <IconButton
                                                disabled={
                                                    watch('bankAccounts')
                                                        ?.length === 1 ||
                                                    bankDetailsForm.watch(
                                                        'primaryBankAccount'
                                                    ) === index
                                                }
                                            >
                                                <Box
                                                    component="img"
                                                    src="/assets/icons/deleteIcon.svg"
                                                    sx={{
                                                        opacity:
                                                            watch(
                                                                'bankAccounts'
                                                            )?.length === 1 ||
                                                            bankDetailsForm.watch(
                                                                'primaryBankAccount'
                                                            ) === index
                                                                ? '0.5'
                                                                : '1',
                                                    }}
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        if (
                                                            index <=
                                                            selectedBankIndex
                                                        ) {
                                                            setSelectedBankIndex(
                                                                selectedBankIndex -
                                                                    1
                                                            )
                                                        }
                                                        if (
                                                            watch(
                                                                `bankAccounts.${index}.bankRegId`
                                                            )
                                                        ) {
                                                            handleDeleteBankAccount(
                                                                watch(
                                                                    `bankAccounts.${index}.bankRegId`
                                                                ) ?? ''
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
                                                                        i !==
                                                                        index
                                                                )
                                                        )
                                                    }}
                                                />
                                            </IconButton>
                                        </Stack>
                                        <Typography
                                            fontSize={16}
                                            fontWeight={700}
                                        >
                                            {bank.bankAccountHolder ||
                                                `Add New Bank Account`}
                                        </Typography>
                                    </Stack>
                                ))}
                                <Button
                                    variant="text"
                                    color="secondary"
                                    disabled={
                                        (bankDetailsForm?.getValues(
                                            'bankAccounts'
                                        )?.length ?? 0) >
                                            maxAccounts - 1 ||
                                        bankDetailsForm
                                            ?.getValues('bankAccounts')
                                            ?.some(
                                                (bank) =>
                                                    bank.bankRegId === null
                                            )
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
                                                    bankName: '',
                                                    isSaveDisabled: true,
                                                    bankRegId: null,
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
                                height="fit-content"
                                flex={1}
                            >
                                <Stack
                                    flexDirection="row"
                                    justifyContent="space-between"
                                >
                                    <Typography variant="h5">
                                        Account Details
                                    </Typography>
                                    {isBankVerified && (
                                        <IconButton
                                            onClick={() => {
                                                bankDetailsForm?.setValue(
                                                    `bankAccounts.${selectedBankIndex}.isVerified`,
                                                    false
                                                )
                                            }}
                                        >
                                            <Edit />
                                        </IconButton>
                                    )}
                                </Stack>
                                <Grid
                                    container
                                    spacing={2}
                                    sx={{ marginTop: 1 }}
                                >
                                    <Grid item xs={12} md={6}>
                                        <TextInput
                                            key={`${selectedBankIndex} number`}
                                            label="Bank Account Number *"
                                            name={`bankAccounts.${selectedBankIndex}.bankAccountNumber`}
                                            type="number"
                                            autoComplete="off"
                                            disabled={isBankVerified}
                                            maxLength={12}
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <TextInput
                                            key={`${selectedBankIndex} ifsc`}
                                            label="IFSC Code *"
                                            name={`bankAccounts.${selectedBankIndex}.ifscCode`}
                                            alphaNumericOnly
                                            uppercaseOnly
                                            maxLength={11}
                                            autoComplete="off"
                                            disabled={isBankVerified}
                                        />
                                    </Grid>
                                    {/* <Grid item xs={12} md={6}>
                                        <TextInput
                                            key={`${selectedBankIndex} bankName`}
                                            label="Bank Name *"
                                            name={`bankAccounts.${selectedBankIndex}.bankName`}
                                            autoComplete="off"
                                            disabled={isBankVerified}
                                        />
                                    </Grid> */}
                                </Grid>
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
                                                    `bankAccounts.${selectedBankIndex}.bankAccountHolder`
                                                )}
                                            </Typography>
                                        </Stack>
                                    )}
                                    {(formState.dirtyFields?.bankAccounts?.[
                                        selectedBankIndex
                                    ]?.bankAccountNumber ||
                                        formState.dirtyFields?.bankAccounts?.[
                                            selectedBankIndex
                                        ]?.ifscCode) && (
                                        <LoadingButton
                                            loading={
                                                agentBankAccountVerification?.isLoading
                                            }
                                            onClick={() =>
                                                handleVerifyAccount(
                                                    selectedBankIndex
                                                )
                                            }
                                            variant={
                                                watch(
                                                    `bankAccounts.${selectedBankIndex}.isVerified`
                                                )
                                                    ? 'outlined'
                                                    : 'contained'
                                            }
                                        >
                                            {!watch(
                                                `bankAccounts.${selectedBankIndex}.isVerified`
                                            )
                                                ? ' VERIFY BANK A/C'
                                                : 'RETRY VERIFICATION'}
                                        </LoadingButton>
                                    )}
                                </Stack>
                                <Divider />
                                <LoadingButton
                                    loading={
                                        updateBankAccount.isLoading ||
                                        addAgentBankAccounts?.isLoading
                                    }
                                    onClick={() =>
                                        handleAddAgentBankAccounts(
                                            selectedBankIndex,
                                            watch(
                                                `bankAccounts.${selectedBankIndex}.bankRegId`
                                            )
                                        )
                                    }
                                    sx={{ alignSelf: 'end', width: '20%' }}
                                    variant="contained"
                                    disabled={
                                        watch(
                                            `bankAccounts.${selectedBankIndex}.isSaveDisabled`
                                        ) ||
                                        formState.dirtyFields?.bankAccounts?.[
                                            selectedBankIndex
                                        ]?.bankAccountNumber ||
                                        formState.dirtyFields?.bankAccounts?.[
                                            selectedBankIndex
                                        ]?.ifscCode
                                    }
                                >
                                    Save
                                </LoadingButton>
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
                    disabled={
                        (bankDetailsForm?.getValues('bankAccounts')?.length ??
                            0) === 0
                    }
                >
                    Next Step
                </Button>
            </ButtonContainer>
        </Stack>
    )
}
