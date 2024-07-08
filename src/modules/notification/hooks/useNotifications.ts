import { useState } from 'react';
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

interface GroupedNotifications {
    [date: string]: Notification[];
}

const data = {
    userID: "US654321",
    notificationDate: "",
    fromDate: null,
    toDate: null,
    notificationCode: null,
    notificationStatus: "UNSEEN"
  }

export const useNotifications = () => {
    const [notifications, setNotifications] = useState<{[key: string]: Notification[]}[]>()
    const [notificationsCount, setNotificationsCount] = useState<Number>(0)
    const { pathname } = useLocation()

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
        ['getNotificationDetails'],
        () =>
            authAxios.post(
                getApiUrl('getNotificationDetails'), data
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
        ['getNotificationCount'],
        () =>
            authAxios.post(
                getApiUrl('getNotificationCount'), data
            ),
        {
            onSuccess: (res) => {
                setNotificationsCount(res?.data?.response)
            },
        }
    )
    return { notifications, notificationsCount }
}
