/* eslint-disable no-eval */
import { useCallback, useMemo } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { TProposalFormSchema } from 'src/utilities'
import { FieldsWithRepeater } from '../constants'
import { createPFormObjForQuery } from '../helpers'
import {
    BulkChangeActionProps,
    ILocalPValue,
    IPForm,
    IPFormObj,
    IPQueryConditionMaster,
} from '../types'

interface IUseControlChange {
    form: UseFormReturn<TProposalFormSchema>
    pForm: IPForm[] | undefined
    pFormDefaultValues: Record<string, string | number> | undefined
    pQueryConditionMasterObj:
        | Record<string, IPQueryConditionMaster[]>
        | undefined
    setPForm: (pForm: IPForm[] | undefined) => void
    pValueByControlId?: Record<string, ILocalPValue[]>
    setPValueByControlId: React.Dispatch<
        React.SetStateAction<Record<string, ILocalPValue[]> | undefined>
    >
}

export const useControlChange = ({
    form,
    pForm,
    pFormDefaultValues,
    pQueryConditionMasterObj,
    setPForm,
    pValueByControlId,
    setPValueByControlId,
}: IUseControlChange) => {
    const { handleControlChange, queryMasterListExecution } = useMemo(() => {
        const handleQueryExecution = (
            pFormObj: IPFormObj,
            query: string,
            isAttribute: boolean = false
        ) => {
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

            const { show, enable, required, val, options } = pFormObj
            let result = false
            try {
                result = !!eval(query)
            } catch (error) {
                console.log('error', query, { isAttribute }, error)
                result = false
            }
            if (!isAttribute) {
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

            if (!queryMasterList?.length) return updatedPFormObj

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
            let pFormObj = createPFormObjForQuery({
                pForm,
                values,
                pValueByControlId,
            })

            pFormObj = queryMasterListExecution(
                ControlId,
                pFormObj,
                queryMasterList,
                pFormDefaultValues
            )
            const updatedFormData = pForm?.map((field) => {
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

            form.reset(pFormObj.val, {
                keepErrors: true,
                keepTouched: true,
            })
            if (pValueByControlId) {
                const updatedPValueByControlId = Object.entries(
                    pValueByControlId
                )?.reduce(
                    (acc, [key, value]) => ({
                        ...acc,
                        [key]: value.map((item) => ({
                            ...item,
                            show:
                                pFormObj.options?.[key]?.[item.ControlId] ??
                                true,
                        })),
                    }),
                    {}
                )
                setPValueByControlId(updatedPValueByControlId)
            }
            setPForm(updatedFormData)
        }
        return {
            handleControlChange,
            queryMasterListExecution,
        }
    }, [
        form,
        pForm,
        pFormDefaultValues,
        pQueryConditionMasterObj,
        pValueByControlId,
        setPForm,
        setPValueByControlId,
    ])

    /**
     * @description This function will take the fieldIds and will execute the query master list for each field
     * @param fieldIds - if field Ids is not passed, then it will take all the fields with repeater
     * @param 'Param' - suffix 'Param' arguments are initially undefined, but can be passed to override the default values
     */
    const handleBulkChangeAction = useCallback(
        async ({
            fieldIds,
            pFormParam,
            pQueryConditionMasterParam,
            pFormDefaultValuesParam,
            pValueByControlIdParam,
        }: BulkChangeActionProps) => {
            const localPForm = pFormParam ?? pForm
            const localPQueryConditionMasterObj =
                pQueryConditionMasterParam ?? pQueryConditionMasterObj
            const localPFormDefaultValues =
                pFormDefaultValuesParam ?? pFormDefaultValues
            const localPValueByControlId =
                pValueByControlIdParam ?? pValueByControlId

            const fields = localPForm?.filter((item) =>
                fieldIds
                    ? fieldIds?.includes(item.ControlId)
                    : item.VisibleCondition !== 0 &&
                      FieldsWithRepeater.includes(item.ControlType ?? '')
            )

            const values = form.getValues()
            let pFormObj = createPFormObjForQuery({
                pForm: localPForm,
                values,
                pValueByControlId: localPValueByControlId,
            })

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
            if (localPValueByControlId) {
                const updatedPValueByControlId = Object.entries(
                    localPValueByControlId
                )?.reduce(
                    (acc, [key, value]) => ({
                        ...acc,
                        [key]: value.map((item) => ({
                            ...item,
                            show:
                                pFormObj.options?.[key]?.[item.ControlId] ??
                                true,
                        })),
                    }),
                    {}
                )
                setPValueByControlId(updatedPValueByControlId)
            }
            console.log({ length: fields?.length, pFormObj })
            setPForm(updatedFormData)
        },
        [
            form,
            pForm,
            pFormDefaultValues,
            pQueryConditionMasterObj,
            pValueByControlId,
            queryMasterListExecution,
            setPForm,
            setPValueByControlId,
        ]
    )
    return { handleBulkChangeAction, handleControlChange }
}
