import { monthNames } from '../constants/constantValues'

export const getXdatesArray = (x: number): string[] => {
    const dates = []
    const today = new Date()

    for (let i = 0; i < x * 7; i += 1) {
        const date = new Date(today)
        date.setDate(today.getDate() - i)

        const day = date.getDate()
        const month = monthNames[date.getMonth()]
        const year = date.getFullYear().toString().slice(-2) // get last two digits of year
        const formattedDate = `${day.toString().padStart(2, '0')}-${month}-${year}`

        dates.push(formattedDate)
    }

    return dates
}
