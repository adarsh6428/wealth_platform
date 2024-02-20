export const trimCommaAndWhiteSpaces = (address: string) => {
    const trimmedString = address?.replace(/^[\s,]+/, '')
    const removedCommas = trimmedString?.replace(/[\s,]+$/, '')
    return removedCommas?.trimStart()?.trimEnd()
}
