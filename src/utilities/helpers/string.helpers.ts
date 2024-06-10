export const maskString = (
    str: string = '',
    mask = 5,
    maskChar: string = 'X'
) => {
    if (str.length <= mask) {
        return str
    }
    return str.slice(mask).padStart(str.length - 1, maskChar)
}

export const getFullGender = (gender: 'M' | 'F') => {
    switch (gender) {
        case 'M':
            return 'Male'
        case 'F':
            return 'Female'
        default:
            return 'Unknown'
    }
}
