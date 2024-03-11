import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

interface useOverrideBackProps {
    onBack: () => void
    shouldOverride: boolean
    defaultBack?: () => void
    onUnmount?: () => void
}

/** It is used to override the back button behavior in the app
 * @param onBack - function to be called when the back button is pressed
 * @param isBackActive - boolean to check if the back functionality should be overridden
 * @param defaultBack - function to be called when the back button is pressed and shouldOverride is false
 * @param onUnmount - function to be called when the component is unmounted
 */
export const useOverrideFlutterBack = ({
    onBack,
    shouldOverride,
    defaultBack,
    onUnmount,
}: useOverrideBackProps) => {
    const { key } = useLocation()
    const navigate = useNavigate()
    useEffect(() => {
        window.goBack = (NotQuit = true) => {
            if (shouldOverride) {
                onBack()
            } else if (defaultBack) {
                defaultBack()
            } else {
                navigate(-1)
            }
            return NotQuit
        }
        return () => {
            window.goBack = (NotQuit = true) => {
                if (onUnmount) {
                    onUnmount()
                } else navigate(-1)
                return NotQuit
            }
        }
    }, [shouldOverride, key, navigate, onBack, defaultBack, onUnmount])
    return null
}
