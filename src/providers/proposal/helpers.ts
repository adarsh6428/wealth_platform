import { bivaluesRegex, TProposalFormSchema } from 'src/utilities'
import {
    IDefaultValue,
    ILocalPValue,
    IPForm,
    IPFormObj,
    IPQueryConditionMaster,
    IPValue,
    ISavedInfo,
} from './types'

const parseRepeater = (value: unknown) => {
    if (Array.isArray(value)) return value
    if (typeof value === 'string') {
        try {
            return JSON.parse(value)
        } catch (error) {
            return []
        }
    }
    return []
}

export const createSavedInfoByControlId = (
    savedInfo: ISavedInfo[],
    repeaterFieldIds: string[] = []
) =>
    savedInfo?.reduce(
        (acc, curr) => {
            let value = curr.PValue
            if (repeaterFieldIds?.includes(curr.PControlId)) {
                value = parseRepeater(value)
            }
            acc[curr.PControlId] = value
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

export const createDefaultInputValue = (
    PFProductDefualtValue: IDefaultValue[]
) =>
    PFProductDefualtValue?.reduce(
        (acc, curr) => ({
            ...acc,
            [curr.ControlId]: curr.Defaultvalue,
        }),
        {} as Record<string, string | number>
    )

export const createDefaultPValue = (
    pValueByControlId: Record<string, ILocalPValue[]>,
    repeaterFieldIds: string[] = []
) => {
    const defaultValues = Object.entries(pValueByControlId).reduce(
        (acc, [key, value]) => {
            const defaultSelected = value.find((item) => item.DefaultSelected)
            if (!defaultSelected) return acc
            let defaultValue = defaultSelected.Value
            if (repeaterFieldIds?.includes(key)) {
                defaultValue = parseRepeater(defaultSelected.Value)
            }
            acc[key] = defaultValue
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

// used for updating query condition master with BI values i.e. change @values to actual values also referred as IOReplace
export const updateQueryConditionMasterWithBiValues = ({
    queryConditionMaster,
    BIValues,
}: {
    queryConditionMaster: IPQueryConditionMaster[]
    BIValues: Record<string, string>
}) => {
    const result = queryConditionMaster.map((item) => {
        const currQuery = item.Query
        const currQueryArr = currQuery.split(' ')
        const updatedQuery = currQueryArr
            .map((word) => {
                if (bivaluesRegex.test(word)) {
                    if (!BIValues[word])
                        console.log(`No BI value found for ${word}`)
                    return `"${BIValues[word] ?? word}"`
                }
                return word
            })
            .join(' ')

        return { ...item, Query: updatedQuery }
    })
    return result
}

export const createPFormObjForQuery = ({
    pForm,
    values,
    pValueOptionsByControlId,
}: {
    pForm: IPForm[] | undefined
    values: TProposalFormSchema
    pValueOptionsByControlId: Record<string, ILocalPValue[]> | undefined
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
            val: {} as TProposalFormSchema,
        }
    )

    // TODO: key needs to be checked in options
    const options = Object.entries(pValueOptionsByControlId ?? {}).reduce(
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
    console.log('localPFormObj', localPFormObj.val)
    const pFormObj: IPFormObj = { ...localPFormObj, options }
    return pFormObj
}
