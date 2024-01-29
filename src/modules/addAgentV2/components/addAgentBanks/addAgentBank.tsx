import { Check } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Box,
    Button,
    Dialog,
    Divider,
    Grid,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { ButtonContainer, TextInput } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useAgentBoardingContext } from 'src/providers'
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
        openCongDialog,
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
        <Stack>
            <Stack minHeight="100vh" p={2} direction="column" gap={2}>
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
            <OnboardingSuccessDialog open={openCongDialog} />
        </Stack>
    )
}
interface OnboardingSuccessDialogProps {
    open: boolean
}

export const OnboardingSuccessDialog: React.FC<
    OnboardingSuccessDialogProps
> = ({ open }) => {
    const { agentDetailAPI } = useAgentBoardingContext()

    return (
        <Dialog
            fullWidth
            maxWidth="md"
            open={open}
            PaperProps={{
                style: {
                    background: '#003A4A',
                },
            }}
        >
            <OnboardingSuccessDialogStyles>
                <Box
                    height={103}
                    width={94}
                    justifyContent="center"
                    component="img"
                    src="/assets/images/logo.svg"
                />

                <Typography className="dialog-title">
                    {`Thank you for your interest & submitting the form, ${agentDetailAPI?.firstName}`}
                    !
                </Typography>

                <Typography className="dialog-bold-txt">
                    Your form has been submitted to one of our managers, You
                    will hear back from us soon.
                </Typography>

                <Typography className="dialog-txt">
                    Manager: Vikram Sharma, Mumbai | +91 8343 31 3913
                </Typography>

                <Divider className="dialog-divider" />

                <Typography className="dialog-bold-txt">
                    Stay tuned for further updates on your email and SMS.
                </Typography>

                <Button
                    variant="text"
                    className="close-item"
                    href="/agent-onboarding/logout"
                >
                    LOG OUT
                </Button>
            </OnboardingSuccessDialogStyles>
        </Dialog>
    )
}

const OnboardingSuccessDialogStyles = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(2),
    alignItems: 'center',
    padding: '100px 0',
    '.big-tick-icon': {
        padding: theme.spacing(4),
        background: theme.palette.common.lightGreen,
    },
    '.dialog-title': {
        fontSize: theme.spacing(4),
        fontWeight: 900,
        lineHeight: '40px',
        maxWidth: 500,
        textAlign: 'center',
    },
    '.dialog-bold-txt': {
        fontSize: theme.spacing(1.8),
        fontWeight: 700,
        maxWidth: 500,
        textAlign: 'center',
    },
    '.dialog-txt': {
        fontSize: theme.spacing(1.7),
        fontWeight: 400,
    },
    '.dialog-divider': {
        background: theme.palette.common.white,
        height: '1px',
        width: '100%',
        maxWidth: '500px',
        opacity: '0.3',
        marginTop: theme.spacing(2),
        marginBottom: theme.spacing(2),
    },
    '.close-item': {
        position: 'absolute',
        top: '24px',
        right: '24px',
        fontSize: '13px',
        fontWeight: 700,
        color: theme.palette.common.white,
    },
}))
