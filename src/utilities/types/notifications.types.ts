export interface INotificationMasterPayload {
    searchType: string
    searchText: string
}

export interface INotification {
    notificationId: number
    activityid: string
    notificationcode: string | null
    notificationtitle: string
    notificationcontent: string
    notificationdate: string
    notificationexpirydate: string | null
    notificationmode: string
    userid: string
    customerid: string | null
    otherkeyid: string | null
    tablecategory: string
    statuscode: string
    deliverypriority: string
}

export interface iNotificationPayload {
    userID: string
    notificationDate?: string | null
    fromDate?: string | null
    toDate?: string | null
    notificationCode?: string[] | null
    notificationStatus: string | null
}

export interface iNotificationMaster {
    id: number
    notificationtype: string
    notificationcode: string
    description: string | null
    notificationmode: string
    deliverypriority: string
    frequencymode: string
    frequencytime: number
    frequencyexpiry: string | null
    notificationexpiry: string
    notificationfulfilment: string | null
    notificationcontent: string
    statuscode: string
    createdon: string | null
    createdby: string | null
    updatedon: string | null
    updatedby: string | null
    isdeleted: boolean
    triggerafterday: number
}

export interface GroupedNotifications {
    [date: string]: INotification[]
}

export interface INotificationSeenPayload {
    id: number
    statuscode: string
}

export interface INotificationMaster {
    label: string
    Code: string
    redirectTo: string
}
