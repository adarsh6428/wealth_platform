export const getLabelForActivitySchedule = (
    dataLength: number,
    index: number
) => {
    if (dataLength === 2) {
        return 'Original Appointment'
    }

    if (index === 0) {
        return 'Latest Reschedule'
    }

    const lastPoint = Math.floor(dataLength / 2) - 1
    if (index === lastPoint) {
        return 'Original Appointment'
    }

    return 'Rescheduled'
}
