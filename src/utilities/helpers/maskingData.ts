export const maskPhoneNumber = (phoneNumber: string): string => {
    const visibleDigits = 4
    const maskedPart = '*'.repeat(phoneNumber.length - visibleDigits)
    const visiblePart = phoneNumber.slice(-visibleDigits)
    return `${maskedPart}${visiblePart}`
}

export const maskEmail = (email: string): string => {
    const [username, domain] = email.split('@')
    const maskedUsername =
        !!username.length && username.length > 3
            ? `${'*'.repeat(username.length - 3)}${username.slice(-3)}`
            : username
    return `${maskedUsername}@${domain}`
}
