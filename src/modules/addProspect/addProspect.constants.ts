import { addDays } from 'date-fns'

export const reasonListNotInterested = [
    'Change in Circumstances',
    'External influences',
    'Perceived lack of immediate benefit',
    'Privacy or security concerns',
    'Other',
]

export const reasonListUnableReach = [
    'Phone not reachable',
    'Phone busy',
    'Phone out of coverage',
]

export const gaugeInterestList = [
    {
        label: 'Not Interested',
        value: 'NINT',
    },
    {
        label: 'Unable to reach',
        value: 'UNTR',
    },
    {
        label: 'Interested',
        value: 'INST',
    },
]

export const detailedDiscussionList = [
    {
        label: 'Cancelled',
        value: 'CANC',
    },
    {
        label: 'Scheduled',
        value: 'MSCH',
    },
    {
        label: 'Interested (directly)',
        value: 'INST',
    },
]

export const today = new Date()
export const tomorrow = addDays(today, 1)

export const detailProspectShortName = {
    notInterested: 'NINT',
    unableToReach: 'UNTR',
    interested: 'INST',
    cancelled: 'CANC',
    scheduled: 'MSCH',
}
