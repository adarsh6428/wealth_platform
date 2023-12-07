import {
    Button,
    Card,
    CircularProgress,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { FormProvider } from 'react-hook-form'
import { ButtonContainer } from 'src/components'
import {
    EFundSetupSteps,
    useCountryContext,
    useCustomerContext,
    useMutualFundsContext,
} from 'src/providers'
import { AddMandateForm } from '.'
import { useMandateRegistration } from '..'
import { MandateRegistrationSuccess } from '../..'

export const frequencyOptions = [
    { label: 'As and When Presented', value: 'As and When Presented' },
    { label: 'Monthly', value: 'Monthly' },
    { label: 'Quarterly', value: 'Quarterly' },
    { label: 'Half Yearly', value: 'Half Yearly' },
    { label: 'Yearly', value: 'Yearly' },
]

export function MandateRegistration() {
    const {
        mandateRegistrationForm,
        onMandateFormSubmit,
        isAddingNewBankAccount,
        setIsAddingNewBankAccount,
        bankAccountOptions,
        mandates,
        handleAddBankAccount,
        isDetailEditable,
        setIsDetailEditable,
        addMandate,
        getMandatesFromBse,
    } = useMandateRegistration()
    const { symbol } = useCountryContext()
    const { setActiveFundSetupStep } = useMutualFundsContext()
    const { customerData } = useCustomerContext()

    return (
        <MandateFormStyled>
            <MandateRegistrationSuccess isPending />
            <Stack className="form-container">
                <FormProvider {...mandateRegistrationForm}>
                    <Typography pb={2} fontSize={18} fontWeight={800}>
                        Let &apos;s setup a mandate for seamless mutual fund
                        transactions.
                    </Typography>
                    <Stack>
                        {!isDetailEditable ? (
                            getMandatesFromBse.isLoading ? (
                                <CircularProgress
                                    color="secondary"
                                    size={40}
                                    sx={{ alignSelf: 'center' }}
                                />
                            ) : (
                                mandates.length > 0 &&
                                mandates?.map((mandate) => (
                                    <Card
                                        key={mandate.mandateId}
                                        className="mandateDetail-card"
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
                                                Mandate Details
                                            </Typography>
                                            {/* <IconButton
                                            onClick={() => {
                                                setIsDetailEditable(true)
                                                const formValues = {
                                                    name: mandate.clientName,
                                                    maxLimit: mandate.amount,
                                                    startDate:
                                                        mandate.startDate,
                                                    endDate: mandate.endDate,
                                                    bankAccount:
                                                        customerData?.bankDetails
                                                            ?.find(
                                                                (bank) =>
                                                                    bank.bankAccountNo ===
                                                                    mandate.bankAccNo
                                                            )
                                                            ?.customerBankdetailsId.toString() ??
                                                        '',
                                                    paymentMethod:
                                                        mandate.mandateType,
                                                    newAccount: null,
                                                    id: mandate.mandateId
                                                }
                                                mandateRegistrationForm.reset({
                                                    name: formValues.name,
                                                    maxLimit:
                                                        formValues.maxLimit,
                                                    startDate: new Date(
                                                        formValues.startDate
                                                    ),
                                                    endDate: new Date(
                                                        formValues.endDate
                                                    ),
                                                    bankAccount:
                                                        formValues.bankAccount,
                                                    paymentMethod:
                                                        formValues.paymentMethod,
                                                    newAccount:
                                                        formValues.newAccount,
                                                    id: formValues.id
                                                })
                                            }}
                                        >
                                            <BorderColorOutlined />
                                        </IconButton> */}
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
                                                    Mandate Name
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    color="common.lightGreen"
                                                >
                                                    {mandate.mandatename}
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
                                                    Maximum Limit
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    color="common.lightGreen"
                                                >
                                                    {symbol}{' '}
                                                    {mandate.amount.toLocaleString()}
                                                </Typography>
                                            </Stack>
                                            {/* <Stack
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
                                            {mandate.mandateType}
                                        </Typography>
                                    </Stack> */}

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
                                                    {mandate.startdate}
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
                                                    {mandate.enddate}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                    </Card>
                                ))
                            )
                        ) : (
                            <AddMandateForm
                                isAddingNewBankAccount={isAddingNewBankAccount}
                                setIsAddingNewBankAccount={
                                    setIsAddingNewBankAccount
                                }
                                bankAccountOptions={bankAccountOptions}
                                handleAddBankAccount={handleAddBankAccount}
                            />
                        )}
                    </Stack>
                </FormProvider>
                {!isDetailEditable && (
                    <Button
                        variant="text"
                        color="secondary"
                        sx={{
                            border: '1px dashed',
                            borderRadius: 0,
                            p: 1,
                            mt: 10,
                        }}
                        onClick={() => setIsDetailEditable(true)}
                    >
                        ADD MANDATE
                    </Button>
                )}
            </Stack>
            <ButtonContainer>
                <Button
                    onClick={() => {
                        setIsDetailEditable(false)
                    }}
                    fullWidth
                    variant="outlined"
                    color="secondary"
                >
                    {isDetailEditable ? 'Cancel' : 'Save and Exit'}
                </Button>
                <Button
                    fullWidth
                    variant="contained"
                    onClick={() =>
                        isDetailEditable
                            ? onMandateFormSubmit()
                            : setActiveFundSetupStep(
                                  EFundSetupSteps.fatcaRegistration
                              )
                    }
                >
                    {addMandate.isLoading ? (
                        <CircularProgress color="secondary" size={20} />
                    ) : isDetailEditable ? (
                        'Add'
                    ) : (
                        'Next Step'
                    )}
                </Button>
            </ButtonContainer>
        </MandateFormStyled>
    )
}

const MandateFormStyled = styled(Stack)(({ theme }) => ({
    minHeight: '100dvh',
    '.form-container': {
        padding: theme.spacing(2),
        '.mandateDetail-card': {
            padding: theme.spacing(2),
            display: 'flex',
            flexDirection: 'column',
            borderRadius: theme.spacing(1.5),
            minHeight: 180,
            marginTop: theme.spacing(2),
        },
    },
}))
