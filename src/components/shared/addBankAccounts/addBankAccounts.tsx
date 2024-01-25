import { NavigateNext } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    CircularProgress,
    Collapse,
    Dialog,
    Divider,
    FormControlLabel,
    Grid,
    IconButton,
    Radio,
    RadioGroup,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import {
    ButtonContainer,
    DropDown,
    RadioButtons,
    TextInput,
} from 'src/components'
import { useAddClientContext, useAgentBoardingContext } from 'src/providers'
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
    skipForNowAction?: () => void
    saveAndExitAction?: () => void
    onSuccessAction?: () => void
    customerId?: string
    agentId?: string
}
export const AddAccounts = ({
    maxAccounts,
    skipForNowAction,
    onSuccessAction,
    customerId,
    agentId,
    saveAndExitAction,
}: IAddBankAccountProps) => {
    const {
        bankDetailsForm,
        handleSubmit,
        onSaveAndExit,
        handleDeleteBankAccount,
        openCongDialog,
        handleVerifyAccount,
        isApiCalling,
    } = useBankAccounts({
        onSuccessAction,
        customerId,
        agentId,
        saveAndExitAction,
    })
    const [isBankDetailsExpanded, setIsBankDetailsExpanded] = useState(
        Array(maxAccounts).fill(false)
    )
    const { userType } = useAddClientContext()
    return (
        <Stack>
            <Stack minHeight="100vh" p={2} direction="column" gap={2}>
                <Grid container spacing={2}>
                    <Grid item md={8}>
                        <FormProvider {...bankDetailsForm}>
                            <RadioGroup
                                sx={{ display: 'grid', gap: 2 }}
                                value={bankDetailsForm.watch(
                                    'primaryBankAccount'
                                )}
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
                                                        : `Bank Account ${
                                                              index + 1
                                                          }`}
                                                </Typography>
                                                {bankDetailsForm.watch(
                                                    `bankAccounts.${index}.bankName`
                                                ) && (
                                                    <IconButton
                                                        sx={{ p: 0 }}
                                                        onClick={() => {
                                                            if (
                                                                bankDetailsForm.watch(
                                                                    `bankAccounts.${index}.bankRegId`
                                                                )
                                                            ) {
                                                                handleDeleteBankAccount(
                                                                    bankDetailsForm.watch(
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
                                                                  ) ===
                                                                  item.value
                                                          )
                                                          ?.label.concat(
                                                              ' Account'
                                                          )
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
                                            <Collapse
                                                in={
                                                    isBankDetailsExpanded[index]
                                                }
                                            >
                                                <Stack>
                                                    <Grid container spacing={2}>
                                                        <Grid
                                                            item
                                                            md={6}
                                                            xs={12}
                                                        >
                                                            <TextInput
                                                                name={`bankAccounts.${index}.bankName`}
                                                                label="Bank Name*"
                                                                placeholder="Enter Bank Name"
                                                                fullWidth
                                                            />
                                                        </Grid>
                                                        <Grid
                                                            item
                                                            md={6}
                                                            xs={12}
                                                        >
                                                            <DropDown
                                                                variant="dark"
                                                                options={
                                                                    accountTypeMasters
                                                                }
                                                                label="Account Type*"
                                                                name={`bankAccounts[${index}.accountType]`}
                                                                placeholder="Enter Bank Account Type"
                                                                fullWidth
                                                            />
                                                        </Grid>
                                                        <Grid
                                                            item
                                                            md={6}
                                                            xs={12}
                                                        >
                                                            <TextInput
                                                                name={`bankAccounts.${index}.bankAccountHolder`}
                                                                label="Account Holder's Name*"
                                                                placeholder="Enter Account Holder Name"
                                                                fullWidth
                                                            />
                                                        </Grid>
                                                        <Grid
                                                            item
                                                            md={6}
                                                            xs={12}
                                                        >
                                                            <TextInput
                                                                name={`bankAccounts.${index}.bankAccountNumber`}
                                                                label="Account Number*"
                                                                placeholder="Enter Account Number"
                                                                type="number"
                                                                fullWidth
                                                            />{' '}
                                                        </Grid>
                                                        <Grid
                                                            item
                                                            md={6}
                                                            xs={12}
                                                        >
                                                            <TextInput
                                                                name={`bankAccounts.${index}.micrCode`}
                                                                label="MICR Code"
                                                                placeholder="Enter MICR Code"
                                                                fullWidth
                                                            />
                                                        </Grid>
                                                        <Grid
                                                            item
                                                            md={6}
                                                            xs={12}
                                                        >
                                                            <TextInput
                                                                name={`bankAccounts.${index}.ifscCode`}
                                                                label="IFSC Code*"
                                                                placeholder="Enter IFSC Code"
                                                                uppercaseOnly
                                                                fullWidth
                                                            />
                                                        </Grid>
                                                    </Grid>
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
                                                    <Divider
                                                        sx={{ mt: 2, mb: 2 }}
                                                    />
                                                    <Typography variant="h6">
                                                        Branch&apos;s Details
                                                        (optional)
                                                    </Typography>
                                                    <Grid container spacing={1}>
                                                        <Grid
                                                            item
                                                            md={6}
                                                            xs={12}
                                                        >
                                                            <TextInput
                                                                name={`bankAccounts.${index}.bankAddress`}
                                                                label="Branch's Address"
                                                                placeholder="Enter Bank Address"
                                                                sx={{
                                                                    height: '100px',
                                                                }}
                                                                fullWidth
                                                            />
                                                        </Grid>
                                                        <Grid
                                                            item
                                                            md={6}
                                                            xs={12}
                                                        >
                                                            <TextInput
                                                                name={`bankAccounts.${index}.branchPin`}
                                                                label="Branch's PIN"
                                                                placeholder="Enter Branch PIN"
                                                                type="number"
                                                                fullWidth
                                                            />
                                                        </Grid>
                                                        <Grid
                                                            item
                                                            md={6}
                                                            xs={12}
                                                        >
                                                            <DropDown
                                                                options={
                                                                    countryMasters
                                                                }
                                                                label="Branch's Country"
                                                                name={`bankAccounts.${index}.country`}
                                                                placeholder="Enter Branch's Country"
                                                                variant="dark"
                                                                fullwidth
                                                            />
                                                        </Grid>
                                                        <Grid
                                                            item
                                                            md={6}
                                                            xs={12}
                                                        >
                                                            <DropDown
                                                                variant="dark"
                                                                options={
                                                                    stateMasters
                                                                }
                                                                label="Branch's State"
                                                                value={
                                                                    bankDetailsForm.watch(
                                                                        'primaryBankAccount'
                                                                    ) === index
                                                                }
                                                                name={`bankAccounts.${index}.state`}
                                                                placeholder="Enter Branch's State"
                                                                fullWidth
                                                            />
                                                        </Grid>
                                                        <Grid
                                                            item
                                                            md={6}
                                                            xs={12}
                                                        >
                                                            <TextInput
                                                                variant="dark"
                                                                label="Branch's City"
                                                                name={`bankAccounts.${index}.city`}
                                                                placeholder="Enter Branch's City"
                                                                textOnly
                                                            />
                                                        </Grid>
                                                        <Grid
                                                            item
                                                            md={6}
                                                            xs={12}
                                                        >
                                                            <TextInput
                                                                name={`bankAccounts.${index}.bankEmail`}
                                                                label="Branch's Email"
                                                                placeholder="Enter Branch's Email"
                                                            />
                                                        </Grid>
                                                        <Grid
                                                            item
                                                            md={12}
                                                            xs={12}
                                                        >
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
                                                        </Grid>
                                                        <Grid
                                                            item
                                                            md={12}
                                                            xs={12}
                                                        >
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
                                                        </Grid>
                                                    </Grid>

                                                    <Button
                                                        sx={{ mt: 2 }}
                                                        onClick={async () => {
                                                            const isValid =
                                                                await bankDetailsForm.trigger(
                                                                    `bankAccounts.${index}`
                                                                )
                                                            if (isValid) {
                                                                const newValues =
                                                                    [
                                                                        ...isBankDetailsExpanded,
                                                                    ]
                                                                newValues[
                                                                    index
                                                                ] = false
                                                                setIsBankDetailsExpanded(
                                                                    newValues
                                                                )
                                                            }
                                                        }}
                                                        variant="contained"
                                                        className="button123"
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
                                                                const newExpanded =
                                                                    [...p]
                                                                newExpanded[
                                                                    index
                                                                ] = true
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
                    </Grid>
                    <Grid item md={8} sm={12} textAlign="center">
                        <Button
                            variant="text"
                            color="secondary"
                            disabled={
                                (bankDetailsForm?.getValues('bankAccounts')
                                    ?.length ?? 0) >
                                maxAccounts - 1
                            }
                            onClick={() => {
                                const newId =
                                    (bankDetailsForm
                                        ?.getValues('bankAccounts')
                                        ?.at(-1)?.id ?? 0) + 1
                                bankDetailsForm.setValue('bankAccounts', [
                                    ...(bankDetailsForm?.getValues(
                                        'bankAccounts'
                                    ) ?? []),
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
                                            communicationModeMasters?.[0]
                                                ?.value,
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

                        <Typography variant="body2" textAlign="center" mt={1}>
                            Up to {maxAccounts} accounts can be added
                        </Typography>
                    </Grid>
                </Grid>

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
                    variant="outlined"
                    color="secondary"
                >
                    Save And Exit
                </Button>
                <Button
                    onClick={() => handleSubmit('next')}
                    variant="contained"
                >
                    {isApiCalling ? (
                        <CircularProgress size={20} color="secondary" />
                    ) : (
                        'Next Step'
                    )}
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
