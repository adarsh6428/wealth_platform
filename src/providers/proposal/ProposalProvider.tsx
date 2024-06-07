import { yupResolver } from '@hookform/resolvers/yup'
import { PropsWithChildren, useCallback, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { LoadingAnimation } from 'src/components'
import { authAxios, getApiUrl } from 'src/http'
import { useCustomerStore } from 'src/modules/addClient/hooks'
import {
    LabelWithValue,
    TProposalFormSchema,
    getProposalFormSchema,
} from 'src/utilities'
import { ProposalContext } from '.'
import { useLoginStore } from '../authUserLogin'
import { IBIValuesByQuotaionId } from '../lifeInsuranceQuotation/generateBI.type'
import { FieldsWithRepeater } from './constants'
import {
    createDefaultInputValue,
    createDefaultPValue,
    createPQueryConditionMasterByControlId,
    createPValueByControlId,
    updateQueryConditionMasterWithBiValues,
} from './helpers'
import { useControlChange } from './hooks'
import { DummyNewPQueryConditionMaster } from './masters'
import {
    ControlTypeEnum,
    IDefaultValue,
    IInitialProposalData,
    ILocalPForm,
    ILocalPValue,
    IPForm,
    IPQueryConditionMaster,
    IPValue,
    ISaveProposalPayload,
    ISavedProposalFormData,
} from './types'

// SavedInfo -> PFProposalFormData
// PForm -> PFProductMappingFormData
// PQueryConditionMaster -> PFQueryConditionMasterData
// PFProductDefualtValue ??
// PFProductFormValueList ??

export const ProposalProvider = ({ children }: PropsWithChildren) => {
    const [BIvaluePairs, setBIvaluePairs] = useState<Record<string, string>>({})
    const { quotationId } = useCustomerStore()
    const [pForm, setPForm] = useState<IPForm[]>()
    const [initialData, setInitialData] = useState<IInitialProposalData>()
    const [activeStep, setActiveStep] = useState<number>(1)
    const [pFormDefaultValues, setPFormDefaultValues] =
        useState<Record<string, string | number>>()
    const [pValueOptionsByControlId, setPValueOptionsByControlId] =
        useState<Record<string, ILocalPValue[]>>()

    const { loggedInData } = useLoginStore()
    const { proposalId } = useParams()

    const hiddenGroups: string[] = useMemo(
        () =>
            (pForm ?? [])
                ?.filter(
                    ({ ControlType, VisibleCondition }) =>
                        (ControlType === ControlTypeEnum.Group &&
                            !VisibleCondition) ||
                        ControlType === ControlTypeEnum.Repeater ||
                        ControlType === ControlTypeEnum.RepeaterInGroup
                )
                ?.map(({ ControlId }) => ControlId),
        [pForm]
    )

    const form = useForm<TProposalFormSchema>({
        resolver: yupResolver(getProposalFormSchema(pForm, hiddenGroups)),
        mode: 'all',
    })

    // console.log('form values', form.getValues())

    const handleResetFormWithDefaultValues = ({
        initialData,
        savedValues,
        pForm,
    }: {
        savedValues: Record<string, string | number>
        initialData: IInitialProposalData
        pForm: IPForm[]
    }) => {
        if (!initialData?.PFProductFormValueList) return
        const repeaterFieldIds = pForm
            ?.filter(
                ({ ControlType }) =>
                    ControlType === ControlTypeEnum.Repeater ||
                    ControlType === ControlTypeEnum.RepeaterInGroup
            )
            .map(({ ControlId }) => ControlId)
        const pValue: IPValue[] = initialData?.PFProductFormValueList

        const pValueByControlId = createPValueByControlId(pValue)
        const defaultValuesInputField = createDefaultInputValue(
            initialData.PFProductDefualtValue
        )
        const defaultValues = createDefaultPValue(
            pValueByControlId,
            repeaterFieldIds
        )

        setPFormDefaultValues({ ...defaultValues, ...defaultValuesInputField })
        form.reset({
            ...defaultValuesInputField,
            ...defaultValues,
            ...savedValues,
        })
    }
    // * to fetch all proposal form data
    const getProposalFormData = useQuery(
        ['getProposalFormData', proposalId],
        () =>
            authAxios.post(
                getApiUrl('getProposalFormData', {
                    productId: '60020',
                    // TODO: productId will be dynamic in future
                    partnerId: '1',
                    sameProposer: '1',
                })
            ),
        {
            onSuccess: (res) => {
                const data = JSON.parse(res.data.response)
                const response = data?.Responce as IInitialProposalData
                console.log('proposalFormData', response)
                setInitialData(response)
            },
            onError: (error) => console.error(error),
        }
    )

    const getBIValuesQuery = useQuery(
        ['getAllBIValuesByQuotationId', quotationId],
        () =>
            authAxios.get(
                getApiUrl('getAllBIValuesByQuotationId', {
                    quotationId: quotationId ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const response = res.data.response as IBIValuesByQuotaionId
                const formattedResult = JSON.parse(
                    response?.quotationdetailList?.[0]?.inputstring
                ).reduce(
                    (
                        acc: Record<string, string>,
                        { key, value }: { key: string; value: string }
                    ) => {
                        acc[key] = value
                        return acc
                    },
                    {} as Record<string, string>
                )
                setBIvaluePairs(formattedResult)
            },
            onError: (error) => console.error(error),
            enabled: !!quotationId,
        }
    )

    // * for saved previous data
    const getAllPFProposalFormData = useQuery(
        ['getAllPFProposalFormData', proposalId],
        () =>
            authAxios.get(
                getApiUrl('getAllPFProposalFormData', {
                    proposalId: String(proposalId),
                })
            ),
        {
            onSuccess: (res) => {
                const response = res.data.response as ISavedProposalFormData
                const formattedSavedForm =
                    response?.pfProposalFormDataList?.reduce(
                        (acc, { proposaldata }) => {
                            const data = JSON.parse(proposaldata) as Record<
                                'ControlId' | 'Value',
                                string | number
                            >[]
                            data.forEach(({ ControlId, Value }) => {
                                acc[ControlId] = Value
                            })
                            return acc
                        },
                        {} as Record<string, string | number>
                    )
                console.log({ formattedSavedForm })
                if (!initialData) return
                const defaultInputFieldsValue =
                    initialData?.PFProductDefualtValue.reduce(
                        (acc, curr) => ({ ...acc, [curr.ControlId]: curr }),
                        {} as Record<string, IDefaultValue>
                    )

                const pForm: IPForm[] =
                    initialData?.PFProductMappingFormData?.map((item) => {
                        if (defaultInputFieldsValue[item.ControlId]) {
                            return {
                                ...item,
                                EnableCondition: defaultInputFieldsValue[
                                    item.ControlId
                                ].IsEditable
                                    ? 1
                                    : 0,
                                VisibleCondition: defaultInputFieldsValue[
                                    item.ControlId
                                ].Isvisible
                                    ? 1
                                    : 0,
                            }
                        }
                        return item
                    })

                // *it contains values of dropdowns
                const pValue: IPValue[] = initialData.PFProductFormValueList

                const pValueOptionsByControlId = createPValueByControlId(pValue)
                setPValueOptionsByControlId(pValueOptionsByControlId)
                const defaultValuesByControlId = createDefaultPValue(
                    pValueOptionsByControlId
                )
                handleResetFormWithDefaultValues({
                    initialData,
                    pForm,
                    savedValues: formattedSavedForm,
                })

                const formattedQueryConditionMasterWithBI =
                    updateQueryConditionMasterWithBiValues({
                        queryConditionMaster: DummyNewPQueryConditionMaster,
                        BIValues: BIvaluePairs ?? {},
                    })
                const queryConditionMasterByControlId =
                    createPQueryConditionMasterByControlId(
                        formattedQueryConditionMasterWithBI
                    )

                handleBulkChangeAction({
                    pFormParam: pForm,
                    pQueryConditionMasterParam: queryConditionMasterByControlId,
                    pFormDefaultValuesParam: defaultValuesByControlId,
                    pValueByControlIdParam: pValueOptionsByControlId,
                })
            },
            onError: (error) => console.log(error),
            enabled:
                !!proposalId &&
                getProposalFormData?.isSuccess &&
                getBIValuesQuery?.isSuccess,
        }
    )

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
                .sort((a, b) => a.StepGroupID - b.StepGroupID)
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
        if (!initialData?.PFQueryConditionMasterData) return
        const PQueryConditionMaster =
            DummyNewPQueryConditionMaster as IPQueryConditionMaster[]
        // TODO: use when using real data (from api)
        // const PQueryConditionMaster = JSON.parse(
        //     initialData?.PQueryConditionMaster
        // ) as IPQueryConditionMaster[]

        const formattedQueryConditionMasterWithBI =
            updateQueryConditionMasterWithBiValues({
                queryConditionMaster: PQueryConditionMaster,
                BIValues: BIvaluePairs ?? {},
            })
        return createPQueryConditionMasterByControlId(
            formattedQueryConditionMasterWithBI
        )
    }, [BIvaluePairs, initialData?.PFQueryConditionMasterData])

    const { handleBulkChangeAction, handleControlChange } = useControlChange({
        pForm,
        pQueryConditionMasterObj,
        pFormDefaultValues,
        form,
        setPForm,
        pValueOptionsByControlId,
        setPValueOptionsByControlId,
    })

    const fieldsByParentId = useMemo(() => {
        if (!pForm) return
        const fieldsByGroupSorted = pForm?.reduce(
            (acc, current) => {
                if (
                    current.ControlType &&
                    FieldsWithRepeater.includes(current.ControlType)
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

    const { mutate: saveForm, isLoading: isSaveFormLoading } = useMutation(
        ['saveForm'],
        (data: ISaveProposalPayload) =>
            authAxios.post(getApiUrl('saveProposalForm'), data),
        {
            onSuccess: () => {
                console.log('saved')
            },
            onError: (error) => console.log(error),
        }
    )

    const onPartialSaveForm = useCallback(
        ({ activeStep }: { activeStep: number }) => {
            const values = form.getValues()
            // if (!values) return
            // const pFormByControlId = pForm.reduce(
            //     (acc, curr) => ({
            //         ...acc,
            //         [curr.ControlId]: curr,
            //     }),
            //     {} as Record<string, IPForm>
            // )
            const proposaldata = JSON.stringify(
                Object.entries(values).map(([key, value]) => ({
                    ControlId: key,
                    Value: value ?? '',
                }))
            )

            saveForm(
                {
                    id: 0,
                    proposaldata,
                    stepid: activeStep,
                    proposaluniqueid: proposalId ?? '',
                    createddate: new Date(),
                    updateddate: new Date(),
                    isdeleted: false,
                    createdby: loggedInData?.userid ?? '',
                    updatedby: loggedInData?.userid ?? '',
                },
                {
                    onSuccess: () => {
                        if (activeStep !== stepGroups?.length)
                            setActiveStep((p) => p + 1)
                    },
                    onError: (error) => {
                        if (activeStep !== stepGroups?.length)
                            setActiveStep((p) => p + 1)
                    },
                }
            )
            console.log({ savedData: JSON.parse(proposaldata) })
        },
        [form, loggedInData?.userid, proposalId, saveForm, stepGroups?.length]
    )

    const value = useMemo(
        () => ({
            isSaveFormLoading,
            groupAndRepeaterByPage,
            pages,
            fieldsByParentId,
            activeStep,
            setActiveStep,
            pValueByControlId: pValueOptionsByControlId,
            pFormDefaultValues,
            handleBulkChangeAction,
            onPartialSaveForm,
            stepGroups,
        }),
        [
            isSaveFormLoading,
            groupAndRepeaterByPage,
            pages,
            fieldsByParentId,
            activeStep,
            pValueOptionsByControlId,
            pFormDefaultValues,
            handleBulkChangeAction,
            onPartialSaveForm,
            stepGroups,
        ]
    )
    return (
        <ProposalContext.Provider value={value}>
            {/* <Button onClick={onPartialSaveForm}>save</Button> */}
            {(getProposalFormData?.isLoading ||
                getAllPFProposalFormData?.isLoading) && <LoadingAnimation />}
            <FormProvider {...form}>{children}</FormProvider>
        </ProposalContext.Provider>
    )
}
