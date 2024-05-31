export const getPerformanceProgressBgColor = (comp: number, target: number) => {
    let backgroundColor

    if (comp / target < 0.4) {
        backgroundColor = 'common.redWarning'
    } else if (comp / target < 0.6) {
        backgroundColor = 'warning.light'
    } else {
        backgroundColor = 'success.light'
    }
    return backgroundColor
}
