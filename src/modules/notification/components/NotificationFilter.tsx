import { Close } from '@mui/icons-material'
import { Box, Button, Drawer, Stack, Typography } from '@mui/material'
import { differenceInDays, format, startOfDay, subMonths } from 'date-fns'
import { SetStateAction } from 'react'
import { FieldValues, FormProvider, UseFormReturn } from 'react-hook-form'
import {
    AutoCompleteInput,
    DateInput,
    Header,
    PLACEHOLDER_VALUE,
} from 'src/components'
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
        console.log(values)
        setNotificationData((prev) => ({
            ...prev,
            notificationCode:
                values.notificationType !== PLACEHOLDER_VALUE &&
                !values.notificationType.includes('all')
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
                <Header
                    disableBack
                    options={{
                        text: {
                            title: 'Filter - Notifications',
                        },
                        icon: {
                            secondary: <Close />,
                        },
                        iconAction: {
                            secondary: () => setFilterDialogOpen(false),
                        },
                    }}
                />

                <FormProvider {...form}>
                    <Box px={2}>
                        <AutoCompleteInput
                            placeholder="Notification Type"
                            options={[
                                { label: 'All Types', value: 'all' },
                                ...notificationsMaster.map((ddn) => ({
                                    label: ddn.notificationtype,
                                    value: ddn.notificationcode,
                                })),
                            ]}
                            variant="light"
                            label="Notification Type"
                            name="notificationType"
                            disableClearable
                            multiple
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
                                sx={{ background: 'none' }}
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
