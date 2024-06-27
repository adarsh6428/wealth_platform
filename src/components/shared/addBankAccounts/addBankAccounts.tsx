import { Check } from '@mui/icons-material'
import {
    Box,
    Button,
    CircularProgress,
    FormControlLabel,
    IconButton,
    Radio,
    RadioGroup,
    Stack,
    Typography,
} from '@mui/material'
import { FormProvider } from 'react-hook-form'
import {
    ButtonContainer,
    DropDown,
    LoadingAnimation,
    TextInput,
} from 'src/components'
import { AccountTypeMasters } from 'src/utilities/masters'
import { useBankAccounts } from './useBankAccount'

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
        isApiCalling,
        handleRadioChange,
        isFetchingBanks,
    } = useBankAccounts({
        onSuccessAction,
        customerId,
        saveAndExitAction,
    })

    const { watch } = bankDetailsForm
    return (
        <Stack>
            <Stack minHeight="100vh" p={2} direction="column" gap={2}>
                {isFetchingBanks ? (
                    <LoadingAnimation />
                ) : (
                    <Stack spacing={2}>
                        <FormProvider {...bankDetailsForm}>
                            <RadioGroup
                                sx={{ display: 'grid', gap: 2 }}
                                value={watch('primaryBankAccount')}
                                onChange={(e, v) => {
                                    handleRadioChange(Number(v))
                                }}
                            >
                                {bankDetailsForm
                                    .watch('bankAccounts')
                                    ?.map((item, index) => (
                                        <Stack
                                            p={2}
                                            borderRadius={5}
                                            direction="column"
                                            gap={0.5}
                                            key={item.id}
                                            bgcolor="background.paper"
                                        >
                                            {watch(
                                                `bankAccounts.${index}.isVerified`
                                            ) &&
                                            watch(
                                                `bankAccounts.${index}.bankRegId`
                                            ) ? (
                                                <FormControlLabel
                                                    value={index}
                                                    label={
                                                        watch(
                                                            'primaryBankAccount'
                                                        ) === index
                                                            ? 'Default'
                                                            : 'Make Default'
                                                    }
                                                    sx={{
                                                        backgroundColor:
                                                            'primary.dark',
                                                        borderRadius: 10,
                                                        width: '50%',
                                                        mt: 1,
                                                        mb: 1,
                                                        mr: 0,
                                                        ml: 0,
                                                    }}
                                                    control={
                                                        <Radio
                                                            checked={
                                                                watch(
                                                                    'primaryBankAccount'
                                                                ) === index
                                                            }
                                                            sx={{ py: 0.4 }}
                                                        />
                                                    }
                                                />
                                            ) : null}
                                            <Stack
                                                direction="row"
                                                justifyContent="space-between"
                                                alignItems="center"
                                            >
                                                <Typography
                                                    fontSize={18}
                                                    fontWeight={800}
                                                >
                                                    {`Bank Account ${index + 1}`}
                                                </Typography>
                                                {watch(
                                                    `bankAccounts.${index}.ifscCode`
                                                ) && (
                                                    <IconButton
                                                        sx={{ p: 0 }}
                                                        disabled={
                                                            watch(
                                                                'bankAccounts'
                                                            )?.length === 1 ||
                                                            watch(
                                                                'primaryBankAccount'
                                                            ) === index
                                                        }
                                                        onClick={() => {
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
                                                                        (
                                                                            _,
                                                                            i
                                                                        ) =>
                                                                            i !==
                                                                            index
                                                                    )
                                                            )
                                                        }}
                                                    >
                                                        <Box
                                                            component="img"
                                                            src="/assets/icons/deleteIcon.svg"
                                                            sx={{
                                                                opacity:
                                                                    watch(
                                                                        'bankAccounts'
                                                                    )
                                                                        ?.length ===
                                                                        1 ||
                                                                    watch(
                                                                        'primaryBankAccount'
                                                                    ) === index
                                                                        ? '0.5'
                                                                        : '1',
                                                            }}
                                                        />
                                                    </IconButton>
                                                )}
                                            </Stack>

                                            <Stack>
                                                {watch(
                                                    `bankAccounts.${index}.bankRegId`
                                                ) ? (
                                                    <Stack
                                                        direction="column"
                                                        gap={1}
                                                        pt={2}
                                                    >
                                                        <Stack
                                                            direction="row"
                                                            justifyContent="space-between"
                                                            gap={2}
                                                        >
                                                            <Typography variant="body2">
                                                                Name at bank:{' '}
                                                                <b>
                                                                    {watch(
                                                                        `bankAccounts.${index}.bankAccountHolder`
                                                                    )}
                                                                </b>
                                                            </Typography>
                                                            {watch(
                                                                `bankAccounts.${index}.isVerified`
                                                            ) && (
                                                                <Check
                                                                    sx={{
                                                                        backgroundColor:
                                                                            'common.lightGreen',
                                                                        borderRadius:
                                                                            '100%',
                                                                        color: 'background.paper',
                                                                    }}
                                                                />
                                                            )}
                                                        </Stack>
                                                        <Typography variant="body2">
                                                            Bank Name:{' '}
                                                            {watch(
                                                                `bankAccounts.${index}.bankName`
                                                            )}
                                                        </Typography>
                                                        <Typography variant="body2">
                                                            A/C: XXXX XXXX{' '}
                                                            {watch(
                                                                `bankAccounts.${index}.bankAccountNumber`
                                                            ).slice(-4)}
                                                        </Typography>
                                                        <Typography variant="body2">
                                                            IFSC:{' '}
                                                            {watch(
                                                                `bankAccounts.${index}.ifscCode`
                                                            )}
                                                        </Typography>
                                                    </Stack>
                                                ) : (
                                                    <Stack>
                                                        {/* <TextInput
                                                    name={`bankAccounts.${index}.bankAccountHolder`}
                                                    label="Account Holder's Name*"
                                                    placeholder="Enter Account Holder Name"
                                                    fullWidth
                                                    textOnly
                                                /> */}
                                                        {/* <TextInput
                                                            name={`bankAccounts.${index}.bankName`}
                                                            label="Bank Name*"
                                                            placeholder="Enter Bank Name"
                                                            uppercaseOnly
                                                        /> */}
                                                        <TextInput
                                                            name={`bankAccounts.${index}.bankAccountNumber`}
                                                            label="Account Number*"
                                                            placeholder="Enter Account Number"
                                                            type="number"
                                                            fullWidth
                                                            maxLength={20}
                                                        />
                                                        <TextInput
                                                            name={`bankAccounts.${index}.ifscCode`}
                                                            label="IFSC Code*"
                                                            placeholder="Enter IFSC Code"
                                                            uppercaseOnly
                                                            fullWidth
                                                            maxLength={11}
                                                        />
                                                        <DropDown
                                                            placeholder="Select Account Type"
                                                            variant="dark"
                                                            label="Account Type*"
                                                            options={
                                                                AccountTypeMasters
                                                            }
                                                            name={`bankAccounts.${index}.accType`}
                                                        />
                                                    </Stack>
                                                )}
                                                {!watch(
                                                    `bankAccounts.${index}.bankRegId`
                                                ) && (
                                                    <Button
                                                        sx={{
                                                            mt: 2,
                                                            fontSize:
                                                                '0.875rem',
                                                        }}
                                                        onClick={async () => {
                                                            const isValid =
                                                                await bankDetailsForm.trigger(
                                                                    `bankAccounts.${index}`
                                                                )
                                                            // if (!isValid) {1
                                                            // if (
                                                            //     !watch(
                                                            //         `bankAccounts.${index}.isVerified`
                                                            //     ) ||
                                                            //     formState
                                                            //         .dirtyFields
                                                            //         ?.bankAccounts?.[
                                                            //         index
                                                            //     ]
                                                            //         ?.bankAccountNumber ||
                                                            //     formState
                                                            //         .dirtyFields
                                                            //         ?.bankAccounts?.[
                                                            //         index
                                                            //     ]?.ifscCode
                                                            // ) {
                                                            if (!isValid) return
                                                            handleVerifyAccount(
                                                                index
                                                            )
                                                            //     return
                                                            // }
                                                            // handleSaveBank(index)
                                                            // }1
                                                        }}
                                                        variant="contained"
                                                        className="button123"
                                                    >
                                                        Fetch and Save Details
                                                    </Button>
                                                )}
                                            </Stack>
                                        </Stack>
                                    ))}
                            </RadioGroup>
                        </FormProvider>
                        <Box textAlign="center">
                            <Button
                                variant="text"
                                color="secondary"
                                disabled={
                                    (bankDetailsForm?.getValues('bankAccounts')
                                        ?.length ?? 0) >
                                        maxAccounts - 1 ||
                                    bankDetailsForm
                                        ?.getValues('bankAccounts')
                                        ?.some(
                                            (bank) => bank.bankRegId === null
                                        )
                                }
                                onClick={() => {
                                    bankDetailsForm.setValue('bankAccounts', [
                                        ...(bankDetailsForm?.getValues(
                                            'bankAccounts'
                                        ) ?? []),
                                        {
                                            id: watch('bankAccounts')?.length,
                                            bankAccountHolder: '',
                                            bankName: '',
                                            bankAccountNumber: '',
                                            ifscCode: '',
                                            isSaveDisabled: true,
                                            bankRegId: null,
                                            accType:
                                                AccountTypeMasters[0].value,
                                        },
                                    ])
                                }}
                                sx={{
                                    border: '1px dashed',
                                    borderRadius: 0,
                                    p: 1,
                                }}
                                fullWidth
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
                        </Box>
                    </Stack>
                )}
            </Stack>

            <ButtonContainer>
                <Button
                    onClick={onSaveAndExit}
                    variant="outlined"
                    color="secondary"
                    fullWidth
                    sx={{ fontSize: '0.875rem' }}
                >
                    Save And Exit
                </Button>
                <Button
                    onClick={() => handleSubmit('next')}
                    variant="contained"
                    fullWidth
                    sx={{ fontSize: '0.875rem' }}
                >
                    {isApiCalling ? (
                        <CircularProgress size={20} color="secondary" />
                    ) : (
                        'Next Step'
                    )}
                </Button>
            </ButtonContainer>
        </Stack>
    )
}
