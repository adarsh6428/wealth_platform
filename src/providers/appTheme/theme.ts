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
            info: {
                main: '#009CC5',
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
            common: {
                black: '#000000',
                white: '#FFFFFF',
            },
        },
    })
    return createTheme(baseTheme, {
        typography: typography(baseTheme),

        components: {
            MuiCssBaseline: {
                styleOverrides(theme) {
                    return {
                        'input::-webkit-outer-spin-button,input::-webkit-inner-spin-button':
                            {
                                '-webkit-appearance': 'none',
                                margin: 0,
                            },

                        'input[type=number]': {
                            '-moz-appearance': 'textfield',
                        },
                    }
                },
            },
            MuiPaper: {
                defaultProps: {
                    elevation: 0,
                },
            },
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
                defaultProps: {
                    disableElevation: true,
                },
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
            MuiCheckbox: {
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
