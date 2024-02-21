import Lottie, { LottieRefCurrentProps } from 'lottie-react'
import { useRef } from 'react'
import animation from '../../../public/assets/lottie-animations/loading-icon.json'

export const LottieAnimation = () => {
    const ref = useRef<LottieRefCurrentProps>(null)
    ref.current?.setSpeed(3)
    return (
        <Lottie
            onDOMLoaded={() => ref.current?.setSpeed(3)}
            lottieRef={ref}
            loop
            animationData={animation}
        />
    )
}
