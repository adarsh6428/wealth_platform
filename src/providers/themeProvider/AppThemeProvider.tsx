import { CssBaseline, ThemeProvider } from '@mui/material'
import { FC, PropsWithChildren } from 'react'
import { getTheme } from './theme'

export const AppThemeProvider: FC<PropsWithChildren> = ({ children }) => {
    const theme = getTheme()

    if (theme === null) return null
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </ThemeProvider>
    )
}
