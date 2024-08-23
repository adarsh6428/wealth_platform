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
import { DropDown } from 'src/components'
import { useCountryContext } from 'src/providers'
import { yup } from 'src/utilities'

type PlanCardProps = {
    plan: {
        id: number
        fromschemename: string
        toschemename: string | null
        amount: number
        orderDate?: string
        startdate?: string
        enddate?: string
        trtype: string
    }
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

    return (
        <>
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
                    >
                        <Typography variant="body1">
                            {format(
                                new Date(plan.orderDate ?? new Date()),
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
            </Stack>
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
            <Dialog
                PaperProps={{
                    sx: {
                        borderRadius: 2,
                    },
                }}
                open={isSIPTerminateDialogOpen}
                onClose={() => setIsSIPTerminateDialogOpen(false)}
            >
                <DialogTitle>
                    <Stack
                        sx={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                        }}
                    >
                        <Typography variant="h5">Terminate SIP?</Typography>
                        <IconButton
                            onClick={() => setIsSIPTerminateDialogOpen(false)}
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
                        No further instalments will be invested
                    </Typography>
                    <Stack mt={2} spacing={2}>
                        <Button
                            fullWidth
                            // onClick={handleDialog}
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
                            // onClick={handleDialog}
                            variant="contained"
                            color="primary"
                        >
                            No
                        </Button>
                    </Stack>
                </DialogContent>
            </Dialog>
        </>
    )
}
