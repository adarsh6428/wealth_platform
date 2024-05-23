import { LoadingButton } from '@mui/lab'
import { Box, Button, Card, Stack, Typography, styled } from '@mui/material'
import { addYears, subDays } from 'date-fns'
import { FormProvider } from 'react-hook-form'
import { ButtonContainer, Header, LoadingAnimation } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    useCountryContext,
    useCustomerContext,
    useMFSetupFormContext,
} from 'src/providers'
import { TMandateFormSchema } from 'src/utilities'
import { AddMandateFormDialog, paymentOptions } from '.'
import { IMandateDetail, useMandateRegistration } from '..'
import { MandateRegistrationSuccess } from '../..'

export const frequencyOptions = [
    { label: 'As and When Presented', value: 'As and When Presented' },
    { label: 'Monthly', value: 'Monthly' },
    { label: 'Quarterly', value: 'Quarterly' },
    { label: 'Half Yearly', value: 'Half Yearly' },
    { label: 'Yearly', value: 'Yearly' },
]

export function MandateRegistration() {
    const { isDesktop } = useViewPort()
    const {
        mandateRegistrationForm,
        onMandateFormSubmit,
        isAddingNewBankAccount,
        setIsAddingNewBankAccount,
        bankAccountOptions,
        mandates,
        // handleAddBankAccount,
        isDetailEditable,
        setIsDetailEditable,
        addMandate,
        getMandatesFromBse,
    } = useMandateRegistration()
    const { toggleIsSetupStatusOpen } = useMFSetupFormContext()
    const { customerData } = useCustomerContext()
    const futureDate = addYears(new Date(), 40)
    const endDate = subDays(futureDate, 1)
    const resetForm = () =>
        mandateRegistrationForm.reset({
            mandatename: '',
            amount: 0,
            startdate: new Date(),
            enddate: endDate,
            mandatetype: '',
            bankAccount: '',
            bseRegisteredMandateid: null,
            mandateFormUrl: null,
            netBankingAuthUrl: null,
            signedCopyUrl: null,
            mandateSignedFormUrl: null,
        })
    return (
        <MandateFormStyled>
            <Header
                options={{
                    icon: {
                        secondary: (
                            <Box
                                component="img"
                                src="/assets/icons/encrypted_icon.svg"
                            />
                        ),
                    },
                    iconAction: {
                        primary: () => {
                            toggleIsSetupStatusOpen(true, undefined, {
                                replace: true,
                            })
                        },
                    },
                    text: {
                        title: 'Mandate Registration',
                        subtitle: customerData?.fullName,
                    },
                }}
            />
            <MandateRegistrationSuccess isPending />
            <FormProvider {...mandateRegistrationForm}>
                <Stack component="form" className="form-container">
                    <AddMandateFormDialog
                        onMandateFormSubmit={onMandateFormSubmit}
                        open={isDetailEditable}
                        onClose={() => setIsDetailEditable(false)}
                        isAddingNewBankAccount={isAddingNewBankAccount}
                        setIsAddingNewBankAccount={setIsAddingNewBankAccount}
                        bankAccountOptions={bankAccountOptions}
                        // handleAddBankAccount={handleAddBankAccount}
                        isLoading={addMandate.isLoading}
                        setIsDetailEditable={setIsDetailEditable}
                        getMandatesFromBse={getMandatesFromBse}
                        isAprroved={false}
                    />
                    <Typography pb={2} fontSize={18} fontWeight={800}>
                        Let &apos;s setup a mandate for seamless mutual fund
                        transactions.
                    </Typography>
                    <Stack>
                        <Stack>
                            {getMandatesFromBse.isLoading ? (
                                <LoadingAnimation />
                            ) : (
                                <Stack>
                                    {mandates?.map((mandate) => (
                                        <MandateCard
                                            key={mandate.mandateId}
                                            mandate={mandate}
                                            onClick={() => {
                                                if (
                                                    mandate.mandatetype.toLowerCase() ===
                                                        'x' &&
                                                    !mandate.mandateSignedFormUrl
                                                ) {
                                                    // setIsDetailEditable(true)
                                                    setIsDetailEditable(
                                                        mandate.mandateStatus.toLowerCase() !==
                                                            'approved'
                                                    )
                                                    const formValues: TMandateFormSchema =
                                                        {
                                                            mandatename:
                                                                mandate.mandatename,
                                                            amount: mandate.amount,
                                                            startdate: new Date(
                                                                mandate.startdate
                                                            ),
                                                            enddate: new Date(
                                                                mandate.enddate
                                                            ),
                                                            bankAccount:
                                                                customerData?.bankDetails
                                                                    ?.find(
                                                                        (
                                                                            bank
                                                                        ) =>
                                                                            bank.customerBankdetailsId.toString() ===
                                                                            mandate.customerBankId.toString()
                                                                    )
                                                                    ?.customerBankdetailsId.toString() ??
                                                                '',
                                                            mandatetype:
                                                                mandate.mandatetype,

                                                            bseRegisteredMandateid:
                                                                mandate.bseRegisteredMandateid,
                                                            mandateFormUrl:
                                                                mandate.mandateFormUrl,
                                                            mandateSignedFormUrl:
                                                                mandate.mandateSignedFormUrl,
                                                        }
                                                    mandateRegistrationForm.reset(
                                                        formValues
                                                    )
                                                }
                                            }}
                                        />
                                    ))}
                                </Stack>
                            )}
                        </Stack>
                    </Stack>

                    <Button
                        variant="text"
                        color="secondary"
                        sx={{
                            border: '1px dashed',
                            borderRadius: 0,
                            p: 1,
                            mt: 10,
                        }}
                        onClick={() => {
                            setIsDetailEditable(true)

                            resetForm()
                        }}
                    >
                        ADD MANDATE
                    </Button>
                </Stack>
            </FormProvider>
            <ButtonContainer noBackground={isDesktop}>
                <LoadingButton
                    fullWidth
                    variant="contained"
                    onClick={() => toggleIsSetupStatusOpen(true)}
                    loading={addMandate.isLoading}
                >
                    Save Progress
                </LoadingButton>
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

interface MandateCardProps {
    mandate: IMandateDetail
    onClick: () => void
}

const MandateCard = ({ mandate, onClick }: MandateCardProps) => {
    const { formatCurrency } = useCountryContext()
    return (
        <Card
            key={mandate.mandateId}
            className="mandateDetail-card"
            onClick={onClick}
        >
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <Typography fontSize={18} fontWeight={800}>
                    Mandate Details
                </Typography>
            </Stack>
            <Stack direction="column">
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    gap={1}
                >
                    <Typography variant="overline" textTransform="inherit">
                        Mandate Name
                    </Typography>
                    <Typography
                        variant="body2"
                        color="common.lightGreen"
                        sx={{ textAlign: 'end' }}
                    >
                        {mandate.mandatename}
                    </Typography>
                </Stack>
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    gap={1}
                >
                    <Typography variant="overline" textTransform="inherit">
                        Maximum Limit
                    </Typography>
                    <Typography
                        variant="body2"
                        color="common.lightGreen"
                        sx={{ textAlign: 'end' }}
                    >
                        {formatCurrency(mandate.amount)}
                    </Typography>
                </Stack>

                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    gap={1}
                >
                    <Typography variant="overline" textTransform="inherit">
                        Start Date
                    </Typography>
                    <Typography variant="body2" sx={{ textAlign: 'end' }}>
                        {mandate.startdate}
                    </Typography>
                </Stack>

                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    gap={1}
                >
                    <Typography variant="overline" textTransform="inherit">
                        End Date
                    </Typography>
                    <Typography variant="body2" sx={{ textAlign: 'end' }}>
                        {mandate.enddate}
                    </Typography>
                </Stack>
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    gap={1}
                >
                    <Typography variant="overline" textTransform="inherit">
                        Method
                    </Typography>
                    <Typography variant="body2" sx={{ textAlign: 'end' }}>
                        {
                            paymentOptions.find(
                                (method) => method.value === mandate.mandatetype
                            )?.label
                        }
                    </Typography>
                </Stack>
                {/* {mandate.mandatetype.toLowerCase() === 'x' && ( */}
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    gap={1}
                >
                    <Typography variant="overline" textTransform="inherit">
                        Status
                    </Typography>
                    <Typography
                        // color={
                        //     mandate.mandateSignedFormUrl
                        //         ? 'common.lightGreen'
                        //         : 'error'
                        // }
                        fontWeight={700}
                        variant="body2"
                        sx={{ textAlign: 'end' }}
                    >
                        {/* {mandate.mandateSignedFormUrl ? 'Done' : 'Pending'} */}
                        {mandate.mandateStatus}
                    </Typography>
                </Stack>
                {/* )} */}
            </Stack>
        </Card>
    )
}
