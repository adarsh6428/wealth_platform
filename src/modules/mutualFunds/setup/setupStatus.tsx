/* eslint-disable no-nested-ternary */
import { CheckCircle, Close } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    CardActionArea,
    Chip,
    Dialog,
    Fab,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { addYears, subDays } from 'date-fns'
import { Fragment, useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ButtonContainer, DarkPaper, Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    useCountryContext,
    useCustomerContext,
    useGlobalContext,
} from 'src/providers'
import {
    EFundSetupSteps,
    fundStepStatusParam,
    useMFSetupFormContext,
} from 'src/providers/mutualFunds'
import { TMandateFormSchema } from 'src/utilities'
import { AddMandateFormDialog } from './components'
import { useMandateRegistration } from './hooks'

const getColor = (type: string) => {
    const colorMap = {
        error: 'error.main',
        success: 'success.light',
        warning: 'warning.light',
    }
    return colorMap[type as keyof typeof colorMap] ?? colorMap.error
}

interface IProps {}
export const MutualFundsSetupStatus: React.FC<IProps> = () => {
    const { customerData } = useCustomerContext()
    const { formatCurrency } = useCountryContext()
    const [searchParams] = useSearchParams()
    const isFundSetupStatusOpen = searchParams.get('stat') !== 'false'
    const {
        setActiveFundSetupStep,
        bseClientDetails,
        jointAccountHolderDetails,
        minorDetails,
        setOpenNomineeAuthentication,
    } = useMFSetupFormContext()
    const navigate = useNavigate()
    const { isMobile } = useViewPort()
    const [searchParam] = useSearchParams()
    const { confirmBeforeAction } = useGlobalContext()
    const goalId = searchParam.get('goalId')
    const fundId = searchParam.get('fundId')

    const handleClose = () => {
        confirmBeforeAction(
            () => {
                navigate('/', { replace: true })
            },
            {
                title: 'Exit Mutual Fund Setup',
                description: 'Are you sure you want to exit Mutual Fund Setup?',
                confirmText: 'Proceed Home',
                cancelText: 'Cancel',
            }
        )
    }

    const users = [
        customerData,
        minorDetails,
        ...(jointAccountHolderDetails ?? []),
    ]

    const fatcaEligibleUsers = users.filter((user) =>
        bseClientDetails?.eligibleFatcaDeclarationCustomerIds?.includes(
            user?.customerId ?? ''
        )
    )

    const fatcaDescription = (
        bseClientDetails?.isFatcDeclarationDone ? fatcaEligibleUsers : []
    ).map(
        (user) =>
            `${user?.fullName} ${
                customerData?.customerId === user?.customerId
                    ? '(First Holder)'
                    : ''
            }`
    )

    // const mandateDescription =
    //     !bseClientDetails?.isMandateRegistrationDone ||
    //     !bseClientDetails.mandataregistrations.length
    //         ? []
    //         : [
    //               `Up to ${formatCurrency(
    //                   bseClientDetails?.mandataregistrations?.[0]?.amount ?? 0
    //               )}`,
    //               'As and when presented',
    //               `From ${
    //                   customerData?.bankDetails.find(
    //                       (bank) =>
    //                           bank.customerBankdetailsId.toString() ===
    //                           bseClientDetails?.mandataregistrations?.[0]
    //                               ?.customerBankId
    //                   )?.bankName ?? 'bank'
    //               }  ${
    //                   customerData?.bankDetails
    //                       .find(
    //                           (bank) =>
    //                               bank.customerBankdetailsId.toString() ===
    //                               bseClientDetails?.mandataregistrations?.[0]
    //                                   ?.customerBankId
    //                       )
    //                       ?.bankAccountNo?.slice(-4) ?? '0000'
    //               }`,
    //           ]

    const setupSteps = {
        [EFundSetupSteps.accountSetup]: {
            title: 'Investing Account Details',
            description: bseClientDetails?.investingFor
                ? [customerData?.fullName]
                : [],
            disabled: false,
            hidden: false,
            value: EFundSetupSteps.accountSetup,
            showChipsandAllowRedirection:
                !bseClientDetails || bseClientDetails?.isElogAuthentication,
            onClick: () => {
                if (
                    bseClientDetails &&
                    !bseClientDetails?.isElogAuthentication
                ) {
                    return
                }

                const editAcc = !bseClientDetails?.investingFor
                    ? 'true'
                    : 'false'

                setActiveFundSetupStep(EFundSetupSteps.accountSetup, {
                    editAcc,
                    [fundStepStatusParam]: 'false',
                })
            },
            status: {
                type: !bseClientDetails?.investingFor
                    ? 'error'
                    : bseClientDetails?.isCustomerAuthenticated
                      ? 'success'
                      : 'warning',
                message: !bseClientDetails?.investingFor
                    ? 'Pending'
                    : bseClientDetails?.isCustomerAuthenticated
                      ? 'Verified'
                      : 'Authentication Pending',
            },
        },
        [EFundSetupSteps.nomineeDetails]: {
            title: 'Nominee Details',
            description: bseClientDetails?.nominees.map(
                (item) =>
                    `${item.nomineeName} (${item.relationshipwithcustomer})`
            ),
            disabled: !bseClientDetails?.investingFor,
            hidden: bseClientDetails?.investingFor.toLowerCase() === 'minor',
            value: EFundSetupSteps.nomineeDetails,
            showChipsandAllowRedirection: true,
            onClick: () => {
                setActiveFundSetupStep(EFundSetupSteps.nomineeDetails, {
                    [fundStepStatusParam]: 'false',
                })
                if (bseClientDetails?.isClientAuthenticated) {
                    setOpenNomineeAuthentication(true)
                    return
                }
                setOpenNomineeAuthentication(false)
            },
            status: {
                type: !bseClientDetails?.nominees.length
                    ? 'error'
                    : !bseClientDetails?.isNomineeAuthenticated
                      ? 'warning'
                      : 'success',
                message: !bseClientDetails?.nominees.length
                    ? 'Pending'
                    : !bseClientDetails?.isNomineeAuthenticated
                      ? 'Authentication Pending'
                      : 'Verified',
            },
        },
        [EFundSetupSteps.fatcaRegistration]: {
            title: 'FATCA Declaration',
            disabled: !bseClientDetails?.isCustomerAuthenticated,
            //  ||
            // (bseClientDetails.investingFor.toLowerCase() !== 'minor' &&
            //     !bseClientDetails.isNomineeAuthenticated),
            hidden: false,
            value: EFundSetupSteps.fatcaRegistration,
            description: fatcaDescription,
            showChipsandAllowRedirection: true,
            onClick: () => {
                setActiveFundSetupStep(EFundSetupSteps.fatcaRegistration, {
                    [fundStepStatusParam]: 'false',
                })
            },
            status: {
                type: !bseClientDetails?.isFatcDeclarationDone
                    ? 'error'
                    : 'success',
                message: !bseClientDetails?.isFatcDeclarationDone
                    ? 'Pending'
                    : 'Completed',
            },
        },
        // [EFundSetupSteps.mandateRegistration]: {
        //     title: 'Mandate Registration',
        //     disabled: !bseClientDetails?.isCustomerAuthenticated,
        //     // ||
        //     // (bseClientDetails.investingFor.toLowerCase() !== 'minor' &&
        //     //     !bseClientDetails.isNomineeAuthenticated),
        //     value: EFundSetupSteps.mandateRegistration,
        //     hidden: false,
        //     description: mandateDescription,
        //     onClick: () => {
        //         setActiveFundSetupStep(EFundSetupSteps.mandateRegistration, {
        //             [fundStepStatusParam]: 'false',
        //         })
        //     },
        //     status: {
        //         type: !bseClientDetails?.isMandateRegistrationDone
        //             ? 'error'
        //             : 'success',
        //         message: !bseClientDetails?.isMandateRegistrationDone
        //             ? 'Pending'
        //             : 'Completed',
        //     },
        // },
    }

    const isBSERegistrationComplete =
        bseClientDetails?.isCustomerAuthenticated &&
        bseClientDetails.isNomineeAuthenticated &&
        bseClientDetails?.isFatcDeclarationDone &&
        bseClientDetails?.isMandateRegistrationDone

    const navLink = fundId
        ? `/${customerData?.customerId}/mutual-funds${
              goalId ? `/${goalId}` : ''
          }/${fundId}/invest?bseId=${bseClientDetails?.bseRegistrationId}`
        : `/${customerData?.customerId}/mutual-funds/cart/${bseClientDetails?.bseRegistrationId}`

    return (
        <Dialog
            open={isFundSetupStatusOpen}
            fullScreen={isMobile}
            PaperComponent={DarkPaper}
        >
            <Header
                centerAligned={false}
                disableBack
                options={{
                    icon: {
                        secondary: <Close />,
                    },
                    text: {
                        title: 'Mutual Fund Setup',
                        subtitle: customerData?.fullName,
                    },
                    iconAction: {
                        secondary: () => {
                            handleClose()
                        },
                    },
                }}
            />
            <Stack p={2} direction="column" gap={2}>
                <Typography variant="h5" fontWeight={800}>
                    Before first Mutual Fund purchase, following 4 steps are to
                    be completed ...
                </Typography>

                {Object.entries(setupSteps)
                    .filter(([_, step]) => !step.hidden)
                    .map(([key, step], index) => (
                        <Fragment key={key}>
                            {key === EFundSetupSteps.fatcaRegistration && (
                                <Typography variant="body2" fontWeight={700}>
                                    Post completion of step 1 and 2 ↓
                                </Typography>
                            )}
                            <Card
                                sx={{
                                    borderRadius: 4,
                                    opacity: step.disabled ? 0.5 : 1,
                                    // border:
                                    //     step.value === activeFundSetupStep
                                    //         ? '1px solid'
                                    //         : 'none',
                                    borderColor: 'info.light',
                                }}
                            >
                                <CardActionArea
                                    disabled={step.disabled}
                                    onClick={step.onClick}
                                >
                                    <Stack gap={2} p={2}>
                                        <Stack
                                            direction="row"
                                            gap={2}
                                            alignItems="center"
                                            justifyContent="space-between"
                                        >
                                            <Fab
                                                sx={{
                                                    zIndex: 0,
                                                    backgroundColor:
                                                        step.status.type ===
                                                        'error'
                                                            ? 'info.dark'
                                                            : 'success.light',

                                                    height: 40,
                                                    width: 40,
                                                }}
                                            >
                                                {step.status.type ===
                                                'error' ? (
                                                    <Typography
                                                        variant="h6"
                                                        fontWeight={800}
                                                    >
                                                        {index + 1}
                                                    </Typography>
                                                ) : (
                                                    <CheckCircle />
                                                )}
                                            </Fab>

                                            {step.showChipsandAllowRedirection && (
                                                <Chip
                                                    size="small"
                                                    sx={{
                                                        bgcolor: getColor(
                                                            step.status.type
                                                        ),
                                                    }}
                                                    label={
                                                        <Typography
                                                            variant="caption"
                                                            fontWeight={700}
                                                            textTransform="uppercase"
                                                        >
                                                            {
                                                                step.status
                                                                    .message
                                                            }
                                                        </Typography>
                                                    }
                                                />
                                            )}
                                        </Stack>
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                        >
                                            <Typography
                                                variant="h6"
                                                fontSize={18}
                                            >
                                                {step.title}
                                            </Typography>

                                            {step.showChipsandAllowRedirection && (
                                                <IconButton
                                                    sx={{
                                                        p: 0,
                                                    }}
                                                    aria-label="mfs-icon"
                                                >
                                                    <Box
                                                        component="img"
                                                        src="/assets/icons/arrow_right_alt.svg"
                                                        alt="arrow_right_alt"
                                                    />
                                                </IconButton>
                                            )}
                                        </Stack>
                                        {!!step.description?.length && (
                                            <Stack gap={1}>
                                                {step.description.map(
                                                    (item) => (
                                                        <Typography
                                                            key={item}
                                                            variant="body2"
                                                        >
                                                            {item}
                                                        </Typography>
                                                    )
                                                )}
                                            </Stack>
                                        )}
                                    </Stack>
                                </CardActionArea>
                            </Card>
                        </Fragment>
                    ))}
                <MandateRegistrationStatus />
            </Stack>
            {isBSERegistrationComplete && (
                <ButtonContainer>
                    <Button href={navLink} fullWidth>
                        Purchase Funds
                    </Button>
                </ButtonContainer>
            )}
        </Dialog>
    )
}
const MandateRegistrationStatus = () => {
    const { customerData } = useCustomerContext()
    const { formatCurrency } = useCountryContext()
    const { bseClientDetails, setActiveFundSetupStep } = useMFSetupFormContext()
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
    const filterMandates = mandates.map((mandate) => ({
        ...mandate,
        description: [
            `Up to ${formatCurrency(mandate?.amount ?? 0)} | As and when presented`,
            `From ${
                customerData?.bankDetails.find(
                    (bank) =>
                        bank.customerBankdetailsId === mandate?.customerBankId
                )?.bankName ?? 'bank'
            }  ${
                customerData?.bankDetails
                    .find(
                        (bank) =>
                            bank.customerBankdetailsId ===
                            mandate?.customerBankId
                    )
                    ?.bankAccountNo?.slice(-4) ?? '0000'
            }`,
        ],
    }))
    const [checkAprroval, setCheckAprroval] = useState(false)
    return (
        <Stack
            gap={2}
            sx={{
                opacity: !bseClientDetails?.isCustomerAuthenticated ? 0.5 : 1,
            }}
        >
            <Typography variant="h5">Mandate Registrations</Typography>
            <Button
                // disabled={!bseClientDetails?.isCustomerAuthenticated}
                fullWidth
                // onClick={() =>
                //     setActiveFundSetupStep(
                //         EFundSetupSteps.mandateRegistration,
                //         {
                //             [fundStepStatusParam]: 'false',
                //         }
                //     )
                // }
                onClick={() => {
                    setIsDetailEditable(true)
                    resetForm()
                }}
            >
                Add Mandate
            </Button>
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
                        isApproved={checkAprroval}
                    />
                </Stack>
            </FormProvider>
            <Stack gap={1}>
                {filterMandates
                    ?.sort((a, b) =>
                        a.mandateStatus.toUpperCase() === 'APPROVED' ? -1 : 1
                    )
                    .map((mandate, index) => (
                        <Card
                            key={mandate.mandateId}
                            sx={{
                                borderRadius: 4,
                                // opacity: !bseClientDetails?.isCustomerAuthenticated
                                //     ? 0.5
                                //     : 1,
                                border:
                                    mandate?.mandateStatus?.toUpperCase() !==
                                    'APPROVED'
                                        ? '1px solid'
                                        : 'none',
                                borderColor: 'info.light',
                            }}
                        >
                            <CardActionArea
                                onClick={() => {
                                    setCheckAprroval(
                                        mandate?.mandateStatus?.toUpperCase() ===
                                            'APPROVED'
                                    )
                                    setIsDetailEditable(true)

                                    const formValues: TMandateFormSchema = {
                                        mandatename: mandate.mandatename,
                                        amount: mandate.amount,

                                        // startdate: new Date(
                                        //     mandate.startdate
                                        // ),

                                        startdate:
                                            mandate?.mandateStatus?.toUpperCase() ===
                                                'APPROVED' ||
                                            mandate?.mandateFormUrl
                                                ? new Date(mandate.startdate)
                                                : new Date(),

                                        enddate: new Date(mandate.enddate),
                                        bankAccount:
                                            customerData?.bankDetails
                                                ?.find(
                                                    (bank) =>
                                                        bank.customerBankdetailsId.toString() ===
                                                        mandate.customerBankId.toString()
                                                )
                                                ?.customerBankdetailsId.toString() ??
                                            '',
                                        mandatetype: mandate.mandatetype,

                                        bseRegisteredMandateid:
                                            mandate.bseRegisteredMandateid,
                                        mandateFormUrl: mandate.mandateFormUrl,
                                        mandateSignedFormUrl:
                                            mandate.mandateSignedFormUrl,
                                    }
                                    mandateRegistrationForm.reset(formValues)
                                }}
                            >
                                <Stack gap={2} p={2}>
                                    <Stack
                                        direction="row"
                                        gap={2}
                                        alignItems="center"
                                        justifyContent="space-between"
                                    >
                                        <Fab
                                            sx={{
                                                zIndex: 0,
                                                backgroundColor:
                                                    mandate?.mandateStatus?.toUpperCase() !==
                                                    'APPROVED'
                                                        ? 'info.dark'
                                                        : 'success.light',

                                                height: 40,
                                                width: 40,
                                            }}
                                        >
                                            {mandate?.mandateStatus?.toUpperCase() !==
                                            'APPROVED' ? (
                                                <Typography
                                                    variant="h6"
                                                    fontWeight={800}
                                                >
                                                    {index + 1}
                                                </Typography>
                                            ) : (
                                                <CheckCircle />
                                            )}
                                        </Fab>
                                        <Chip
                                            size="small"
                                            sx={{
                                                bgcolor: getColor(
                                                    mandate?.mandateStatus?.toUpperCase() ===
                                                        'APPROVED'
                                                        ? 'success'
                                                        : 'error'
                                                ),
                                            }}
                                            label={
                                                <Typography
                                                    variant="caption"
                                                    fontWeight={700}
                                                    textTransform="uppercase"
                                                >
                                                    {mandate?.mandateStatus?.toUpperCase() ===
                                                    'APPROVED'
                                                        ? 'Completed'
                                                        : 'Pending'}
                                                </Typography>
                                            }
                                        />
                                    </Stack>
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography
                                            variant="h6"
                                            fontSize={18}
                                            textTransform="capitalize"
                                        >
                                            {mandate.mandatename}
                                        </Typography>
                                        <IconButton sx={{ p: 0 }}>
                                            <Box
                                                component="img"
                                                src="/assets/icons/arrow_right_alt.svg"
                                            />
                                        </IconButton>
                                    </Stack>
                                    {mandate?.mandateStatus?.toUpperCase() ===
                                        'APPROVED' && (
                                        <Stack gap={1}>
                                            {mandate?.description.map(
                                                (item) => (
                                                    <Typography
                                                        key={item}
                                                        variant="body2"
                                                    >
                                                        {item}
                                                    </Typography>
                                                )
                                            )}
                                        </Stack>
                                    )}
                                </Stack>
                            </CardActionArea>
                        </Card>
                    ))}
            </Stack>
        </Stack>
    )
}
