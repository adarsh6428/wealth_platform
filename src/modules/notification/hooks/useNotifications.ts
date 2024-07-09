import { useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import { useLocation } from 'react-router-dom';
import { authAxios, getApiUrl } from 'src/http';
import { formatedDateAndTime } from 'src/utilities';

interface Notification {
    notificationId: number;
    notificationcode: string | null;
    notificationtitle: string;
    notificationcontent: string;
    notificationdate: string;
    notificationexpirydate: string | null;
    notificationmode: string;
    userid: string;
    customerid: string | null;
    otherkeyid: string | null;
    tablecategory: string;
    statuscode: string;
    deliverypriority: string;
}

interface iNotification {
    userID: string;
    notificationDate: string | null;
    fromDate: string | null;
    toDate: string | null;
    notificationCode: string | null;
    notificationStatus: string | null;
}

interface GroupedNotifications {
    [date: string]: Notification[];
}

export const useNotifications = () => {
    const [notifications, setNotifications] = useState<{[key: string]: Notification[]}[]>()
    const [notificationsCount, setNotificationsCount] = useState<Number>(0)
    const [notificationData, setNotificationData] = useState<iNotification>({
        userID: "US654321",
        notificationDate: "",
        fromDate: null,
        toDate: null,
        notificationCode: null,
        notificationStatus: null
      })
    const { pathname } = useLocation()
      useEffect(()=>{
        console.log("notificationData", notificationData)
      },[notificationData])
    const groupNotificationsByDate = (notifications: Notification[]): { [key: string]: Notification[] }[] => {   
        // Group notifications by date
        const groupedNotifications: GroupedNotifications = notifications.reduce((acc: GroupedNotifications, notification: Notification) => {
            const {formattedDate} = formatedDateAndTime(new Date(notification.notificationdate).toISOString().split('T')[0]);
                if (!acc[formattedDate]) {
                    acc[formattedDate] = [];
                }
                acc[formattedDate].push(notification);
            return acc;
        }, {});
        
        // Convert to array
        const sortedGroupedNotifications = Object.entries(groupedNotifications)
            .map(([date, notifications]) => ({
                [date]: notifications
            }));
        return sortedGroupedNotifications;
    };
        
    const getNotificationDetails = useQuery(
        ['getNotificationDetails', notificationData],
        () =>
            authAxios.post(
                getApiUrl('getNotificationDetails'), notificationData
            ),
        {
            onSuccess: (res) => {
                if(res?.data?.response.notificationdetails.length > 0){
                const groupedNotifications = groupNotificationsByDate(res?.data?.response.notificationdetails);
                setNotifications(groupedNotifications)
                }
            },
        }
    )
    const getNotificationCount = useQuery(
        ['getNotificationCount', notificationData],
        () =>
            authAxios.post(
                getApiUrl('getNotificationCount'), notificationData
            ),
        {
            onSuccess: (res) => {
                setNotificationsCount(res?.data?.response)
            },
        }
    )
    return { notifications, notificationsCount, getNotificationDetails, setNotificationData }
}
