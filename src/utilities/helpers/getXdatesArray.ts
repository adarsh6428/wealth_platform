import { format, isAfter, isBefore, parse, startOfDay } from 'date-fns'
import { Nullable } from '../types'

export const getXdatesArray = (
    x: number,
    min: Nullable<string>,
    max: Nullable<string>
): string[] => {
    const dates = []
    const today = new Date()

    // Parse min and max dates
    const minDate = parse(min ?? '', 'dd-MM-yyyy', new Date())
    const maxDate = parse(max ?? '', 'dd-MM-yyyy', new Date())

    for (let i = 0; i < x * 7; i += 1) {
        const date = new Date(today)
        date.setDate(today.getDate() - i)

        // Check if date is within the specified range
        if (
            !isBefore(startOfDay(date), minDate) &&
            !isAfter(startOfDay(date), maxDate)
        ) {
            const formattedDate = format(date, 'dd-MMM-yy')
            dates.push(formattedDate)
        }

        // const formattedDate = format(date, 'dd-MMM-yy')
        // const day = date.getDate()
        // const month = monthNames[date.getMonth()]
        // const year = date.getFullYear().toString().slice(-2) // get last two digits of year
        // const formattedDate = `${day.toString().padStart(2, '0')}-${month}-${year}`
        // dates.push(formattedDate)
    }

    return dates
}
