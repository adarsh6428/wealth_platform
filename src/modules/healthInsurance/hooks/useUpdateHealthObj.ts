import { useCallback } from 'react'
import {
    IHealthApiSetObjectState,
    useHealthContext,
} from 'src/providers/health'

export type UpdateObjectFn = (key: string, value: string | object | []) => void

export const useHealthApiValues = (): UpdateObjectFn => {
    const { setApiHealthData } = useHealthContext()

    const updateHealthObject: UpdateObjectFn = useCallback(
        (key, value) => {
            setApiHealthData(
                (prevState) =>
                    ({
                        ...prevState,
                        [key]: value,
                    }) as IHealthApiSetObjectState
            )
        },
        [setApiHealthData]
    )

    return updateHealthObject
}
