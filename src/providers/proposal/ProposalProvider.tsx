/* eslint-disable no-eval */
import { yupResolver } from '@hookform/resolvers/yup'
import { Button } from '@mui/material'
import { PropsWithChildren, useCallback, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useQuery } from 'react-query'
import { LabelWithValue, getProposalFormSchema } from 'src/utilities'
import { ProposalContext } from '.'
import { FieldTypeArray } from './constants'
import { newPQueryConditionMaster } from './masters'
import { mockData } from './mockData'
import {
    IInitialProposalData,
    ILocalPForm,
    ILocalPValue,
    IPForm,
    IPQueryConditionMaster,
    IPValue,
    ISavedInfo,
} from './types'

type updateFormKey = keyof Pick<
    IPForm,
    'VisibleCondition' | 'EnableCondition' | 'RequiredFieldCondition'
>
type PartialRecord<K extends updateFormKey, T> = Partial<Record<K, T>>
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

    const createSavedInfoByControlId = useCallback(
        (savedInfo: ISavedInfo[]) =>
            savedInfo?.reduce(
                (acc, curr) => {
                    acc[curr.PControlId] = curr.PValue
                    return acc
                },
                {} as Record<string, string>
            ),
        []
    )

    const createPValueByControlId = useCallback((pValue: IPValue[]) => {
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
    }, [])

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
                setPForm(pForm)
                handleResetFormWithDefaultValues(response)
                setPValueByControlId(createPValueByControlId(pValue))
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
        return PQueryConditionMaster.reduce(
            (acc, curr) => {
                acc[curr.ControlIdChange] = [
                    ...(acc[curr.ControlIdChange] ?? []),
                    curr,
                ]
                return acc
            },
            {} as Record<string, IPQueryConditionMaster[]>
        )
    }, [initialData?.PQueryConditionMaster])

    const { handleControlChange, queryMasterListExecution } = useMemo(() => {
        const handleQueryExecution = (
            data: (IPForm & { value: string | number | undefined })[],
            query: string,
            isAttribute: boolean = false
        ) => {
            const start = performance.now()
            const change = (ControlId: string) => handleControlChange(ControlId)
            const showerroroncontrol = (
                ControlId: string,
                message: string,
                isErrorFromConditionMaster: boolean
            ) => {
                const error = {
                    message,
                }
                form.setError(ControlId, error)
            }
            const removeerroroncontrol = (ControlId: string) => {
                form.setError(ControlId, {})
            }

            const { show, enable, required, val } = data.reduce(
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
                        [current.ControlId]:
                            current.RequiredFieldCondition !== 0,
                    },
                    val: {
                        ...val,
                        [current.ControlId]: current.value,
                    },
                }),
                {
                    show: {} as Record<string, boolean>,
                    enable: {} as Record<string, boolean>,
                    required: {} as Record<string, boolean>,
                    val: {} as Record<string, string | number | undefined>,
                }
            )
            let result = false
            try {
                result = !!eval(`true`)
            } catch (error) {
                console.log('error', query, { isAttribute }, error)
                result = false
            }
            if (!isAttribute) {
                const end = performance.now()
                console.log({ QueryExecutionTime: end - start })

                return { result }
            }
            const updatedData = data.map((field) => {
                const key = field.ControlId
                // form.setValue(key, val[key])
                const { value: fieldValue, ...rest } = field

                const VisibleCondition = show[key] ? 1 : 0
                const EnableCondition = enable[key] ? 1 : 0
                const RequiredFieldCondition = required[key] ? 1 : 0
                return {
                    ...rest,
                    VisibleCondition,
                    EnableCondition,
                    RequiredFieldCondition,
                }
            })
            form.reset(val)
            const end = performance.now()
            console.log({ QueryExecutionTimeWithAttribute: end - start })
            return { updatedData, result }
        }
        const queryMasterListExecution = (
            ControlId: string,
            pform: IPForm[]
        ) => {
            let updatedPForm = pform
            const queryMasterList = pQueryConditionMasterObj?.[ControlId]
            if (!queryMasterList) return updatedPForm
            const formValues = form.getValues()

            const pFormWithValue = updatedPForm?.map((item) => ({
                ...item,
                value: formValues[item.ControlId],
            }))
            const updateForm = (
                queryMaster: IPQueryConditionMaster,
                update: PartialRecord<updateFormKey, number>
            ) => {
                updatedPForm = updatedPForm?.map((item) => {
                    if (item.ControlId !== queryMaster.ControlIdAction) {
                        return item
                    }
                    return {
                        ...item,
                        ...update,
                    }
                })
            }
            const onHide = (
                queryMaster: IPQueryConditionMaster,
                update: PartialRecord<updateFormKey, number>
            ) => {
                updateForm(queryMaster, update)
                const defaultValue =
                    pFormDefaultValues?.[queryMaster.ControlIdAction]
                if (defaultValue !== undefined) {
                    form.setValue(queryMaster.ControlIdAction, defaultValue)
                }
            }
            const handleCopy = (queryMaster: IPQueryConditionMaster) => {
                const value = form.getValues(queryMaster.PrePopulateValue ?? '')
                if (value !== undefined) {
                    form.setValue(queryMaster.ControlIdAction, value)
                }
            }
            queryMasterList.forEach((queryMaster) => {
                const operationList = queryMaster?.Action?.split('|')
                const { Query } = queryMaster

                const { updatedData, result } = handleQueryExecution(
                    pFormWithValue ?? [],
                    Query,
                    operationList.includes('attribute')
                )
                if (updatedData) updatedPForm = updatedData

                operationList.forEach((operation) => {
                    if (operation !== 'attribute') {
                        if (result) {
                            switch (operation) {
                                case 'show':
                                    updateForm(queryMaster, {
                                        VisibleCondition: 1,
                                    })
                                    break
                                case 'hide':
                                    onHide(queryMaster, { VisibleCondition: 0 })
                                    break
                                case 'enable':
                                    updateForm(queryMaster, {
                                        EnableCondition: 1,
                                    })
                                    break
                                case 'disable':
                                    updateForm(queryMaster, {
                                        EnableCondition: 0,
                                    })
                                    break
                                case 'required':
                                    updateForm(queryMaster, {
                                        RequiredFieldCondition: 1,
                                    })
                                    break
                                case 'notrequired':
                                    updateForm(queryMaster, {
                                        RequiredFieldCondition: 0,
                                    })
                                    break
                                case 'copy':
                                    handleCopy(queryMaster)
                                    break
                                default:
                                    break
                            }
                        } else {
                            // Do something when result is false
                            updateForm(queryMaster, {
                                VisibleCondition: 1,
                                EnableCondition: 1,
                            })
                        }
                    }
                })
            })
            return updatedPForm
        }
        const handleControlChange = (ControlId: string) => {
            const updatedPForm = queryMasterListExecution(
                ControlId,
                pForm ?? []
            )
            setPForm(updatedPForm)
        }
        return {
            handleControlChange,
            queryMasterListExecution,
        }
    }, [form, pForm, pFormDefaultValues, pQueryConditionMasterObj])

    const handleBulkChangeAction = useCallback(async () => {
        let updatedPForm = pForm ?? []
        const fields = pForm?.filter(
            (item) =>
                item.VisibleCondition !== 0 &&
                FieldTypeArray.includes(item.ControlType ?? '')
        )

        fields?.forEach((field, index) => {
            console.log(index)

            try {
                const start = performance.now()
                updatedPForm = queryMasterListExecution(
                    field.ControlId,
                    updatedPForm
                )
                const end = performance.now()
                console.log({ time: end - start })

                // await new Promise((resolve) => setTimeout(resolve, 10))
            } catch (error) {
                console.log('for loop error', error)
            }
        })
        console.log({ length: fields?.length, updatedPForm })
        setPForm(updatedPForm)
    }, [queryMasterListExecution, pForm])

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
            pFromDefaultValues: pFormDefaultValues,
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
            <Button onClick={handleBulkChangeAction}>Bulk Test</Button>
            <FormProvider {...form}>{children}</FormProvider>
        </ProposalContext.Provider>
    )
}
