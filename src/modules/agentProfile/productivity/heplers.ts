/* eslint-disable no-plusplus */

export const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
]
export const getMonthsBackwards = () => {
    const currentDate = new Date()
    const currentMonthIndex = currentDate.getMonth()
    const result = []

    for (let i = currentMonthIndex; i >= 0; i--) {
        result.push(i + 1)
    }

    for (let i = 11; i > currentMonthIndex; i--) {
        result.push(i + 1)
    }

    return result.splice(0, 3) // to include only last 3 months
}
