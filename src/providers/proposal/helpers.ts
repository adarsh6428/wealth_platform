import {
    ILocalPValue,
    IPQueryConditionMaster,
    IPValue,
    ISavedInfo,
} from './types'

export const createSavedInfoByControlId = (savedInfo: ISavedInfo[]) =>
    savedInfo?.reduce(
        (acc, curr) => {
            acc[curr.PControlId] = curr.PValue
            return acc
        },
        {} as Record<string, string>
    )

export const createPValueByControlId = (pValue: IPValue[]) => {
    const pValueByControlIdSorted = pValue?.reduce(
        (acc, curr) => {
            acc[curr.ControlId] = [
                ...(acc[curr.ControlId] ?? []),
                { ...curr, show: true },
            ]
            return acc
        },
        {} as Record<string, ILocalPValue[]>
    )
    Object.entries(pValueByControlIdSorted).forEach(([key, value]) => {
        pValueByControlIdSorted[key] = value.sort(
            (a, b) => a.DisplaySequence - b.DisplaySequence
        )
    })
    return pValueByControlIdSorted
}

export const createDefaultPValue = (
    pValueByControlId: Record<string, ILocalPValue[]>
) => {
    const defaultValues = Object.entries(pValueByControlId).reduce(
        (acc, [key, value]) => {
            const defaultSelected = value.find((item) => item.DefaultSelected)
            if (!defaultSelected) return acc
            acc[key] = defaultSelected.Value
            return acc
        },
        {} as Record<string, string | number>
    )
    return defaultValues
}

export const createPQueryConditionMasterByControlId = (
    pQueryConditionMaster: IPQueryConditionMaster[] | undefined
) => {
    if (!pQueryConditionMaster) return
    return pQueryConditionMaster.reduce(
        (acc, curr) => {
            acc[curr.ControlIdChange] = [
                ...(acc[curr.ControlIdChange] ?? []),
                curr,
            ]
            return acc
        },
        {} as Record<string, IPQueryConditionMaster[]>
    )
}
