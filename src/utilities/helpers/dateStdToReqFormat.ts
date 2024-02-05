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

export function convertTimestampDOB(timestamp: string): string {
    // date fomat 25th May, 1989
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
    const year = date.getFullYear()
    const formattedDate = `${dayWithSuffix(
        date.getDate()
    )} ${monthAbbreviation}, ${year}`
    return formattedDate
}
