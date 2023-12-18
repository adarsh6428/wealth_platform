import {
    Backdrop,
    BackdropProps,
    CircularProgress,
    CircularProgressProps,
} from '@mui/material'

interface IBackdropLoaderProps extends BackdropProps {
    circularProgressProps?: CircularProgressProps
}

export const BackdropLoader = ({
    circularProgressProps,
    ...props
}: IBackdropLoaderProps) => (
    <Backdrop sx={{ zIndex: 99999 }} {...props}>
        <CircularProgress color="inherit" {...circularProgressProps} />
    </Backdrop>
)
