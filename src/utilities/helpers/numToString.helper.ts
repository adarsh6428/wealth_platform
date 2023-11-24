const a = [
    '',
    'one ',
    'two ',
    'three ',
    'four ',
    'five ',
    'six ',
    'seven ',
    'eight ',
    'nine ',
    'ten ',
    'eleven ',
    'twelve ',
    'thirteen ',
    'fourteen ',
    'fifteen ',
    'sixteen ',
    'seventeen ',
    'eighteen ',
    'nineteen ',
]
const b = [
    '',
    '',
    'twenty',
    'thirty',
    'forty',
    'fifty',
    'sixty',
    'seventy',
    'eighty',
    'ninety',
]

export function numberInWords(no: number) {
    const num = no.toString()
    if (num.length > 9) return 'overflow'
    const n = `000000000${num}`
    const groups = n
        .substring(n.length - 9)
        .match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/)

    if (!groups) return 'Invalid input'

    let str = ''

    str +=
        groups[1] !== '00'
            ? `${a[Number(groups[1])] || b[Number(groups[1][0])]} crore `
            : ''
    str +=
        groups[2] !== '00'
            ? `${a[Number(groups[2])] || b[Number(groups[2][0])]} lakh `
            : ''
    str +=
        groups[3] !== '00'
            ? `${a[Number(groups[3])] || b[Number(groups[3][0])]} thousand `
            : ''
    str += groups[4] !== '0' ? `${a[Number(groups[4])]} hundred ` : ''
    str +=
        groups[5] !== '00'
            ? `${str !== '' ? 'and ' : ''}${
                  a[Number(groups[5])] || b[Number(groups[5][0])]
              } only `
            : ''

    return str.trim()
}
