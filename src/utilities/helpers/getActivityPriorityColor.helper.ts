export const getActivityPriorityColor = (
    priority: 'HIGH' | 'MEDIUM' | 'LOW'
) => {
    switch (priority) {
        case 'HIGH':
            return 'common.others'
        case 'MEDIUM':
            return 'warning.light'
            return
        case 'LOW':
            return 'warning.main'
        default:
            return 'common.white'
    }
}
