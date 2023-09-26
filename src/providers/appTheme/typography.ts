import { Theme } from '@mui/material'
import { pxToRem } from 'src/utilities'

export const typography = (theme: Theme) => ({
    h1: {
        fontSize: pxToRem(48),
        fontWeight: 700,
    },
    h2: {
        fontSize: pxToRem(40),
        fontWeight: 700,
    },
    h3: {
        fontSize: pxToRem(32),
        fontWeight: 700,
    },
    h4: {
        fontSize: pxToRem(24),
        fontWeight: 700,
    },
    h5: {
        fontSize: pxToRem(20),
        fontWeight: 700,
        [theme.breakpoints.up('md')]: {
            fontSize: pxToRem(24),
        },
    },
    h6: {
        fontSize: pxToRem(16),
        fontWeight: 700,
    },
    subtitle1: {
        fontSize: pxToRem(28),
        fontWeight: 400,
    },
    subtitle2: {
        fontSize: pxToRem(24),
        fontWeight: 400,
    },
    body1: {
        fontSize: pxToRem(16),
        fontWeight: 400,
    },
    body2: {
        fontSize: pxToRem(14),
        fontWeight: 400,
    },
    button: {
        fontSize: pxToRem(16),
        fontWeight: 700,
    },
    caption: {
        fontSize: pxToRem(12),
        fontWeight: 300,
    },
    overline: {
        fontSize: pxToRem(14),
        fontWeight: 700,
    },
})
