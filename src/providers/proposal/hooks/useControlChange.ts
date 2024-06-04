/* eslint-disable no-eval */
import { useMemo } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { TProposalFormSchema, queryValChangeRegex } from 'src/utilities'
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
    const { handleControlChange, handleBulkChangeAction } = useMemo(() => {
        // to execute the query
        const handleQueryExecution = (
            pFormObj: IPFormObj,
            query: string,
            Id: number,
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
                if (query.includes('##')) {
                    throw Error('Invalid Query')
                }
                if (query.includes('--')) throw Error('Incomplete Query')
                console.log({ query }, { isAttribute, Id })
                result = !!eval(query)
            } catch (error) {
                console.log('error', query, { isAttribute, Id }, error)
                result = false
            }
            if (!isAttribute) {
                return { result }
            }
            return { updatedDataObj: pFormObj, result }
        }

        // to prepare for execution
        const queryMasterListExecution = (
            ControlId: string,
            pFormObj: IPFormObj,
            queryMasterList: IPQueryConditionMaster[],
            pFormDefaultValues: Record<string, string | number> | undefined
        ) => {
            let updatedPFormObj = pFormObj

            if (!queryMasterList?.length) return updatedPFormObj

            const onHide = (queryMaster: IPQueryConditionMaster) => {
                const targetControlId = queryMaster.ControlIdAction
                updatedPFormObj.show[targetControlId] = false
                const defaultValue = pFormDefaultValues?.[targetControlId]
                if (defaultValue !== undefined) {
                    updatedPFormObj.val[targetControlId] = defaultValue
                }
            }
            const handleCopy = (queryMaster: IPQueryConditionMaster) => {
                const targetControlId = queryMaster.ControlIdAction
                const sourceControlId = queryMaster.PrePopulateValue
                console.log(
                    { sourceControlId, targetControlId },
                    updatedPFormObj.val[sourceControlId ?? ''],
                    updatedPFormObj.val[targetControlId ?? '']
                )
                if (!sourceControlId) return
                const value = updatedPFormObj.val[sourceControlId]
                if (value === undefined) return
                updatedPFormObj.val[targetControlId] = value
            }
            queryMasterList.forEach((queryMaster) => {
                const operationList = queryMaster?.Action?.split('|')
                const { Query, Id } = queryMaster

                const { updatedDataObj, result } = handleQueryExecution(
                    updatedPFormObj,
                    Query,
                    Id,
                    operationList.includes('attribute')
                )
                if (updatedDataObj) {
                    updatedPFormObj = updatedDataObj
                }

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

        // for single field change
        const handleControlChange = (ControlId: string) => {
            const queryMasterList = pQueryConditionMasterObj?.[ControlId]
            if (!queryMasterList?.length) return
            const values = form.getValues()
            const initialPFormObj = createPFormObjForQuery({
                pForm,
                values,
                pValueByControlId,
            })

            const pFormObj = queryMasterListExecution(
                ControlId,
                JSON.parse(JSON.stringify(initialPFormObj)),
                queryMasterList,
                pFormDefaultValues
            )
            // on change trigger test
            // if (ControlId === 'DrdGender') {
            //     if (initialPFormObj.val.Drd_PayerGender === 'M') {
            //         pFormObj.val.Drd_PayerGender = 'F'
            //     } else {
            //         pFormObj.val.Drd_PayerGender = 'M'
            //     }
            // }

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
            let updatedPValueByControlId = pValueByControlId
            if (pValueByControlId) {
                updatedPValueByControlId = Object.entries(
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

            // logic to fire change handlers for the fields whose value is updated in query condition master execution
            const matches = [] as string[]
            queryMasterList.forEach((item) => {
                // Execute the regular expression on the input string
                let match = queryValChangeRegex.exec(item.Query)
                while (match !== null) {
                    // match[1] contains the part we're interested in
                    const controlId = match[1]
                    if (
                        initialPFormObj.val[controlId] !==
                        pFormObj.val[controlId]
                    ) {
                        matches.push(controlId)
                    }
                    match = queryValChangeRegex.exec(item.Query)
                }
            })

            const uniqueContorlIds = [...new Set(matches)]
            if (!uniqueContorlIds.length) return
            handleBulkChangeAction({
                fieldIds: uniqueContorlIds,
                pFormParam: updatedFormData,
                pValueByControlIdParam: updatedPValueByControlId,
            })
        }

        /**
         * @description This function will take the fieldIds and will execute the query master list for each field
         * @param fieldIds - if field Ids is not passed, then it will take all the fields with repeater
         * @param 'Param' - suffix 'Param' arguments are initially undefined, but can be passed to override the default values
         */
        const handleBulkChangeAction = async ({
            fieldIds,
            pFormParam = pForm,
            pQueryConditionMasterParam = pQueryConditionMasterObj,
            pFormDefaultValuesParam = pFormDefaultValues,
            pValueByControlIdParam = pValueByControlId,
        }: BulkChangeActionProps) => {
            // extracted the controls that need changeAction
            const fields = pFormParam?.filter((item) =>
                fieldIds
                    ? fieldIds?.includes(item.ControlId)
                    : item.VisibleCondition !== 0 &&
                      FieldsWithRepeater.includes(item.ControlType ?? '')
            )
            // values from the form
            const values = form.getValues()

            // the obj for the query execution (val,enable,etc.)
            let pFormObj = createPFormObjForQuery({
                pForm: pFormParam,
                values,
                pValueByControlId: pValueByControlIdParam,
            })
            console.log('pFormObj', pFormObj.val)

            // loop through the fields and execute the query master list
            fields?.forEach((field) => {
                // get the query master list (list of controls affected by current control change) for the field
                const queryMasterList =
                    pQueryConditionMasterParam?.[field.ControlId]
                if (queryMasterList) {
                    try {
                        // updated the pFormObj after executing the query master list
                        pFormObj = queryMasterListExecution(
                            field.ControlId,
                            pFormObj,
                            queryMasterList,
                            pFormDefaultValuesParam
                        )
                    } catch (error) {
                        console.error('error in bulk change', error)
                    }
                }
            })
            const updatedFormData = pFormParam?.map((field) => {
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
            console.log(
                'resetting form inside bulk change action with',
                pFormObj.val
            )

            form.reset(pFormObj.val, {
                keepErrors: true,
                keepTouched: true,
            })
            if (pValueByControlIdParam) {
                const updatedPValueByControlId = Object.entries(
                    pValueByControlIdParam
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
            handleBulkChangeAction,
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

    return { handleBulkChangeAction, handleControlChange }
}
