import {
    ArrowBack,
    CheckCircle,
    ChevronRight,
    Close,
    FilterList,
    KeyboardArrowDown,
    Notifications,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Chip,
    Divider,
    IconButton,
    Stack,
    styled,
    Typography,
    useTheme,
} from '@mui/material'
import { format, isToday, parse } from 'date-fns'
import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { getDayOfWeekFromDate, INotification } from 'src/utilities'
import { getXdatesArray } from 'src/utilities/helpers/getXdatesArray'
import { useNotifications } from '../hooks/useNotifications'
import { NotificationDetails } from './NotificationDetails'
import { NotificationFilter } from './NotificationFilter'

export const Notification = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { isMobile } = useViewPort()
    const [filterDialogOpen, setFilterDialogOpen] = useState(false)
    const [notificationDetailsOpen, setFilterDetailsOpen] = useState(false)
    const [currentNotification, setCurrentNotification] = useState<
        INotification | undefined
    >()
    const [age, setAge] = useState('')
    const [activeBtn, setActiveBtn] = useState('ALL')
    const [visibleNotificationsArray, setVisibleNotificationsArray] =
        useState<string[]>()
    const [visibleNotificationsCount, setVisibleNotificationsCount] =
        useState<number>(7)
    const {
        notifications,
        notificationData,
        notificationsMaster,
        notificationsCount,
        getNotificationDetails,
        totalnewnotification,
        setNotificationData,
        UpdateNotificationdetail,
        form,
    } = useNotifications()

    const datesArray = useMemo(() => {
        const Alldates = getXdatesArray(
            9,
            notificationData?.fromDate ?? null, // min
            notificationData.toDate ?? null // max
        ) // This is to get all dates from x weeks we allow history for 2 months, which has roughly 9 weeks.

        const temp = Alldates.slice(0, visibleNotificationsCount)
        setVisibleNotificationsArray(temp)
        return Alldates
    }, [notificationData, visibleNotificationsCount])

    const notificationsPresent = (day: string) =>
        notifications?.filter((notif) => Object.keys(notif).includes(day))

    const seeOlderNotificationClickHandler = () => {
        setVisibleNotificationsCount((prev) => prev + 7)
    }

    const isItToday = (dateString: string): boolean => {
        const inputDate = new Date(dateString)
        const today = new Date()

        return (
            inputDate.getDate() === today.getDate() &&
            inputDate.getMonth() === today.getMonth() &&
            inputDate.getFullYear() === today.getFullYear()
        )
    }

    const notificationTypeHandler = (notificationType: string) => {
        if (notificationType === 'UNREAD')
            setNotificationData((prev) => ({
                ...prev,
                notificationStatus: 'UNREAD',
            }))
        else {
            setNotificationData((prev) => ({
                ...prev,
                notificationStatus: null,
            }))
        }
    }

    const handleNotificationClick = (notification: INotification) => {
        if (notification?.statuscode === 'UNREAD') {
            UpdateNotificationdetail.mutate({
                id: notification?.notificationId,
                statuscode: 'READ',
            })
        }
        if (notification?.activityid) {
            navigate(`/?activity=${notification.activityid}`)
        } else {
            setCurrentNotification(notification)
            setFilterDialogOpen(false)
            setFilterDetailsOpen(true)
        }
    }

    const showNotificationChip =
        !!notificationData.notificationCode ||
        !!notificationData.fromDate ||
        !!notificationData.toDate

    return (
        <StyledNotification>
            {isMobile ? (
                <Box className="header">
                    <IconButton onClick={() => navigate(-1)}>
                        <ArrowBack />
                    </IconButton>
                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h5">Notifications</Typography>
                        <Typography className="sm-text-gray">
                            Last refreshed just now
                        </Typography>
                    </Box>
                    <IconButton onClick={() => setFilterDialogOpen(true)}>
                        <FilterList />
                    </IconButton>
                </Box>
            ) : (
                <Box className="header">
                    <Box>
                        <Typography variant="h5">Notifications</Typography>
                        <Typography className="sm-text-gray">
                            Last refreshed just now
                        </Typography>
                    </Box>

                    <Stack flexDirection="row">
                        <IconButton onClick={() => setFilterDialogOpen(true)}>
                            <FilterList />
                        </IconButton>
                        <Divider
                            orientation="vertical"
                            sx={{ height: 20, mt: 1.8 }}
                        />
                        <IconButton onClick={() => navigate(-1)}>
                            <Close />
                        </IconButton>
                    </Stack>
                </Box>
            )}

            <Box p={2} mt={8}>
                <Stack flexDirection="row" gap={2}>
                    {showNotificationChip ? (
                        <Stack gap={2} flexDirection="row">
                            {!!notificationData.notificationCode && (
                                <Chip
                                    variant="filled"
                                    label={
                                        notificationsMaster.find(
                                            (item) =>
                                                item.notificationcode ===
                                                notificationData.notificationCode
                                        )?.notificationtype ??
                                        notificationData.notificationCode ??
                                        ''
                                    }
                                    sx={{
                                        backgroundColor:
                                            theme.palette.primary.dark,
                                        padding: theme.spacing(1),
                                        height: theme.spacing(5),
                                        borderRadius: theme.spacing(3),
                                    }}
                                    deleteIcon={
                                        <Close
                                            sx={{
                                                color: theme.palette.common
                                                    .white,
                                            }}
                                        />
                                    }
                                    onDelete={() => {
                                        setNotificationData((prev) => ({
                                            ...prev,
                                            notificationCode: null,
                                        }))
                                        form.setValue('notificationType', null)
                                    }}
                                />
                            )}

                            {(!!notificationData.fromDate ||
                                !!notificationData.toDate) && (
                                <Chip
                                    variant="filled"
                                    label={`${
                                        notificationData.fromDate
                                            ? format(
                                                  new Date(
                                                      parse(
                                                          notificationData.fromDate,
                                                          'dd-MM-yyyy',
                                                          new Date()
                                                      )
                                                  ),
                                                  'dd-MMM'
                                              )
                                            : ''
                                    }${
                                        notificationData.fromDate &&
                                        notificationData.toDate
                                            ? ' to '
                                            : ''
                                    }${
                                        notificationData.toDate
                                            ? format(
                                                  new Date(
                                                      parse(
                                                          notificationData.toDate,
                                                          'dd-MM-yyyy',
                                                          new Date()
                                                      )
                                                  ),
                                                  'dd-MMM'
                                              )
                                            : ''
                                    }`}
                                    sx={{
                                        backgroundColor:
                                            theme.palette.primary.dark,
                                        padding: theme.spacing(1),
                                        height: theme.spacing(5),
                                        borderRadius: theme.spacing(3),
                                    }}
                                    deleteIcon={
                                        <Close
                                            sx={{
                                                color: theme.palette.common
                                                    .white,
                                            }}
                                        />
                                    }
                                    onDelete={() => {
                                        setNotificationData((prev) => ({
                                            ...prev,
                                            fromDate: null,
                                            toDate: null,
                                        }))
                                        form.setValue('fromDate', null)
                                        form.setValue('toDate', null)
                                    }}
                                />
                            )}
                        </Stack>
                    ) : (
                        <>
                            <Button
                                sx={{
                                    background:
                                        activeBtn === 'ALL'
                                            ? '#0A5F75'
                                            : '#1A2A30',
                                }}
                                onClick={() => {
                                    setActiveBtn('ALL')
                                    notificationTypeHandler('ALL')
                                }}
                            >
                                ALL
                            </Button>
                            <Button
                                sx={{
                                    background:
                                        activeBtn === 'UNREAD'
                                            ? '#0A5F75'
                                            : '#1A2A30',
                                }}
                                onClick={() => {
                                    setActiveBtn('UNREAD')
                                    notificationTypeHandler('UNREAD')
                                }}
                            >
                                UNREAD
                            </Button>
                        </>
                    )}
                </Stack>
            </Box>

            {/* <Stack
                    direction="row"
                    gap={1}
                    overflow="scroll"
                    sx={{
                        '::-webkit-scrollbar': {
                            display: 'none',
                        },
                        'msOverflow-style': 'none',
                        scrollbarWidth: 'none',
                    }}
                    mt={8}
                    p={2}
                >
                    <Stack
                        direction="row"
                        gap={1}
                        bgcolor="primary.dark"
                        borderRadius={5}
                        px={2}
                        py={1}
                        alignItems="center"
                        flexWrap="nowrap"
                        whiteSpace="nowrap"
                    >
                        <Typography>23-Nov to 24-Dec</Typography>
                        <Close fontSize="small" />
                    </Stack>
                    <Stack
                        direction="row"
                        gap={1}
                        bgcolor="primary.dark"
                        borderRadius={5}
                        px={2}
                        py={1}
                        alignItems="center"
                        flexWrap="nowrap"
                        whiteSpace="nowrap"
                    >
                        <Typography>4 Types</Typography>
                        <Close fontSize="small" />
                    </Stack>
                </Stack> */}

            {activeBtn === 'ALL' || true ? (
                <>
                    <Box>
                        {visibleNotificationsArray?.map((day, index) => {
                            const date = day
                            const dayNotificationArray =
                                notificationsPresent(day) ?? []
                            const dayNotifications =
                                dayNotificationArray.length > 0
                                    ? dayNotificationArray[0][date]
                                    : []

                            const filteredDayNotifications =
                                dayNotifications?.filter((notification) => {
                                    const defaultOrNull =
                                        notificationData.notificationCode ===
                                            null ||
                                        notificationData.notificationCode ===
                                            'all'

                                    const condition =
                                        notification.notificationcode?.toLowerCase() ===
                                        notificationData.notificationCode?.toLowerCase()

                                    return defaultOrNull || condition
                                })

                            return (
                                <React.Fragment key={date + day}>
                                    {filteredDayNotifications?.length > 0 ? (
                                        <React.Fragment key={date}>
                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    p: 2,
                                                    textAlign: 'center',
                                                }}
                                            >
                                                <Box className="vertical-line" />
                                                <Box
                                                    sx={{
                                                        px: 2,
                                                        mt: -1.2,
                                                        width: 'max-content',
                                                    }}
                                                >
                                                    <Typography
                                                        sx={{
                                                            width: 'max-content',
                                                        }}
                                                    >
                                                        {isToday(
                                                            new Date(
                                                                filteredDayNotifications[0]?.notificationdate
                                                            )
                                                        )
                                                            ? // isItToday(
                                                              //     format(
                                                              //         new Date(

                                                              //         ),
                                                              //         'dd-mm-yy'
                                                              //     )
                                                              // )
                                                              'Today'
                                                            : `${format(new Date(filteredDayNotifications[0]?.notificationdate), 'dd-MMM-yy EEEE')}`}
                                                    </Typography>
                                                </Box>
                                                <Box className="vertical-line" />
                                            </Box>
                                            {filteredDayNotifications?.map(
                                                (notification, i) => (
                                                    <Box
                                                        onClick={() =>
                                                            handleNotificationClick(
                                                                notification
                                                            )
                                                        }
                                                        key={
                                                            notification.notificationId
                                                        }
                                                    >
                                                        <Card
                                                            sx={{
                                                                p: 2,
                                                                mb: 0.5,
                                                            }}
                                                            className={
                                                                notification?.statuscode ===
                                                                    'UNREAD' ||
                                                                notification?.statuscode ===
                                                                    'UNSEEN'
                                                                    ? ''
                                                                    : 'unset-bg'
                                                            }
                                                        >
                                                            <Stack flexDirection="row">
                                                                {notification?.statuscode ===
                                                                    'UNREAD' ||
                                                                notification?.statuscode ===
                                                                    'UNSEEN' ? (
                                                                    <Box className="dot-point" />
                                                                ) : (
                                                                    <Box className="no-dot-point" />
                                                                )}
                                                                <Box width="100%">
                                                                    <Stack
                                                                        flexDirection="row"
                                                                        justifyContent="space-between"
                                                                    >
                                                                        <Typography variant="h6">
                                                                            {
                                                                                notification?.notificationtitle
                                                                            }
                                                                        </Typography>
                                                                        <Typography
                                                                            variant="body2"
                                                                            className="notificationContent"
                                                                        >
                                                                            {`${format(new Date(notification?.notificationdate?.split('Z')[0]), 'hh:mm a')}`}
                                                                        </Typography>
                                                                    </Stack>
                                                                    <Stack
                                                                        flexDirection="row"
                                                                        justifyContent="space-between"
                                                                        sx={{
                                                                            pt: 1,
                                                                        }}
                                                                        className="notificationContent"
                                                                    >
                                                                        <Typography variant="body2">
                                                                            {
                                                                                notification?.notificationcontent
                                                                            }
                                                                        </Typography>
                                                                        <IconButton>
                                                                            {/* {(notification?.statuscode ===
                                                                                'UNSEEN') ? ( */}
                                                                            <ChevronRight className="icon-color" />
                                                                            {/* ) : null} */}
                                                                        </IconButton>
                                                                    </Stack>
                                                                </Box>
                                                            </Stack>
                                                        </Card>
                                                    </Box>
                                                )
                                            )}
                                        </React.Fragment>
                                    ) : activeBtn === 'ALL' ? (
                                        <React.Fragment key={date}>
                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    p: 2,
                                                    textAlign: 'center',
                                                }}
                                            >
                                                <Box className="vertical-line" />
                                                <Box
                                                    sx={{
                                                        px: 2,
                                                        mt: -1.2,
                                                        width: 'max-content',
                                                    }}
                                                >
                                                    <Typography
                                                        sx={{
                                                            width: 'max-content',
                                                        }}
                                                    >
                                                        {isToday(new Date(date))
                                                            ? 'Today'
                                                            : `${date} ${getDayOfWeekFromDate(date)}`}
                                                    </Typography>
                                                </Box>
                                                <Box className="vertical-line" />
                                            </Box>
                                            <Box
                                                sx={{
                                                    p: 3,
                                                    mb: 1,
                                                    background: 'black',
                                                }}
                                            >
                                                <Stack
                                                    flexDirection="row"
                                                    gap={1}
                                                >
                                                    <IconButton>
                                                        <Notifications />
                                                    </IconButton>
                                                    <Typography
                                                        sx={{
                                                            pt: 1,
                                                            opacity: 0.7,
                                                        }}
                                                    >
                                                        No notifications on this
                                                        day
                                                    </Typography>
                                                </Stack>
                                            </Box>
                                        </React.Fragment>
                                    ) : null}
                                </React.Fragment>
                            )
                        })}
                    </Box>

                    <Card
                        className="flex-container sticky-button"
                        sx={{ p: 3, mt: 2 }}
                    >
                        <Button
                            className="icon-color"
                            variant="text"
                            sx={{ fontSize: '16px' }}
                            onClick={seeOlderNotificationClickHandler}
                            disabled={visibleNotificationsCount >= 63}
                        >
                            SEE OLDER NOTIFICATIONS
                            <KeyboardArrowDown className="icon-color" />
                        </Button>
                    </Card>
                </>
            ) : (
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        minHeight: '80vh',
                        textAlign: 'center',
                        px: 3,
                    }}
                >
                    <CheckCircle
                        className="doneIcon"
                        sx={{ fontSize: '55px' }}
                    />
                    <Typography variant="h5">
                        Great, you’re all caught up!
                    </Typography>
                    <Typography>
                        You’ve taken actions on all the recent notifications.
                    </Typography>
                </Box>
            )}

            <NotificationFilter
                open={filterDialogOpen}
                setFilterDialogOpen={setFilterDialogOpen}
                setNotificationData={setNotificationData}
                notificationsMaster={notificationsMaster}
                form={form}
            />

            {notificationDetailsOpen && (
                <NotificationDetails
                    open={notificationDetailsOpen}
                    setFilterDetailsOpen={setFilterDetailsOpen}
                    currentNotification={currentNotification}
                />
            )}
        </StyledNotification>
    )
}

const StyledNotification = styled(Stack)(({ theme }) => ({
    '.header': {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '7px 10px',
        backgroundColor: theme.palette.background.paper,
        position: 'fixed',
        zIndex: 100,
        width: '100%',
    },
    '.vertical-line': {
        borderTop: `2px solid ${theme.palette.info.light}`,
        width: '100%',
        mt: 2.3,
    },
    '.bg-card': {
        background: '#1A2A30',
    },
    '.icon-color': {
        color: theme.palette.info.light,
    },
    '.flex-container': {
        display: 'flex',
        justifyContent: 'center',
    },
    '.dot-point': {
        backgroundColor: theme.palette.info.light,
        width: '12px',
        height: '10px',
        borderRadius: '100%',
        margin: '7px 10px',
    },
    '.no-dot-point': {
        // backgroundColor: theme.palette.info.light,
        width: '12px',
        height: '10px',
        borderRadius: '100%',
        margin: '7px 10px',
    },
    '.unset-bg': {
        backgroundColor: 'unset !important',
    },
    '.sm-text-gray': {
        fontSize: '11px',
        fontWeight: '400',
        color: theme.palette.common.lightgrey,
    },
    '.doneIcon': {
        color: theme.palette.common.greenWarm,
    },
    '.sticky-button': {
        position: 'sticky',
        bottom: 0,
    },
    '.notificationContent': {
        opacity: 0.5,
    },
}))
