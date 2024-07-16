export const getCurrentDate = () => {
    const date = new Date()

    const day = date.getDate()
    const month = date.getMonth() + 1
    const year = date.getFullYear()

    if (
        typeof day !== 'number' ||
        typeof month !== 'number' ||
        typeof year !== 'number'
    ) {
        throw new TypeError('Date components are not numbers')
    }

    const dayString = day < 10 ? `0${day}` : day.toString()
    const monthString = month < 10 ? `0${month}` : month.toString()

    // date string in DD-MM-YYYY format
    return `${dayString}-${monthString}-${year}`
}
