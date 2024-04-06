/**
 *
 * @param px
 * @param baseNumber
 * @returns string of number converted to rem
 */
export function pxToRem(px: number, baseNumber = 16) {
    return `${px / baseNumber}rem`
}

/**
 *
 * @param r
 * @param g
 * @param b
 * @param n
 * @returns
 */
export const generateColorPallets = (
    r: number,
    g: number,
    b: number,
    n: number
): string[] =>
    new Array(n).fill(0).map((_, i) => {
        const colorMargin = i * 20
        if (
            r + colorMargin > 350 ||
            g + colorMargin > 350 ||
            b + colorMargin > 350
        ) {
            return `rgb(350, 350, 350)`
        }
        return `rgb(${r + colorMargin}, ${g + colorMargin}, ${b + colorMargin})`
    })
