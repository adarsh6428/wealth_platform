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
import { SetStateAction } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { DateInput, DropDown } from 'src/components'
import { useLoginStore } from 'src/providers'
import { formatDate } from 'src/utilities'
import { useNotifications } from '../hooks/useNotifications'

export const NotificationFilter = ({
    open,
    setFilterDialogOpen,
}: {
    open: boolean
    setFilterDialogOpen: React.Dispatch<SetStateAction<boolean>>
}) => {
    const { loggedInData: userLoggedInData } = useLoginStore()
    const userId = userLoggedInData?.userid
    const { setNotificationData, notificationsMaster } = useNotifications(
        userId ?? ''
    )
    const form = useForm({
        // resolver: yupResolver(
        //     yup.object({
        //         fromDate: yup.date().required('Required Field'),
        //         toDate: yup.date().required('Required Field'),
        //     })
        // ),
    })

    const applyFilterHandler = form.handleSubmit((values) => {
        // console.log("values", values)
        setNotificationData((prev) => ({
            ...prev,
            notificationCode: values.notificationType,
            fromDate: values?.fromDate ? formatDate(values.fromDate) : null,
            toDate: values?.toDate ? formatDate(values.toDate) : null,
        }))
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
                        />
                        <DateInput
                            variant="light"
                            name="toDate"
                            label="To Date"
                            placeholder=""
                            fullWidth
                        />
                        <Typography>Period of 31 days selected</Typography>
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
