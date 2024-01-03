/* eslint-disable no-eval */
import { useCallback, useMemo } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { FieldsWithRepeater } from '../constants'
import { IPForm, IPFormObj, IPQueryConditionMaster } from '../types'

interface IUseControlChange {
    form: UseFormReturn<Record<string, string | number | undefined>>
    pForm: IPForm[] | undefined
    pFormDefaultValues: Record<string, string | number> | undefined
    pQueryConditionMasterObj:
        | Record<string, IPQueryConditionMaster[]>
        | undefined
    setPForm: (pForm: IPForm[] | undefined) => void
}

export const useControlChange = ({
    form,
    pForm,
    pFormDefaultValues,
    pQueryConditionMasterObj,
    setPForm,
}: IUseControlChange) => {
    const { handleControlChange, queryMasterListExecution } = useMemo(() => {
        const handleQueryExecution = (
            pFormObj: IPFormObj,
            query: string,
            isAttribute: boolean = false
        ) => {
            const start = performance.now()
            const change = handleControlChange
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

            const { show, enable, required, val } = pFormObj
            let result = false
            try {
                result = !!eval(query)
            } catch (error) {
                console.log('error', query, { isAttribute }, error)
                result = false
            }
            if (!isAttribute) {
                const end = performance.now()
                console.log({ QueryExecutionTime: end - start })
                return { result }
            }
            return { updatedDataObj: pFormObj, result }
        }
        const queryMasterListExecution = (
            ControlId: string,
            pFormObj: IPFormObj,
            queryMasterList: IPQueryConditionMaster[],
            pFormDefaultValues: Record<string, string | number> | undefined
        ) => {
            let updatedPFormObj = pFormObj

            if (!queryMasterList) return updatedPFormObj

            const onHide = (queryMaster: IPQueryConditionMaster) => {
                updatedPFormObj.show[queryMaster.ControlIdAction] = false
                // if (ControlId === 'Drd_DiagnosedBefore60') debugger
                const defaultValue =
                    pFormDefaultValues?.[queryMaster.ControlIdAction]
                if (defaultValue !== undefined) {
                    updatedPFormObj.val[queryMaster.ControlIdAction] =
                        defaultValue
                }
            }
            const handleCopy = (queryMaster: IPQueryConditionMaster) => {
                const value = updatedPFormObj.val[ControlId]
                if (value !== undefined) {
                    updatedPFormObj.val[queryMaster.ControlIdAction] = value
                }
            }
            queryMasterList.forEach((queryMaster) => {
                const operationList = queryMaster?.Action?.split('|')
                const { Query } = queryMaster

                const { updatedDataObj, result } = handleQueryExecution(
                    updatedPFormObj,
                    Query,
                    operationList.includes('attribute')
                )
                if (updatedDataObj) updatedPFormObj = updatedDataObj

                operationList.forEach((operation) => {
                    if (operation !== 'attribute') {
                        if (result) {
                            switch (operation) {
                                case 'show':
                                    updatedPFormObj.show[
                                        queryMaster.ControlIdAction
                                    ] = true
                                    break
                                case 'hide':
                                    onHide(queryMaster)
                                    break
                                case 'enable':
                                    updatedPFormObj.enable[
                                        queryMaster.ControlIdAction
                                    ] = true
                                    break
                                case 'disable':
                                    updatedPFormObj.enable[
                                        queryMaster.ControlIdAction
                                    ] = false

                                    break
                                case 'required':
                                    updatedPFormObj.required[
                                        queryMaster.ControlIdAction
                                    ] = true
                                    break
                                case 'notrequired':
                                    updatedPFormObj.enable[
                                        queryMaster.ControlIdAction
                                    ] = false

                                    break
                                case 'copy':
                                    handleCopy(queryMaster)
                                    break
                                default:
                                    break
                            }
                        } else {
                            // Do something when result is false
                            updatedPFormObj.show[queryMaster.ControlIdAction] =
                                true
                            updatedPFormObj.enable[
                                queryMaster.ControlIdAction
                            ] = true
                        }
                    }
                })
            })
            return updatedPFormObj
        }
        const handleControlChange = (ControlId: string) => {
            const queryMasterList = pQueryConditionMasterObj?.[ControlId]
            if (!queryMasterList) return
            const values = form.getValues()
            const pFormObj: IPFormObj = (pForm ?? []).reduce(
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

            const updatedPFormObj = queryMasterListExecution(
                ControlId,
                pFormObj,
                queryMasterList,
                pFormDefaultValues
            )
            const updatedFormData = pForm?.map((field) => {
                const key = field.ControlId

                const VisibleCondition = updatedPFormObj.show[key] ? 1 : 0
                const EnableCondition = updatedPFormObj.enable[key] ? 1 : 0
                const RequiredFieldCondition = updatedPFormObj.required[key]
                    ? 1
                    : 0
                return {
                    ...field,
                    VisibleCondition,
                    EnableCondition,
                    RequiredFieldCondition,
                }
            })
            form.reset(updatedPFormObj.val, {
                keepErrors: true,
                keepTouched: true,
            })
            setPForm(updatedFormData)
        }
        return {
            handleControlChange,
            queryMasterListExecution,
        }
    }, [form, pForm, pFormDefaultValues, pQueryConditionMasterObj, setPForm])

    const handleBulkChangeAction = useCallback(
        async (
            pFormData?: IPForm[],
            pQueryConditionMasterParam?: Record<
                string,
                IPQueryConditionMaster[]
            >,
            pFormDefaultValuesParam?: Record<string, string | number>
        ) => {
            const localPForm = pFormData ?? pForm
            const localPQueryConditionMasterObj =
                pQueryConditionMasterParam ?? pQueryConditionMasterObj
            const localPFormDefaultValues =
                pFormDefaultValuesParam ?? pFormDefaultValues
            const fields = localPForm?.filter(
                (item) =>
                    item.VisibleCondition !== 0 &&
                    FieldsWithRepeater.includes(item.ControlType ?? '')
            )

            const values = form.getValues()
            let pFormObj: IPFormObj = (localPForm ?? []).reduce(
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

            fields?.forEach((field) => {
                const queryMasterList =
                    localPQueryConditionMasterObj?.[field.ControlId]
                if (queryMasterList) {
                    try {
                        pFormObj = queryMasterListExecution(
                            field.ControlId,
                            pFormObj,
                            queryMasterList,
                            localPFormDefaultValues
                        )
                    } catch (error) {
                        console.log('error in bulk change', error)
                    }
                }
            })
            const updatedFormData = localPForm?.map((field) => {
                const key = field.ControlId

                const VisibleCondition = pFormObj.show[key] ? 1 : 0
                const EnableCondition = pFormObj.enable[key] ? 1 : 0
                const RequiredFieldCondition = pFormObj.required[key] ? 1 : 0
                return {
                    ...field,
                    VisibleCondition,
                    EnableCondition,
                    RequiredFieldCondition,
                }
            })

            form.reset(pFormObj.val, { keepErrors: true, keepTouched: true })
            console.log({ length: fields?.length, pFormObj })
            setPForm(updatedFormData)
        },
        [
            form,
            pForm,
            pFormDefaultValues,
            pQueryConditionMasterObj,
            queryMasterListExecution,
            setPForm,
        ]
    )
    return { handleBulkChangeAction, handleControlChange }
}
