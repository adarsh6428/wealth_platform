import { differenceInYears, format, isToday, isYesterday } from 'date-fns'
import { dayNames, monthNames } from '../constants/constantValues'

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

    const monthAbbreviation = monthNames[date.getMonth()]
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

export const formatedDateAndTime = (
    isoString: string
): { time: string; formattedDate: string; dayOfWeek: string } => {
    // This is for format of
    // Time: hh:mm am/pm e.g. 10:30 AM
    // Date: dd-MMM-yy e.g. 27-May-24

    const date = new Date(isoString)
    const hours = date.getHours()
    const minutes = date.getMinutes()
    const ampm = hours >= 12 ? 'PM' : 'AM'
    const formattedHours = hours % 12 || 12 // convert 0 to 12 for AM
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes
    const time = `${formattedHours}:${formattedMinutes} ${ampm}`

    const day = date.getDate()
    const month = monthNames[date.getMonth()]
    const year = date.getFullYear().toString().slice(-2) // get last two digits of year
    const formattedDate = `${day}-${month}-${year}`
    const dayOfWeek = dayNames[date.getDay()]

    return { time, formattedDate, dayOfWeek }
}

export const getDayOfWeekFromDate = (dateString: string): string => {
    // This is for returning day from dd-MMM-yy format
    const [day, month, year] = dateString.split('-')
    const monthIndex = monthNames.indexOf(month) // Get the index of the month
    const date = new Date(
        parseInt(`20${year}`, 10),
        monthIndex,
        parseInt(day, 10)
    ) // Create a new Date object
    const dayOfWeek = dayNames[date.getDay()] // Get the day of the week
    return dayOfWeek
}

export const formatDate = (dateString: Date | null): string | null => {
    const date = new Date(dateString ?? '')
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0') // getMonth() returns month from 0 to 11
    const year = String(date.getFullYear()).slice(-2) // Get last 2 digits of the year

    return `${day}-${month}-${year}`
}
