import {
    ILocalPValue,
    IPForm,
    IPFormObj,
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

export const createPFormObjForQuery = ({
    pForm,
    values,
    pValueByControlId,
}: {
    pForm: IPForm[] | undefined
    values: Record<string, string | number | undefined>
    pValueByControlId: Record<string, ILocalPValue[]> | undefined
}) => {
    const localPFormObj = (pForm ?? []).reduce(
        ({ show, enable, required, val }, current) => ({
            show: {
                ...show,
                [current.ControlId]: current.VisibleCondition !== 0,
            },
            enable: {
                ...enable,
                [current.ControlId]: current.EnableCondition !== 0,
            },
            required: {
                ...required,
                [current.ControlId]: current.RequiredFieldCondition !== 0,
            },
            val: {
                ...val,
                [current.ControlId]: values[current.ControlId],
            },
        }),
        {
            show: {} as Record<string, boolean>,
            enable: {} as Record<string, boolean>,
            required: {} as Record<string, boolean>,
            val: {} as Record<string, string | number | undefined>,
        }
    )
    const options = Object.entries(pValueByControlId ?? {}).reduce(
        (acc, [key, value]) => {
            const showOptionObj = value.reduce(
                (acc, curr) => ({
                    ...acc,
                    [curr.ControlId]: curr.show,
                }),
                {} as Record<string, boolean>
            )
            return { ...acc, [key]: showOptionObj }
        },
        {} as Record<string, Record<string, boolean>>
    )

    const pFormObj: IPFormObj = { ...localPFormObj, options }
    return pFormObj
}
