import { Theme, useMediaQuery } from '@mui/material'

export const useViewPort = () => {
    const isMobile = useMediaQuery((theme: Theme) =>
        theme.breakpoints.down('md')
    )
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    return { isMobile, isDesktop }
}
