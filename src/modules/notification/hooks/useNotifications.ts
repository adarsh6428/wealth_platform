import { format } from 'date-fns'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import {
    GroupedNotifications,
    INotification,
    iNotificationMaster,
    iNotificationPayload,
    INotificationSeenPayload,
} from 'src/utilities/types/notifications.types'

export const useNotifications = (
    userID: string,
    agentType: 'AgentManager' | 'Agent'
) => {
    const [notifications, setNotifications] =
        useState<{ [key: string]: INotification[] }[]>()
    const [notificationsCount, setNotificationsCount] = useState<number>(0)
    const [totalnewnotification, setTotalnewnotification] = useState<number>(0)
    const [notificationsMaster, setNotificationsMaster] = useState<
        iNotificationMaster[]
    >([])
    const [notificationData, setNotificationData] =
        useState<iNotificationPayload>({
            userID: '',
            notificationDate: '',
            fromDate: null,
            toDate: null,
            notificationCode: null,
            notificationStatus: null,
        })
    const notificationPayload: iNotificationPayload = {
        userID: '',
        notificationStatus: 'UNSEEN',
    }
    const userId = userID

    const groupNotificationsByDate = (
        notifications: INotification[]
    ): { [key: string]: INotification[] }[] => {
        // Group notifications by date
        const groupedNotifications: GroupedNotifications = notifications.reduce(
            (acc: GroupedNotifications, notification: INotification) => {
                const formattedDate = format(
                    new Date(notification?.notificationdate ?? ''),
                    'dd-MMM-yy'
                )
                if (!acc[formattedDate]) {
                    acc[formattedDate] = []
                }
                acc[formattedDate].push(notification)
                return acc
            },
            {}
        )

        // Convert to array
        const sortedGroupedNotifications = Object.entries(
            groupedNotifications
        ).map(([date, notifications]) => ({
            [date]: notifications,
        }))
        return sortedGroupedNotifications
    }
    const UpdateNotificationdetail = useMutation(
        ['UpdateNotificationdetail'],
        (notificationSeenPayload: INotificationSeenPayload) =>
            authAxios.post(
                getApiUrl('UpdateNotificationdetail'),
                notificationSeenPayload
            )
    )

    const getNotificationDetails = useQuery(
        ['getNotificationDetails', notificationData, UpdateNotificationdetail],
        () =>
            authAxios.post(getApiUrl('getNotificationDetails'), {
                ...notificationData,
                userID: userId,
                loginType: agentType,
            }),
        {
            onSuccess: (res) => {
                if (res?.data?.response.notificationdetails.length > 0) {
                    // sort by latest first
                    const sortedNotifications =
                        res.data.response.notificationdetails.sort(
                            (a: INotification, b: INotification) =>
                                new Date(b.notificationdate).getTime() -
                                new Date(a.notificationdate).getTime()
                        )
                    // Group sorted notifications by date
                    const groupedNotifications =
                        groupNotificationsByDate(sortedNotifications)
                    setTotalnewnotification(
                        res.data.response.totalnewnotification
                    )
                    setNotifications(groupedNotifications)
                    return
                }
                setNotifications([])
            },
            enabled: !!userId,
        }
    )
    const getNotificationCount = useQuery(
        ['getNotificationCount'],
        () =>
            authAxios.post(getApiUrl('getNotificationCount'), {
                ...notificationPayload,
                userID: userId,
                loginType: agentType,
            }),
        {
            onSuccess: (res) => {
                setNotificationsCount(res?.data?.response)
            },
            refetchInterval: 60000,
            enabled: !!userId,
        }
    )
    const getNotificationMaster = useQuery(
        ['getNotificationMaster'],
        () =>
            authAxios.get(
                getApiUrl('getNotificationMaster', {
                    loginType: agentType,
                })
            ),
        {
            onSuccess: (res) => {
                setNotificationsMaster(res?.data?.response)
            },
            enabled: !!userId,
        }
    )
    const UpdateNotificationASSeen = useMutation(
        ['UpdateNotificationASSeen'],
        () =>
            authAxios.get(
                getApiUrl('UpdateNotificationASSeen', { userId: userId ?? '' })
            )
    )

    const form = useForm({
        // resolver: yupResolver(
        //     yup.object({
        //         fromDate: yup.date().required('Required Field'),
        //         toDate: yup.date().required('Required Field'),
        //     })
        // ),
    })

    return {
        notifications,
        notificationsCount,
        getNotificationCount,
        getNotificationDetails,
        notificationData,
        setNotificationData,
        getNotificationMaster,
        notificationsMaster,
        UpdateNotificationASSeen,
        totalnewnotification,
        UpdateNotificationdetail,
        form,
    }
}
