export const calculateAge = (date: string) => {
    const birthDateObject = new Date(date)
    const today = new Date()

    let calculatedAge = today.getFullYear() - birthDateObject.getFullYear()

    if (
        today <
        new Date(
            today.getFullYear(),
            birthDateObject.getMonth(),
            birthDateObject.getDate()
        )
    ) {
        calculatedAge -= 1
    }

    return calculatedAge
}
