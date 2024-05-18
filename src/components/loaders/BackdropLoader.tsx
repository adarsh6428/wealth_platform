import { Backdrop, BackdropProps, CircularProgressProps } from '@mui/material'
import { LottieAnimation } from '..'

interface IBackdropLoaderProps extends BackdropProps {
    circularProgressProps?: CircularProgressProps
}

export const BackdropLoader = ({
    circularProgressProps,
    ...props
}: IBackdropLoaderProps) => (
    <Backdrop sx={{ zIndex: 99999 }} {...props}>
        {/* <CircularProgress color="inherit" {...circularProgressProps} /> */}
        <LottieAnimation />
    </Backdrop>
)
