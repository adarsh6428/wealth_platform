import { ThemeOptions, createTheme } from '@mui/material'
import { typography } from './typography'

export const getTheme = () => {
    const baseTheme = createTheme({
        palette: {
            primary: {
                main: '#003A4A',
                contrastText: config.primaryTxt,
            },
            secondary: {
                main: '#FFFFFF',
            },
            text: {
                primary: config.primaryTxt,
                secondary: config.bannerTxt,
            },
            background: {
                default: config.bodyBackground,
                paper: '#003A4A',
            },
            divider: '#CBD5E1',
        },
    })
    return createTheme(baseTheme, {
        typography: typography(baseTheme),
        components: {
            MuiSwitch: {
                defaultProps: {
                    color: 'secondary',
                },
                styleOverrides: {
                    root: {
                        padding: 8,
                    },
                    thumb: {
                        height: 16,
                        width: 16,
                        margin: 2,
                    },
                    track: {
                        borderRadius: 48,
                    },
                },
            },
            MuiRadio: {
                defaultProps: {
                    color: 'secondary',
                },
            },
            MuiOutlinedInput: {
                styleOverrides: {
                    root: {
                        backgroundColor: baseTheme.palette.background.default,
                        textTransform: 'initial',
                    },
                },
            },
            MuiButton: {
                styleOverrides: {
                    root: { borderRadius: 48 },
                },
            },
            MuiDialog: {
                defaultProps: {
                    scroll: 'paper',
                },
            },
            MuiIconButton: {
                defaultProps: {
                    color: 'secondary',
                },
            },
        } as ThemeOptions['components'],
    })
}

const config = {
    bodyBackground: '#09161C',
    'primary-bg': '#09161C',
    'secondary-bg': '#FFFFFF',
    bannerTxt: '#54565b',
    primaryTxt: '#FFFFFF',
    primaryLabel: '#FFFFFF',
    secondary: '#FFFFFF',
}
