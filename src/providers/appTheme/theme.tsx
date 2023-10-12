import { createTheme, ThemeOptions } from '@mui/material'
import { LinkProps } from '@mui/material/Link'
import React from 'react'
import {
    Link as RouterLink,
    LinkProps as RouterLinkProps,
} from 'react-router-dom'
import { typography } from './typography'

const LinkBehavior = React.forwardRef<
    HTMLAnchorElement,
    Omit<RouterLinkProps, 'to'> & { href: RouterLinkProps['to'] }
>((props, ref) => {
    const { href, ...other } = props
    // Map href (Material UI) -> to (react-router)
    return <RouterLink ref={ref} to={href} {...other} role="link" />
})

export const getTheme = () => {
    const baseTheme = createTheme({
        typography: {
            fontFamily: ['Inter', 'sans-serif'].join(','),
        },
        palette: {
            primary: {
                main: '#006681',
                contrastText: config.primaryTxt,
            },
            secondary: {
                main: '#FFFFFF',
            },
            info: {
                main: '#009CC5',
            },
            warning: {
                main: '#C7BA26',
                contrastText: 'black',
            },
            success: {
                main: '#004B30',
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
                                WebkitAppearance: 'none',
                                margin: 0,
                            },

                        'input[type=number]': {
                            MozAppearance: 'textfield',
                        },
                        '.hide-scrollbars': {
                            '&::-webkit-scrollbar': {
                                width: 0,
                                background: 'transparent',
                            },
                            '&::-webkit-scrollbar-thumb': {
                                background: 'transparent',
                            },
                        },
                    }
                },
            },
            MuiPaper: {
                defaultProps: {
                    elevation: 0,
                },
            },
            MuiLink: {
                defaultProps: {
                    component: LinkBehavior,
                } as LinkProps,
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
                variants: [
                    {
                        props: { variant: 'darkOutlined' },
                        style: {
                            background: '#09161C',
                            border: '1px solid white',
                        },
                    },
                ],
                defaultProps: {
                    disableElevation: true,
                },
                styleOverrides: {
                    root: { borderRadius: 48 },
                },
            },
            MuiButtonBase: {
                defaultProps: {
                    LinkComponent: LinkBehavior,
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
declare module '@mui/material/Button' {
    interface ButtonPropsVariantOverrides {
        darkOutlined: true
    }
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
