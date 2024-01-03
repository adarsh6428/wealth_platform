import { yupResolver } from '@hookform/resolvers/yup'
import { PropsWithChildren, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useQuery } from 'react-query'
import { LabelWithValue, getProposalFormSchema } from 'src/utilities'
import { ProposalContext } from '.'
import { FieldTypeArray } from './constants'
import {
    createDefaultPValue,
    createPQueryConditionMasterByControlId,
    createPValueByControlId,
    createSavedInfoByControlId,
} from './helpers'
import { useControlChange } from './hooks'
import { newPQueryConditionMaster } from './masters'
import { mockData } from './mockData'
import {
    IInitialProposalData,
    ILocalPForm,
    ILocalPValue,
    IPForm,
    IPQueryConditionMaster,
    IPValue,
} from './types'

export const ProposalProvider = ({ children }: PropsWithChildren) => {
    const [pForm, setPForm] = useState<IPForm[]>()
    const [initialData, setInitialData] = useState<IInitialProposalData>()
    const [activeStep, setActiveStep] = useState<number>(1)
    const [pFormDefaultValues, setPFormDefaultValues] =
        useState<Record<string, string | number>>()
    const [pValueByControlId, setPValueByControlId] =
        useState<Record<string, ILocalPValue[]>>()

    const form = useForm<Record<string, string | number | undefined>>({
        resolver: yupResolver(getProposalFormSchema(pForm)),
    })

    const handleResetFormWithDefaultValues = (
        initialData: IInitialProposalData
    ) => {
        if (!initialData?.PValue) return

        const pValue: IPValue[] = JSON.parse(initialData?.PValue)
        const pValueByControlId = createPValueByControlId(pValue)

        const defaultValues = Object.entries(pValueByControlId).reduce(
            (acc, [key, value]) => {
                const defaultSelected = value.find(
                    (item) => item.DefaultSelected
                )
                if (!defaultSelected) return acc
                acc[key] = defaultSelected.Value
                return acc
            },
            {} as Record<string, string | number>
        )

        setPFormDefaultValues(defaultValues)
        const savedInfo = JSON.parse(initialData?.SavedInfo)
        const savedValues = createSavedInfoByControlId(savedInfo)
        form.reset({ ...defaultValues, ...savedValues })
    }

    const getInitalProposalValues = useQuery(
        ['getProposalInitialData'],
        () => Promise.resolve(true),
        {
            onSuccess: () => {
                const response = mockData as IInitialProposalData
                setInitialData(response)
                const pForm = JSON.parse(response.PForm)
                const pValue: IPValue[] = JSON.parse(response.PValue)
                const ProdPremDetals = JSON.parse(response.ProdPremDetals)
                const SavedInfo = JSON.parse(response.SavedInfo)
                const PQueryConditionMaster = JSON.parse(
                    response.PQueryConditionMaster
                )
                const defaultValue = JSON.parse(response.defaultValue)

                console.log({
                    APIResponse: response,
                    pForm,
                    pValue,
                    PQueryConditionMaster,
                    ProdPremDetals,
                    SavedInfo,
                    defaultValue,
                })
                // setPForm(pForm)
                const pValueByControlId = createPValueByControlId(pValue)
                const defaultValues = createDefaultPValue(pValueByControlId)
                setPValueByControlId(pValueByControlId)
                handleResetFormWithDefaultValues(response)
                handleBulkChangeAction(
                    pForm,
                    createPQueryConditionMasterByControlId(
                        newPQueryConditionMaster
                    ),
                    defaultValues
                )
            },
            onError: (error) => console.log(error),
        }
    )

    // const pValueByControlId = useMemo(() => {
    //     if (!initialData?.PValue) return

    //     const pValue: IPValue[] = JSON.parse(initialData?.PValue)
    //     return createPValueByControlId(pValue)
    // }, [createPValueByControlId, initialData?.PValue])

    const stepGroups = useMemo(
        () =>
            pForm
                ?.filter(
                    (curr, index, self) =>
                        index ===
                        self.findIndex(
                            (item) => item.StepGroupID === curr.StepGroupID
                        )
                )
                .sort((a, b) => a.Sequence - b.Sequence)
                .map(({ StepGroupID, StepGroupName }) => ({
                    label: StepGroupName,
                    value: StepGroupID,
                })) as LabelWithValue<number>[] | undefined,
        [pForm]
    )

    const pages = useMemo(
        () => pForm?.filter((item) => item.ControlType === 'Page'),
        [pForm]
    )

    const groupAndRepeaterByPage = useMemo(() => {
        if (!pForm) return
        const groupsByPageSorted = pForm?.reduce(
            (acc, current) => {
                if (
                    current.ControlType === 'Group' ||
                    current.ControlType === 'Repeater'
                ) {
                    acc[current.ParentId] = [
                        ...(acc[current.ParentId] ?? []),
                        current,
                    ]
                }
                return acc
            },
            {} as Record<string, IPForm[]>
        )
        Object.entries(groupsByPageSorted).forEach(([key, value]) => {
            groupsByPageSorted[key] = value.sort(
                (a, b) => a.Sequence - b.Sequence
            )
        })
        return groupsByPageSorted
    }, [pForm])

    const pQueryConditionMasterObj = useMemo(() => {
        if (!initialData?.PQueryConditionMaster) return
        const PQueryConditionMaster =
            newPQueryConditionMaster as IPQueryConditionMaster[]
        // const PQueryConditionMaster = JSON.parse(
        //     initialData?.PQueryConditionMaster
        // ) as IPQueryConditionMaster[]
        return createPQueryConditionMasterByControlId(PQueryConditionMaster)
    }, [initialData?.PQueryConditionMaster])

    const { handleBulkChangeAction, handleControlChange } = useControlChange({
        pForm,
        pQueryConditionMasterObj,
        pFormDefaultValues,
        form,
        setPForm,
    })

    const fieldsByParentId = useMemo(() => {
        if (!pForm) return
        const fieldsByGroupSorted = pForm?.reduce(
            (acc, current) => {
                if (
                    current.ControlType &&
                    FieldTypeArray.includes(current.ControlType)
                ) {
                    acc[current.ParentId] = [
                        ...(acc[current.ParentId] ?? []),
                        {
                            ...current,
                            onChange: () =>
                                handleControlChange(current.ControlId),
                        },
                    ]
                }
                return acc
            },
            {} as Record<string, ILocalPForm[]>
        )
        Object.entries(fieldsByGroupSorted).forEach(([key, value]) => {
            fieldsByGroupSorted[key] = value.sort(
                (a, b) => a.Sequence - b.Sequence
            )
        })
        return fieldsByGroupSorted
    }, [handleControlChange, pForm])

    const value = useMemo(
        () => ({
            stepGroups,
            groupAndRepeaterByPage,
            pages,
            fieldsByParentId,
            activeStep,
            setActiveStep,
            pValueByControlId,
            pFormDefaultValues,
        }),
        [
            activeStep,
            fieldsByParentId,
            groupAndRepeaterByPage,
            pFormDefaultValues,
            pValueByControlId,
            pages,
            stepGroups,
        ]
    )
    return (
        <ProposalContext.Provider value={value}>
            <FormProvider {...form}>{children}</FormProvider>
        </ProposalContext.Provider>
    )
}
