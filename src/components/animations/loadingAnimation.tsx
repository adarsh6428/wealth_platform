import { Backdrop, BackdropProps, Stack, StackProps } from '@mui/material'
import { LottieRefCurrentProps } from 'lottie-react'
import { useRef } from 'react'
import { LottieAnimation } from '.'

interface ILoadingAnimationProps {
    containerProps?: StackProps
}
export const LoadingAnimation = ({
    containerProps,
    sx,
    ...props
}: ILoadingAnimationProps & Omit<BackdropProps, 'open'>) => {
    const ref = useRef<LottieRefCurrentProps>(null)
    ref.current?.setSpeed(3)
    return (
        <Backdrop sx={{ zIndex: -1, ...sx }} {...props} open>
            <Stack height={160} width={160} {...containerProps}>
                <LottieAnimation />
            </Stack>
        </Backdrop>
    )
}
