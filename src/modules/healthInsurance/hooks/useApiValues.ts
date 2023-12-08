import { useCallback } from 'react'
import { useHealthContext } from 'src/providers/health'

export type UpdateObjectFn = (key: string, value: string | object | []) => void

const useApiValues = (): UpdateObjectFn => {
    const { setApiHeaderData } = useHealthContext()

    const updateObject: UpdateObjectFn = useCallback(
        (key, value) => {
            setApiHeaderData((prevState) => ({
                ...prevState,
                [key]: value,
            }))
        },
        [setApiHeaderData]
    )

    return updateObject
}

export default useApiValues
