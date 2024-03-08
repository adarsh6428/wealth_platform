import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

interface useOverrideBackProps {
    onBack: () => void
    shouldOverride: boolean
}

/** It is used to override the back button behavior in the app
 * @param onBack - function to be called when the back button is pressed
 * @param isBackActive - boolean to check if the back functionality should be overridden
 */
export const useOverrideFlutterBack = ({
    onBack,
    shouldOverride,
}: useOverrideBackProps) => {
    const { key } = useLocation()
    const navigate = useNavigate()
    useEffect(() => {
        window.goBack = (NotQuit = true) => {
            if (shouldOverride) {
                onBack()
            } else {
                navigate(-1)
            }
            return NotQuit
        }
        return () => {
            window.goBack = (NotQuit = true) => {
                navigate(-1)
                return NotQuit
            }
        }
    }, [shouldOverride, key, navigate, onBack])
    return null
}
