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
import { DropDown, TextInput } from 'src/components'
import { useCountryContext } from 'src/providers'
import { SystematicPlanHolding, yup } from 'src/utilities'
import { sipCancelationReason } from 'src/utilities/masters'

type PlanCardProps = {
    plan: SystematicPlanHolding
    collapsible?: boolean
}

export const SystematicPlanCard = ({
    plan,
    collapsible = true,
}: PlanCardProps) => {
    const [showSysTerminatebtn, setShowSysTerminatebtn] = useState(false)
    const [isSIPPauseDialogOpen, setIsSIPPauseDialogOpen] = useState(false)
    const [isSIPTerminateDialogOpen, setIsSIPTerminateDialogOpen] =
        useState(false)
    const { formatCurrency } = useCountryContext()
    const theme = useTheme()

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

    const Form = useForm({
        defaultValues: {
            installments: '',
        },
        resolver: yupResolver(
            yup.object().shape({
                installments: yup.string().required(),
            })
        ),
    })
    const handlePauseSIPDialog = Form.handleSubmit((values) => {
        console.log(values)
    })
    const handleCloseDialog = () => {
        setIsSIPTerminateDialogOpen(false)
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
                        fontWeight={plan.trtype === 'STP' ? 'normal' : 'bold'}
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
                    />
                </Box>
            </Stack>
            <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                <Typography variant="body1">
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
                <Typography variant="body1">
                    {format(new Date(plan.enddate ?? new Date()), 'dd-MMM-yy')}
                </Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between" mb={1}>
                <Stack
                    sx={{
                        paddingLeft: 1.5,
                        borderLeft: `4px solid ${theme.palette.info.dark}`,
                    }}
                >
                    <Typography variant="body1">
                        {format(
                            new Date(plan.ceasedate ?? new Date()),
                            'dd-MMM'
                        )}
                    </Typography>
                    <Typography variant="body1">Due in 12 days</Typography>
                </Stack>
                <Stack>
                    <Typography variant="overline">
                        {formatCurrency(plan.amount)}
                    </Typography>
                    <Typography variant="h2" fontSize={11}>
                        every month
                    </Typography>
                </Stack>
            </Stack>
            {collapsible ? (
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
                >
                    <Button
                        variant="outlined"
                        fullWidth
                        onClick={() => setIsSIPTerminateDialogOpen(true)}
                        sx={{
                            color: 'common.white',
                            borderColor: 'common.white',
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
                        >
                            Pause
                        </Button>
                    )}
                </Stack>
            )}

            <Dialog
                PaperProps={{
                    sx: {
                        borderRadius: 2,
                    },
                }}
                open={isSIPPauseDialogOpen}
                onClose={() => setIsSIPPauseDialogOpen(false)}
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
                            onClick={() => setIsSIPPauseDialogOpen(false)}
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
            </Dialog>
            <TerminateSIPDialog
                isOpen={isSIPTerminateDialogOpen}
                onClose={handleCloseDialog}
                trtype={plan.trtype}
            />
        </Stack>
    )
}

type TerminateSIPDialogProps = {
    isOpen: boolean
    onClose: () => void
    trtype: string
}

const TerminateSIPDialog: React.FC<TerminateSIPDialogProps> = ({
    isOpen,
    onClose,
    trtype,
}) => {
    const theme = useTheme()
    const SIPForm = useForm({
        defaultValues: {
            reason: '',
        },
        resolver: yupResolver(
            yup.object().shape({
                reason: yup.string().required(),
                otherReason: yup
                    .string()
                    .notRequired()
                    .nullable()
                    .when('reason', {
                        is: (value: string) => value === '13',
                        then: (schema) =>
                            schema.required(
                                'Select reason for Unable to Reach'
                            ),
                    }),
            })
        ),
    })

    const handleSystematicDialog = SIPForm.handleSubmit((values) => {
        console.log(values)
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
            <DialogTitle>
                <Stack
                    sx={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                    }}
                >
                    <Typography variant="h5">{`Terminate ${trtype}?`}</Typography>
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
                {trtype === 'SIP' && (
                    <FormProvider {...SIPForm}>
                        <DropDown
                            placeholder="Non availability of Funds"
                            options={sipCancelationReason}
                            variant="dark"
                            label="Select reason for cancellation"
                            name="reason"
                        />
                        {SIPForm.watch('reason') === '13' && (
                            <TextInput
                                name="otherReason"
                                label="Please specify the reason"
                                placeholder="Enter reason"
                                fullWidth
                                multiline
                                minRows={4}
                            />
                        )}
                    </FormProvider>
                )}

                <Stack mt={2} spacing={2}>
                    <Button
                        fullWidth
                        onClick={handleSystematicDialog}
                        variant="contained"
                        sx={{
                            color: 'common.white',
                            backgroundColor: theme.palette.error.main,
                        }}
                    >
                        SEND CONFIRMATION LINK
                    </Button>
                    <Button
                        fullWidth
                        // onClick={handleDialog} // Add your handler function here
                        variant="contained"
                        color="primary"
                        onClick={onClose}
                    >
                        No
                    </Button>
                </Stack>
            </DialogContent>
        </Dialog>
    )
}
