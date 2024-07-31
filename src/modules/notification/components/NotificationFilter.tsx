import { Close } from '@mui/icons-material'
import {
    Box,
    Button,
    DialogTitle,
    Drawer,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { differenceInDays, format, startOfDay, subMonths } from 'date-fns'
import { SetStateAction } from 'react'
import { FieldValues, FormProvider, UseFormReturn } from 'react-hook-form'
import { DateInput, DropDown, PLACEHOLDER_VALUE } from 'src/components'
import { iNotificationMaster, iNotificationPayload } from 'src/utilities'

export const NotificationFilter = ({
    open,
    setFilterDialogOpen,
    setNotificationData,
    notificationsMaster,
    form,
}: {
    open: boolean
    setFilterDialogOpen: React.Dispatch<SetStateAction<boolean>>
    setNotificationData: React.Dispatch<SetStateAction<iNotificationPayload>>
    notificationsMaster: iNotificationMaster[]
    form: UseFormReturn<FieldValues, unknown, undefined>
}) => {
    const applyFilterHandler = form.handleSubmit((values) => {
        setNotificationData((prev) => ({
            ...prev,
            notificationCode:
                values.notificationType !== PLACEHOLDER_VALUE
                    ? values.notificationType
                    : null,
            fromDate: values?.fromDate
                ? format(new Date(values.fromDate ?? 0), 'dd-MM-yyyy')
                : // formatDate(values.fromDate)
                  null,
            toDate: values?.toDate
                ? format(new Date(values.toDate ?? 0), 'dd-MM-yyyy')
                : null,
        }))
        setFilterDialogOpen(false)
        // setNotificationData(prev => ({...prev, notificationCode: notificationType, fromDate: formatDate(fromDate), toDate: formatDate(toDate)}))
    })

    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={() => setFilterDialogOpen(false)}
            PaperProps={{
                sx: {
                    width: '100%',
                    maxWidth: '520px',
                    background: '#09161C',
                },
            }}
        >
            <Box sx={{ position: 'relative', height: '100Vh' }}>
                <DialogTitle
                    component={Stack}
                    direction="row"
                    alignItems="center"
                    gap={2}
                    justifyContent="space-between"
                    position="sticky"
                    top={0}
                    zIndex={100}
                    border={0}
                    sx={{ background: '#1A2A30' }}
                >
                    <Typography variant="h6" className="text-content">
                        Filter - Notifications
                    </Typography>
                    <IconButton onClick={() => setFilterDialogOpen(false)}>
                        <Close />
                    </IconButton>
                </DialogTitle>

                <FormProvider {...form}>
                    <Box px={2}>
                        <DropDown
                            placeholder="Notification Type"
                            options={[
                                { label: 'All Types', value: 'all' },
                                ...notificationsMaster.map((ddn) => ({
                                    label: ddn.notificationtype,
                                    value: ddn.notificationcode,
                                })),
                            ]}
                            label="Notification Type"
                            name="notificationType"
                        />
                        <DateInput
                            variant="light"
                            name="fromDate"
                            label="From Date"
                            placeholder=""
                            fullWidth
                            disableFuture
                            minDate={subMonths(new Date(), 2)}
                        />
                        <DateInput
                            variant="light"
                            name="toDate"
                            label="To Date"
                            placeholder=""
                            fullWidth
                            minDate={form.watch('fromDate') ?? new Date()}
                            disableFuture
                        />
                        {!!form.watch('fromDate') && !!form.watch('toDate') && (
                            <Typography>
                                Period of{' '}
                                {differenceInDays(
                                    startOfDay(form.watch('toDate')),
                                    startOfDay(form.watch('fromDate'))
                                ) + 1}{' '}
                                days selected
                            </Typography>
                        )}
                    </Box>
                    <Box
                        sx={{
                            left: '0',
                            right: '0',
                            position: 'absolute',
                            bottom: '0',
                        }}
                    >
                        <Stack
                            flexDirection="row"
                            justifyContent="space-between"
                            p={2}
                            sx={{ background: '#0F172A' }}
                        >
                            <Button
                                sx={{ background: 'none', opacity: 0.6 }}
                                onClick={() => form.reset()}
                            >
                                RESET FILTERS
                            </Button>
                            <Button onClick={applyFilterHandler}>
                                APPLY FILTER
                            </Button>
                        </Stack>
                    </Box>
                </FormProvider>
            </Box>
        </Drawer>
    )
}
