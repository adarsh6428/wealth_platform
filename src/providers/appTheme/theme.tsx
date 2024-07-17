import { ThemeOptions, createTheme } from '@mui/material'
import { LinkProps } from '@mui/material/Link'
import React from 'react'
import {
    Link as RouterLink,
    LinkProps as RouterLinkProps,
    To,
} from 'react-router-dom'
import { RadioCheckedIcon } from 'src/components'
import { handleLaunchEmail, handleLaunchPhone } from 'src/utilities'
import { typography } from './typography'

const handleFlutterLink =
    (href: To, isNotLink: boolean) =>
    (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        if (!window.flutter_inappwebview || !isNotLink) return
        e.preventDefault()
        if (href.toString().startsWith('tel:')) {
            handleLaunchPhone(href.toString().replace('tel:', ''))
            return
        }
        if (href.toString().startsWith('mailto:')) {
            handleLaunchEmail({
                emailId: href.toString().replace('mailto:', ''),
            })
        }
    }

const LinkBehavior = React.forwardRef<
    HTMLAnchorElement,
    Omit<RouterLinkProps, 'to'> & { href: RouterLinkProps['to'] }
>((props, ref) => {
    const { href, onClick, ...other } = props
    const isNotLink =
        href?.toString().startsWith('tel:') ||
        href?.toString().startsWith('mailto:')
    // Map href (Material UI) -> to (react-router)
    return (
        <RouterLink
            ref={ref}
            to={href}
            onClick={onClick ?? handleFlutterLink(href, isNotLink)}
            {...other}
            role="link"
        />
    )
})

const colorScheme = {
    page: '#09161C',
    cards: '#1A2A30',
}
export const getTheme = () => {
    const baseTheme = createTheme({
        typography: {
            fontFamily: ['Inter', 'sans-serif'].join(','),

            allVariants: { letterSpacing: '0.038rem' },
        },
        palette: {
            primary: {
                main: '#006681',
                contrastText: config.primaryTxt,
                dark: '#1B4753',
            },
            secondary: {
                main: '#FFFFFF',
            },
            info: {
                main: '#009CC5',
                dark: '#0E86A6',
                light: '#33BADD',
            },
            warning: {
                main: '#C7BA26',
                contrastText: 'black',
                light: '#D7824F',
            },
            error: {
                main: '#FF7777',
                dark: '#FF8A00',
            },
            success: {
                main: '#004B30',
                contrastText: '#fff',
                light: '#268653',
            },
            text: {
                primary: config.primaryTxt,
                secondary: config.bannerTxt,
            },
            background: {
                default: colorScheme.page,
                paper: colorScheme.cards,
            },
            grey: {
                300: '#475569',
            },
            notification:{
                main: '#FFFFFF',
                backgroundColor: "#FF8A00",
            },
            divider: 'rgba(255, 255, 255, 0.30)', // '#CBD5E1',
            common: {
                black: '#000000',
                white: '#FFFFFF',
                lightgrey: '#94A3B8',
                primaryThemeLight: '#006681',
                income: 'rgba(0, 156, 197, 1)',
                spend: 'rgba(231, 97, 91, 1)',
                saving: 'rgba(28, 199, 244, 1)',
                wants: '#FF9652',
                others: '#E7615B',
                incomeLeft: '#3BB273',
                lightGreen: '#75FF93',
                yellow: '#FDFF9E',
                warning: '#D7824F',
                lightThemeBlue: '#1CC7F4',
                redWarning: '#F15959',
                greenWarm: '#268653',
                lightGreen2: '#5ECC76',
                darkBlue: '#003A4A',
                darkGreen: '#185A27',
                brightYellow: '#FFB800',
                themeBgGreen: '#00BF4D',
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
                        '.MuiPickersYear-yearButton': {
                            lineHeight: '1.5rem !important',
                            fontSize: '24px !important',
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
                    switchBase: {
                        '&.Mui-checked + .MuiSwitch-track': {
                            backgroundColor: baseTheme.palette.info.light,
                        },
                    },
                    root: {
                        padding: 8,
                    },
                    thumb: {
                        height: 14,
                        width: 14,
                        margin: 3,
                        backgroundColor: baseTheme.palette.info.light,
                    },
                    track: {
                        borderRadius: 55,
                        border: `2px solid ${baseTheme.palette.info.light}`,
                        backgroundColor: 'transparent',
                        opacity: 1,
                    },
                },
            },
            MuiRadio: {
                defaultProps: {
                    color: 'info',
                    checkedIcon: (
                        <RadioCheckedIcon color={baseTheme.palette.info.main} />
                    ),
                },
            },
            MuiOutlinedInput: {
                styleOverrides: {
                    root: {
                        backgroundColor: baseTheme.palette.background.default,
                        textTransform: 'initial',
                    },
                    // input: {
                    //     ':disabled': {
                    //         '-webkit-text-fill-color':
                    //             baseTheme.palette.common.white,
                    //     },
                    // },
                },
            },
            MuiSelect: {
                styleOverrides: {
                    // root: {
                    //     '&.Mui-disabled': {
                    //         color: baseTheme.palette.common.white,
                    //         '-webkit-text-fill-color':
                    //             baseTheme.palette.common.white,
                    //     },
                    // },

                    icon: {
                        color: baseTheme.palette.common.white,
                    },
                },
            },
            MuiInputBase: {
                styleOverrides: {
                    input: {
                        '&.Mui-disabled': {
                            color: baseTheme.palette.grey[700],
                            WebkitTextFillColor: baseTheme.palette.grey[700],
                        },
                        '&:-internal-autofill-selected': {
                            WebkitBoxShadow: `0 0 0 100px ${baseTheme.palette.background.default} inset !important`,
                            WebkitTextFillColor: baseTheme.palette.common.white,
                        },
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
                    {
                        props: { variant: 'contained' },
                        style: {
                            background: baseTheme.palette.info.dark,
                        },
                    },
                    {
                        props: { variant: 'text' },
                        style: {
                            color: baseTheme.palette.info.light,
                        },
                    },
                    {
                        props: { variant: 'outlined' },
                        style: {
                            border: `1px solid ${baseTheme.palette.info.dark}`,
                            color: baseTheme.palette.info.dark,
                        },
                    },
                ],
                defaultProps: {
                    disableElevation: true,
                    variant: 'contained',
                },
                styleOverrides: {
                    root: ({ ownerState }) => ({
                        ...(ownerState.variant === 'text'
                            ? {
                                  '&.Mui-disabled': {
                                      color: 'inherit',
                                      opacity: 0.4,
                                  },
                              }
                            : {
                                  borderRadius: 48,
                                  ':disabled': {
                                      color: baseTheme.palette.grey[400],
                                      backgroundColor:
                                          baseTheme.palette.grey[600],
                                  },
                              }),
                    }),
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
