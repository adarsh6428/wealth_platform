import { differenceInYears, format, isToday, isYesterday } from 'date-fns'

export function convertTimestamp(timestamp: string): string {
    const date = new Date(timestamp)

    const dayWithSuffix = (day: number) => {
        if (day >= 11 && day <= 13) {
            return `${day}th`
        }
        switch (day % 10) {
            case 1:
                return `${day}st`
            case 2:
                return `${day}nd`
            case 3:
                return `${day}rd`
            default:
                return `${day}th`
        }
    }

    const months = [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec',
    ]
    const monthAbbreviation = months[date.getMonth()]
    const year = date.getFullYear() % 100
    const formattedDate = `${dayWithSuffix(
        date.getDate()
    )} ${monthAbbreviation}, ${year}`
    return formattedDate
}

export function formatDateRelative(d: string) {
    if (isToday(new Date(d))) {
        return `Today, ${format(new Date(d), 'KK:mm a')}`
    }

    if (isYesterday(new Date(d))) {
        return `Yesterday, ${format(new Date(d), 'KK:mm a')}`
    }

    return format(new Date(d), 'dd-MMM-yy, KK:mm a')
}

export const getFriendlyDateOfMonth = (sipDate: number) => {
    const date = sipDate ?? 0
    if (date > 3 && date < 21) {
        return `${date}th`
    }
    const num = date?.toString()
    const lastDigit = num.charAt(num.length - 1)
    switch (lastDigit) {
        case '1':
            return `${date}st`
        case '2':
            return `${date}nd`
        case '3':
            return `${date}rd`
        default:
            return `${date}th`
    }
}

export const getDifferenceInYearsFromNow = (date: Date | string) =>
    differenceInYears(new Date(), new Date(date))
