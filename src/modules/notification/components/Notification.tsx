import {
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
    Drawer,
    IconButton,
    Stack,
    styled,
    Typography,
    useTheme,
} from '@mui/material'
import { format, isToday, parse } from 'date-fns'
import React, { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Fragment } from 'react/jsx-runtime'
import { Header } from 'src/components'
import { INotification } from 'src/utilities'
// TODO: add export
import { getXdatesArray } from 'src/utilities/helpers/getXdatesArray'
// TODO: add export
import { INotificationProps } from 'src/utilities/types/Notificationslayout.types'
import { useNotifications } from '../hooks/useNotifications'
import { NotificationDetails } from './NotificationDetails'
import { NotificationFilter } from './NotificationFilter'

const NotificationDateLine = ({ date }: { date: string }) => (
    <Box
        sx={{
            display: 'flex',
            p: 2,
            textAlign: 'center',
            // TODO: use classname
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
                    : `${format(new Date(date), 'dd-MMM-yy EEEE')}`}
            </Typography>
        </Box>
        <Box className="vertical-line" />
    </Box>
)

const NotificationCard = ({
    statusCode,
    title,
    date,
    content,
    handleClick,
}: {
    statusCode: string
    title: string
    date: string
    content: string
    handleClick: () => void
}) => (
    <Card
        sx={{
            p: 2,
            mb: 0.5,
        }}
        // TODO: CLSX classname
        className={
            statusCode === 'UNREAD' || statusCode === 'UNSEEN' ? '' : 'unset-bg'
        }
        onClick={handleClick}
    >
        <Stack flexDirection="row">
            {
                // TODO: CLSX classname
                statusCode === 'UNREAD' || statusCode === 'UNSEEN' ? (
                    <Box className="dot-point" />
                ) : (
                    <Box className="no-dot-point" />
                )
            }
            <Box width="100%">
                <Stack flexDirection="row" justifyContent="space-between">
                    <Typography variant="h6">{title}</Typography>
                    <Typography variant="body2" className="notificationContent">
                        {format(new Date(date.split('Z')[0] ?? 0), 'hh:mm a')}
                        {/* {`${format(new Date(date), 'hh:mm a')}`} */}
                    </Typography>
                </Stack>
                <Stack
                    flexDirection="row"
                    justifyContent="space-between"
                    // TODO: move the sx to class
                    sx={{
                        pt: 1,
                    }}
                    className="notificationContent"
                >
                    <Typography variant="body2">{content}</Typography>
                    <IconButton>
                        <ChevronRight className="icon-color" />
                    </IconButton>
                </Stack>
            </Box>
        </Stack>
    </Card>
)

const NoNotificationBox = () => (
    <Box
        sx={{
            p: 3,
            mb: 1,
            background: 'black',
            // TODO: use classname
        }}
    >
        <Stack flexDirection="row" gap={1}>
            <IconButton>
                <Notifications />
            </IconButton>
            <Typography
                sx={{
                    pt: 1,
                    opacity: 0.7,
                }}
            >
                No notifications on this day
            </Typography>
        </Stack>
    </Box>
)

const AllCaughtUp = () => (
    <Box
        sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '80vh',
            textAlign: 'center',
            px: 3,
            // TODO: use classname
        }}
    >
        <CheckCircle className="doneIcon" sx={{ fontSize: '55px' }} />
        <Typography variant="h5">Great, you&apos;re all caught up!</Typography>
        <Typography>
            You&apos;ve taken actions on all the recent notifications.
        </Typography>
    </Box>
)

export const Notification = ({ userId, agentType }: INotificationProps) => {
    type ITabs = 'ALL' | 'UNREAD'

    const theme = useTheme()
    const navigate = useNavigate()
    const [searchParams, setSearchParams] = useSearchParams()
    const [filterDialogOpen, setFilterDialogOpen] = useState(false)
    const [notificationDetailsOpen, setFilterDetailsOpen] = useState(false)
    const [currentNotification, setCurrentNotification] = useState<
        INotification | undefined
    >()
    const [activeBtn, setActiveBtn] = useState<ITabs>('ALL')
    const [visibleNotificationsArray, setVisibleNotificationsArray] =
        useState<string[]>()

    const [visibleNotificationsCount, setVisibleNotificationsCount] =
        useState<number>(7)

    const {
        form,
        notifications,
        notificationData,
        getNotificationCount,
        notificationsMaster,
        setNotificationData,
        UpdateNotificationdetail,
    } = useNotifications(userId ?? '', agentType)

    const datesArray = useMemo(() => {
        const Alldates = getXdatesArray(
            9, // todo: make max notifications size rather than week make it 60 days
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
        setVisibleNotificationsCount((prev) => prev + 7) // Getting each week data
    }

    const notificationTypeHandler = (notificationType: ITabs) => {
        if (notificationType === 'UNREAD') {
            setNotificationData((prev) => ({
                ...prev,
                notificationStatus: 'UNREAD',
            }))
        } else {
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

        if (notification?.activityid && agentType === 'Agent') {
            navigate(`/?activity=${notification.activityid}`)
        } else {
            setCurrentNotification(notification)
            setFilterDialogOpen(false)
            setFilterDetailsOpen(true)
        }
    }

    const notificationCloseHandler = () => {
        // setOpenNotification(false)
        // navigate(-1)
        setFilterDialogOpen(false)
        searchParams.delete('notification-panel')
        getNotificationCount.refetch()
        setSearchParams(searchParams)
    }

    const showNotificationChip =
        !!notificationData.notificationCode ||
        !!notificationData.fromDate ||
        !!notificationData.toDate

    return (
        <Drawer
            anchor="right"
            open={searchParams.get('notification-panel') === 'open'}
            onClose={() => notificationCloseHandler()}
            PaperProps={{
                sx: {
                    width: '100%',
                    maxWidth: '520px',
                    background: '#09161C',
                },
            }}
        >
            <StyledNotification>
                <Header
                    options={{
                        text: {
                            title: 'Notifications',
                            subtitle: 'Last refreshed just now',
                        },
                        icon: {
                            secondary: <FilterList />,
                        },
                        iconAction: {
                            primary: () => notificationCloseHandler(),
                            secondary: () => setFilterDialogOpen(true),
                        },
                    }}
                />

                <Stack flexDirection="row" p={2} gap={2}>
                    {showNotificationChip ? (
                        <>
                            {!!notificationData.notificationCode && (
                                <Chip
                                    variant="filled"
                                    label={`${notificationData.notificationCode?.length} types`}
                                    sx={{
                                        // TODO: use classname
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
                                        // todo: use classname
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
                        </>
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
                                    // TODO: use theme colors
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

                {activeBtn === 'ALL' && (
                    <Box>
                        {visibleNotificationsArray?.map((day) => {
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
                                        notificationData.notificationCode?.includes(
                                            'all'
                                        )

                                    const condition =
                                        notificationData.notificationCode?.some(
                                            (item) =>
                                                item.toLowerCase() ===
                                                notification.notificationcode?.toLowerCase()
                                        )

                                    // const condition =
                                    //     notification.notificationcode?.toLowerCase() ===
                                    //     notificationData.notificationCode?.toLowerCase()

                                    return defaultOrNull || condition
                                })
                            return (
                                <React.Fragment key={date + day}>
                                    {filteredDayNotifications?.length > 0 ? (
                                        <React.Fragment key={date}>
                                            <NotificationDateLine
                                                date={
                                                    filteredDayNotifications[0]
                                                        ?.notificationdate
                                                }
                                            />
                                            {filteredDayNotifications?.map(
                                                (notification) => (
                                                    <NotificationCard
                                                        statusCode={
                                                            notification?.statuscode
                                                        }
                                                        title={
                                                            notification?.notificationtitle
                                                        }
                                                        date={
                                                            notification?.notificationdate
                                                        }
                                                        content={
                                                            notification?.notificationcontent
                                                        }
                                                        key={
                                                            notification.notificationId
                                                        }
                                                        handleClick={() =>
                                                            handleNotificationClick(
                                                                notification
                                                            )
                                                        }
                                                    />
                                                )
                                            )}
                                        </React.Fragment>
                                    ) : (
                                        <React.Fragment key={date}>
                                            <NotificationDateLine date={date} />
                                            <NoNotificationBox />
                                        </React.Fragment>
                                    )}
                                </React.Fragment>
                            )
                        })}
                        <Card
                            className="flex-container sticky-button"
                            sx={{ p: 3, mt: 2 }}
                        >
                            <Button
                                className="icon-color"
                                variant="text"
                                sx={{ fontSize: '16px' }}
                                onClick={seeOlderNotificationClickHandler}
                                disabled={visibleNotificationsCount >= 63} // 7 * 9
                            >
                                SEE OLDER NOTIFICATIONS
                                <KeyboardArrowDown className="icon-color" />
                            </Button>
                        </Card>
                    </Box>
                )}

                {activeBtn === 'UNREAD' && (
                    <Box>
                        {(notifications?.length ?? 0) > 0 ? (
                            notifications?.map((notification) => {
                                const date = Object.keys(notification)[0]
                                const dateNotificationsArr =
                                    Object.values(notification).flat()
                                return (
                                    <Fragment key={date}>
                                        <NotificationDateLine date={date} />
                                        {dateNotificationsArr?.map((notify) => (
                                            <NotificationCard
                                                statusCode={notify?.statuscode}
                                                title={
                                                    notify?.notificationtitle
                                                }
                                                date={notify?.notificationdate}
                                                content={
                                                    notify?.notificationcontent
                                                }
                                                key={notify.notificationId}
                                                handleClick={() =>
                                                    handleNotificationClick(
                                                        notify
                                                    )
                                                }
                                            />
                                        ))}
                                    </Fragment>
                                )
                            })
                        ) : (
                            <AllCaughtUp />
                        )}
                    </Box>
                )}

                <NotificationFilter
                    open={filterDialogOpen}
                    setFilterDialogOpen={setFilterDialogOpen}
                    setNotificationData={setNotificationData}
                    notificationsMaster={notificationsMaster}
                    form={form}
                />

                <NotificationDetails
                    open={notificationDetailsOpen}
                    setFilterDetailsOpen={setFilterDetailsOpen}
                    currentNotification={currentNotification}
                    agentType={agentType}
                />
            </StyledNotification>
        </Drawer>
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
