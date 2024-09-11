/* eslint-disable no-nested-ternary */
import { yupResolver } from '@hookform/resolvers/yup'
import {
    ArrowDownward,
    Close,
    KeyboardArrowDownOutlined,
    KeyboardArrowUpOutlined,
    KeyboardDoubleArrowDown,
    KeyboardDoubleArrowRight,
    KeyboardDoubleArrowUp,
} from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Box,
    Button,
    Chip,
    Collapse,
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { format } from 'date-fns'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { DropDown, TextInput } from 'src/components'
import { useCountryContext, useLoginStore } from 'src/providers'
import { IAddToCartRequestMF, SystematicPlanHolding, yup } from 'src/utilities'
import { sipCancelationReason } from 'src/utilities/masters'
import { ConfirmationInProgress } from './ConfirmationInProgress'

type PlanCardProps = {
    plan: SystematicPlanHolding
    collapsible?: boolean
    handlePostToCart: (data: IAddToCartRequestMF) => void
    showConfirminProgressDialog: boolean
    setShowConfirminProgressDialog: React.Dispatch<
        React.SetStateAction<boolean>
    >
}

export const SystematicPlanCard = ({
    plan,
    collapsible = true,
    handlePostToCart,
    showConfirminProgressDialog,
    setShowConfirminProgressDialog,
}: PlanCardProps) => {
    const [showSysTerminatebtn, setShowSysTerminatebtn] = useState(false)
    const [isSIPPauseDialogOpen, setIsSIPPauseDialogOpen] = useState(false)
    const [isSIPTerminateDialogOpen, setIsSIPTerminateDialogOpen] =
        useState(false)
    const { formatCurrency } = useCountryContext()
    const theme = useTheme()
    const { customerId } = useParams()
    const navigate = useNavigate()

    const getChipIcon = (type: string) => {
        switch (type) {
            case 'SIP':
                return <KeyboardDoubleArrowUp color="secondary" />
            case 'STP':
                return <KeyboardDoubleArrowRight color="secondary" />
            case 'SWP':
                return <KeyboardDoubleArrowDown color="secondary" />
            default:
                return <KeyboardDoubleArrowUp color="secondary" />
        }
    }

    const handleCloseDialog = () => {
        setIsSIPTerminateDialogOpen(false)
        setIsSIPPauseDialogOpen(false)
    }

    return (
        <Stack
            bgcolor="background.paper"
            borderRadius={4}
            direction="column"
            justifyContent="space-between"
            p={2}
            mb={2}
        >
            <Box
                onClick={() =>
                    collapsible
                        ? navigate(
                              `/mutual-funds/details/${customerId}/${plan.bseId}/${plan.fromschemecode}/${encodeURIComponent(plan.folioNumber)}`
                          )
                        : null
                }
            >
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    gap={1}
                    mb={2}
                >
                    <Stack spacing={1}>
                        <Typography
                            lineHeight={1.5}
                            textTransform="inherit"
                            variant="overline"
                            fontWeight={
                                plan.trtype === 'STP' ? 'normal' : 'bold'
                            }
                        >
                            {plan.fromschemename}
                        </Typography>
                        {plan.trtype === 'STP' && (
                            <>
                                <ArrowDownward />
                                <Typography
                                    lineHeight={1.5}
                                    textTransform="inherit"
                                    variant="overline"
                                >
                                    {plan.toschemename}
                                </Typography>
                            </>
                        )}
                    </Stack>
                    <Box>
                        <Chip
                            icon={getChipIcon(plan.trtype)}
                            label={plan.trtype}
                            sx={{ backgroundColor: 'primary.dark' }}
                            size="small"
                        />
                    </Box>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                    <Typography variant="body1" fontSize={11}>
                        {format(
                            new Date(plan.startdate ?? new Date()),
                            'dd-MMM-yy'
                        )}
                    </Typography>
                    <Box
                        sx={{
                            flexGrow: 1,
                            height: 2,
                            backgroundColor: 'grey.500',
                        }}
                    />
                    <Typography variant="body1" fontSize={11}>
                        {format(
                            new Date(plan.enddate ?? new Date()),
                            'dd-MMM-yy'
                        )}
                    </Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between" mb={1}>
                    <Stack
                        sx={{
                            paddingLeft: 1.5,
                            borderLeft: `4px solid ${theme.palette.info.dark}`,
                        }}
                        gap={0.5}
                    >
                        <Typography variant="body1" sx={{ fontWeight: '700' }}>
                            {format(
                                new Date(plan.ceasedate ?? new Date()),
                                'dd-MMM'
                            )}
                        </Typography>
                        <Typography variant="body2" fontSize={11}>
                            Due in 12 days
                        </Typography>
                    </Stack>
                    <Stack gap={0.5}>
                        <Typography variant="body1" sx={{ fontWeight: '700' }}>
                            {formatCurrency(plan.amount)}
                        </Typography>
                        <Typography variant="body2" fontSize={11}>
                            every month
                        </Typography>
                    </Stack>
                </Stack>
            </Box>
            {plan.status === 'inprogress' ||
            plan.trtype === 'ISIP' ||
            !plan.bseregistrationno ||
            plan.bseregistrationno === '0' ? (
                <Chip
                    label="Not Available"
                    sx={{
                        backgroundColor: 'grey.500',
                        color: 'common.white',
                        mt: 1.5,
                    }}
                />
            ) : collapsible ? (
                <>
                    <Stack justifyContent="center" alignItems="center">
                        <IconButton
                            onClick={() =>
                                setShowSysTerminatebtn((prev) => !prev)
                            }
                            sx={{ alignItems: 'center', padding: 0 }}
                            aria-label="toggle collapse"
                        >
                            {showSysTerminatebtn ? (
                                <KeyboardArrowUpOutlined
                                    color="info"
                                    fontSize="large"
                                />
                            ) : (
                                <KeyboardArrowDownOutlined
                                    color="info"
                                    fontSize="large"
                                />
                            )}
                        </IconButton>
                    </Stack>
                    <Collapse in={showSysTerminatebtn}>
                        <Stack
                            direction="row"
                            spacing={2}
                            justifyContent="space-between"
                        >
                            <Button
                                variant="outlined"
                                fullWidth
                                onClick={() =>
                                    setIsSIPTerminateDialogOpen(true)
                                }
                                sx={{
                                    color: 'common.white',
                                    borderColor: 'common.white',
                                    fontSize: 14,
                                }}
                            >
                                Terminate
                            </Button>
                            {plan.trtype === 'SIP' && (
                                <Button
                                    variant="contained"
                                    onClick={() =>
                                        setIsSIPPauseDialogOpen(true)
                                    }
                                    fullWidth
                                    color="primary"
                                    sx={{ fontSize: 14 }}
                                >
                                    Pause
                                </Button>
                            )}
                        </Stack>
                    </Collapse>
                </>
            ) : (
                <Stack
                    direction="row"
                    spacing={2}
                    justifyContent="space-between"
                    mt={1}
                >
                    <Button
                        variant="outlined"
                        fullWidth
                        onClick={() => setIsSIPTerminateDialogOpen(true)}
                        sx={{
                            color: 'common.white',
                            borderColor: 'common.white',
                            fontSize: 14,
                        }}
                    >
                        Terminate
                    </Button>
                    {plan.trtype === 'SIP' && (
                        <Button
                            variant="contained"
                            onClick={() => setIsSIPPauseDialogOpen(true)}
                            fullWidth
                            color="primary"
                            sx={{ fontSize: 14 }}
                        >
                            Pause
                        </Button>
                    )}
                </Stack>
            )}

            <TerminateSPDialog
                isOpen={isSIPTerminateDialogOpen}
                onClose={handleCloseDialog}
                plan={plan}
                handlePostToCart={handlePostToCart}
                showConfirminProgressDialog={showConfirminProgressDialog}
                setShowConfirminProgressDialog={setShowConfirminProgressDialog}
            />
            <PauseSIPDialog
                isOpen={isSIPPauseDialogOpen}
                onClose={handleCloseDialog}
                plan={plan}
                handlePostToCart={handlePostToCart}
                showConfirminProgressDialog={showConfirminProgressDialog}
                setShowConfirminProgressDialog={setShowConfirminProgressDialog}
            />
        </Stack>
    )
}

type DialogProps = {
    isOpen: boolean
    onClose: () => void
    plan: SystematicPlanHolding
    handlePostToCart: (data: IAddToCartRequestMF) => void
    showConfirminProgressDialog: boolean
    setShowConfirminProgressDialog: React.Dispatch<
        React.SetStateAction<boolean>
    >
}

const TerminateSPDialog: React.FC<DialogProps> = ({
    isOpen,
    onClose,
    plan,
    handlePostToCart,
    showConfirminProgressDialog,
    setShowConfirminProgressDialog,
}) => {
    const theme = useTheme()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const { customerId } = useParams()
    const [searchParams, setSearchParams] = useSearchParams()

    const SIPForm = useForm({
        defaultValues: {
            reasonCode: '',
        },
        resolver: yupResolver(
            yup.object().shape({
                reasonCode: yup.string().required(),
                otherReason: yup
                    .string()
                    .notRequired()
                    .nullable()
                    .when('reasonCode', {
                        is: (value: string) => value === '13',
                        then: (schema) =>
                            schema.required(
                                'Select reason for Unable to Reach'
                            ),
                    }),
            })
        ),
    })

    const reasons = sipCancelationReason.find(
        (item) => item.value === SIPForm.watch('reasonCode')
    )

    const handleSystematicDialog = () => {
        if (plan.trtype === 'SIP') {
            SIPForm.handleSubmit((values) => {
                handlePostToCart({
                    bseregistrationid: plan.bseId ?? '',
                    agentId: userLoggedInData?.userid ?? '',
                    customerid: customerId ?? '',
                    type: `${plan.trtype}Cancellation`,
                    schemeCode: plan.fromschemecode ?? '',
                    orderType: 'Cancellation',
                    folionumber: plan.folioNumber ?? null,
                    registrationNumber: plan.bseregistrationno ?? '',
                    mstarid: plan.mstarid,
                    bsecode: values.reasonCode,
                    reason: values.otherReason ?? reasons?.label,
                    amount: plan.amount,
                    sipdate: plan.regdate
                        ? new Date(plan.regdate).getDate()
                        : null,
                    sipfreq: plan.frequency,
                })
            })()
        } else {
            handlePostToCart({
                bseregistrationid: plan.bseId ?? '',
                agentId: userLoggedInData?.userid ?? '',
                customerid: customerId ?? '',
                type: `${plan.trtype}Cancellation`,
                schemeCode: plan.fromschemecode ?? '',
                orderType: 'Cancellation',
                folionumber: plan.folioNumber ?? 0,
                registrationNumber: plan.bseregistrationno ?? '',
                mstarid: plan.mstarid ?? '',
                bsecode: null,
                reason: null,
                amount: plan.amount,
                sipdate: plan.regdate ? new Date(plan.regdate).getDate() : null,
                sipfreq: plan.frequency,
            })
        }
        searchParams.set('bseId', `${plan.bseId}`)
        setSearchParams(searchParams)
        // onClose()
    }

    return (
        <Dialog
            PaperProps={{
                sx: {
                    borderRadius: 2,
                },
            }}
            open={isOpen}
            onClose={onClose}
        >
            <DialogTitle>
                <Stack
                    sx={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                    }}
                >
                    <Typography variant="h5">{`Terminate ${plan.trtype}?`}</Typography>
                    <IconButton
                        onClick={onClose}
                        sx={{
                            padding: 0,
                            color: theme.palette.grey[500],
                        }}
                    >
                        <Close />
                    </IconButton>
                </Stack>
            </DialogTitle>
            <DialogContent>
                <Typography variant="body2" mb={2}>
                    No further installments will be invested.
                </Typography>
                {plan.trtype === 'SIP' && (
                    <FormProvider {...SIPForm}>
                        <DropDown
                            placeholder="Non availability of Funds"
                            options={sipCancelationReason}
                            variant="dark"
                            label="Select reason for cancellation"
                            name="reasonCode"
                        />
                        {SIPForm.watch('reasonCode') === '13' && (
                            <TextInput
                                name="otherReason"
                                label="Please specify the reason"
                                placeholder="Enter reason"
                                fullWidth
                                multiline
                                minRows={3}
                            />
                        )}
                    </FormProvider>
                )}

                <Stack mt={2} spacing={2}>
                    <LoadingButton
                        fullWidth
                        onClick={handleSystematicDialog}
                        variant="contained"
                        sx={{
                            color: 'common.white',
                            backgroundColor: theme.palette.error.main,
                        }}
                        // loading={postToCart.isLoading}
                    >
                        SEND CONFIRMATION LINK
                    </LoadingButton>
                    <Button
                        fullWidth
                        variant="contained"
                        color="primary"
                        onClick={onClose}
                    >
                        No
                    </Button>
                </Stack>
            </DialogContent>
            <ConfirmationInProgress
                isDialogOpen={showConfirminProgressDialog}
                setShowConfirminProgressDialog={setShowConfirminProgressDialog}
                plan={plan}
                ordertype="Terminate"
                onclose={onClose}
            />
        </Dialog>
    )
}

const PauseSIPDialog: React.FC<DialogProps> = ({
    isOpen,
    onClose,
    plan,
    handlePostToCart,
    showConfirminProgressDialog,
    setShowConfirminProgressDialog,
}) => {
    const theme = useTheme()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const { customerId } = useParams()
    const [searchParams, setSearchParams] = useSearchParams()

    const Form = useForm({
        defaultValues: {
            installments: 0,
        },
        resolver: yupResolver(
            yup.object().shape({
                installments: yup.number().required(),
            })
        ),
    })

    const handlePauseSIPDialog = Form.handleSubmit((values) => {
        handlePostToCart({
            bseregistrationid: plan.bseId ?? '',
            agentId: userLoggedInData?.userid ?? '',
            customerid: customerId ?? '',
            mstarid: plan.mstarid ?? '',
            // toMstarid: "string",
            type: `${plan.trtype}Pause`,
            schemeCode: plan.fromschemecode ?? '',
            orderType: 'Pause',
            folionumber: plan.folioNumber ?? null,
            registrationNumber: plan.bseregistrationno ?? '',
            noOfInstallments: values.installments ?? 0,
            amount: plan.amount,
            sipdate: plan.regdate ? new Date(plan.regdate).getDate() : null,
            sipfreq: plan.frequency,
        })
        searchParams.set('bseId', `${plan.bseId}`)
        setSearchParams(searchParams)
    })

    return (
        <Dialog
            PaperProps={{
                sx: {
                    borderRadius: 2,
                },
            }}
            open={isOpen}
            onClose={onClose}
        >
            <DialogTitle pb={0.5}>
                <Stack
                    sx={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                    }}
                >
                    <Typography variant="h5">Pause SIP?</Typography>
                    <IconButton
                        onClick={onClose}
                        sx={{
                            padding: 0,
                            color: theme.palette.grey[500],
                        }}
                    >
                        <Close />
                    </IconButton>
                </Stack>
            </DialogTitle>
            <DialogContent>
                <Typography variant="body2" mb={2}>
                    No investments for scheduled time
                </Typography>
                <FormProvider {...Form}>
                    <DropDown
                        name="installments"
                        label="Number of Installments"
                        variant="dark"
                        options={[
                            {
                                label: '01',
                                value: '01',
                            },
                            {
                                label: '02',
                                value: '02',
                            },
                            {
                                label: '03',
                                value: '03',
                            },
                        ]}
                    />
                </FormProvider>

                <Box mt={2}>
                    <Button
                        fullWidth
                        onClick={handlePauseSIPDialog}
                        variant="contained"
                        color="primary"
                    >
                        SEND CONFIRMATION LINK
                    </Button>
                </Box>
            </DialogContent>
            <ConfirmationInProgress
                isDialogOpen={showConfirminProgressDialog}
                setShowConfirminProgressDialog={setShowConfirminProgressDialog}
                plan={plan}
                ordertype="Pause"
                onclose={onClose}
            />
        </Dialog>
    )
}
