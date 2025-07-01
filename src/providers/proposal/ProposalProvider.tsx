import { yupResolver } from '@hookform/resolvers/yup'
import { ErrorOutlineTwoTone } from '@mui/icons-material'
import { AxiosResponse } from 'axios'
import { PropsWithChildren, useCallback, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import {
    Outlet,
    useNavigate,
    useParams,
    useSearchParams,
} from 'react-router-dom'
import { LoadingAnimation } from 'src/components'
import { authAxios, getApiUrl } from 'src/http'
import { useUpdateJourneyStatus } from 'src/modules/lifeInsurance/hooks/useUpdateJourneyStatus'
import {
    LabelWithValue,
    TProposalFormSchema,
    getProposalFormSchema,
} from 'src/utilities'
import { ProposalContext } from '.'
import { useLoginStore } from '../authUserLogin'
import { FieldsWithRepeater } from './constants'
import {
    createDefaultInputValue,
    createDefaultPValue,
    createPQueryConditionMasterByControlId,
    createPValueByControlId,
} from './helpers'
import { useControlChange } from './hooks'
import {
    ControlTypeEnum,
    IDefaultValue,
    IInitialProposalData,
    ILocalPForm,
    ILocalPValue,
    IPForm,
    IPValue,
    ISaveProposalPayload,
    ISavedProposalFormData,
} from './types'

// SavedInfo -> PFProposalFormData
// allControls -> PFProductMappingFormData
// PQueryConditionMaster -> PFQueryConditionMasterData
// PFProductDefualtValue ??
// PFProductFormValueList ??

export const ProposalProvider = ({ children }: PropsWithChildren) => {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const { customerId } = useParams()
    const [allPFControls, setAllPFControls] = useState<IPForm[]>()
    const [proposalFormDataResponse, setProposalFormDataResponse] =
        useState<IInitialProposalData>()
    const [activeStepGroup, setActiveStepGroup] = useState<number>(1)
    const [activeStepIndex, setActiveStepIndex] = useState<number>(0)
    const [pFormDefaultValues, setPFormDefaultValues] =
        useState<Record<string, string | number>>()
    const [pValueOptionsByControlId, setPValueOptionsByControlId] =
        useState<Record<string, ILocalPValue[]>>()
    const updateJourneyStatusMutation = useUpdateJourneyStatus()

    const { loggedInData } = useLoginStore()
    const { proposalId } = useParams()
    const productId = searchParams.get('productId') ?? ''
    const quotationId = searchParams.get('quotationId') ?? ''

    const hiddenGroups: string[] = useMemo(
        () =>
            (allPFControls ?? [])
                ?.filter(
                    ({ ControlType, VisibleCondition }) =>
                        (ControlType === ControlTypeEnum.Group &&
                            !VisibleCondition) ||
                        ControlType === ControlTypeEnum.Repeater ||
                        ControlType === ControlTypeEnum.RepeaterInGroup
                )
                ?.map(({ ControlId }) => ControlId),
        [allPFControls]
    )

    const form = useForm<TProposalFormSchema>({
        resolver: yupResolver(
            getProposalFormSchema(allPFControls, hiddenGroups)
        ),
        mode: 'all',
    })

    const handleResetFormWithDefaultValues = ({
        initialData,
        savedValues,
        pForm,
    }: {
        initialData: IInitialProposalData
        savedValues: Record<string, string | number>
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
        const defaultvaluesform =  initialData.PFProductMappingFormData?.reduce(
        (acc, curr) => ({
            ...acc,
            [curr.ControlId]: curr.DefaultValue ?? '',
        }),
        {} as Record<string, string>
    )
        const defaultValuesInputField = createDefaultInputValue(
            initialData.PFProductDefualtValue
        )
        const defaultValues = createDefaultPValue(
            pValueByControlId,
            repeaterFieldIds
        )

        setPFormDefaultValues({ ...defaultValues, ...defaultValuesInputField })
        form.reset({
            ...defaultvaluesform,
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
                    quotationId: String(quotationId),
                    userId: String(loggedInData?.userid),
                })
            ),
        {
            onSuccess: (res) => {
                const data: IInitialProposalData = JSON.parse(res.data.response)
                setProposalFormDataResponse(data)
            },
            onError: (error) => console.error(error),
            enabled: !!proposalId && !!quotationId,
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
                if (!proposalFormDataResponse) return
                const defaultInputFieldsValue =
                    proposalFormDataResponse?.PFProductDefualtValue.reduce(
                        (acc, curr) => ({ ...acc, [curr.ControlId]: curr }),
                        {} as Record<string, IDefaultValue>
                    )

                const pForm: IPForm[] =
                    proposalFormDataResponse?.PFProductMappingFormData?.map(
                        (item) => {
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
                        }
                    )

                // *it contains values of dropdowns
                const pValue: IPValue[] =
                    proposalFormDataResponse.PFProductFormValueList

                const pValueOptionsByControlId = createPValueByControlId(pValue)
                setPValueOptionsByControlId(pValueOptionsByControlId)
                const defaultValuesByControlId = createDefaultPValue(
                    pValueOptionsByControlId
                )
                handleResetFormWithDefaultValues({
                    initialData: proposalFormDataResponse,
                    pForm,
                    savedValues: formattedSavedForm,
                })

                const queryConditionMasterByControlId =
                    createPQueryConditionMasterByControlId(
                        proposalFormDataResponse.PFQueryConditionMasterData
                    )

                handleBulkChangeAction({
                    pFormParam: pForm,
                    pQueryConditionMasterParam: queryConditionMasterByControlId,
                    pFormDefaultValuesParam: defaultValuesByControlId,
                    pValueByControlIdParam: pValueOptionsByControlId,
                })
            },
            onError: (error) => console.log(error),
            enabled: !!proposalId && getProposalFormData?.isSuccess,
        }
    )

    // * pages where document upload pages are removed
    const pages = useMemo(
        () =>
            allPFControls?.filter(
                (item) =>
                    item.ControlType === 'Page' &&
                    item.StepGroupName !== 'DOCUMENT COLLECTION'
            ),
        [allPFControls]
    )

    const stepGroups = useMemo(
        () =>
            pages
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
        [pages]
    )

    const groupAndRepeaterByPage = useMemo(() => {
        if (!allPFControls) return
        const groupsByPageSorted = allPFControls?.reduce(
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
    }, [allPFControls])
    const pQueryConditionMasterObj = useMemo(() => {
        if (!proposalFormDataResponse?.PFQueryConditionMasterData) return
        const PQueryConditionMaster =
            proposalFormDataResponse?.PFQueryConditionMasterData

        return createPQueryConditionMasterByControlId(PQueryConditionMaster)
    }, [proposalFormDataResponse?.PFQueryConditionMasterData])

    const { handleBulkChangeAction, handleControlChange } = useControlChange({
        pForm: allPFControls,
        pQueryConditionMasterObj,
        pFormDefaultValues,
        form,
        setPForm: setAllPFControls,
        pValueOptionsByControlId,
        setPValueOptionsByControlId,
    })

    const fieldsByParentId = useMemo(() => {
        if (!allPFControls) return
        const fieldsByGroupSorted = allPFControls?.reduce(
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
    }, [handleControlChange, allPFControls])

    const { mutate: saveForm, isLoading: isSaveFormLoading } = useMutation(
        ['saveForm'],
        (data: ISaveProposalPayload) =>
            authAxios.post(getApiUrl('saveProposalForm'), data),
        {
            onSuccess: () => {
                console.log('form saved successfully')
            },
            onError: (error) => console.log(error),
        }
    )
    const currentStepGroupPagesSorted = useMemo(
        () =>
            pages
                ?.filter(({ StepGroupID }) => StepGroupID === activeStepGroup)
                .sort((a, b) => a.StepID - b.StepID) ?? [],
        [pages, activeStepGroup]
    )

    const changeStep = useCallback(
        (direction: 'next' | 'prev') => {
            const redirectToReviewForm = () => {
                setIsExpanded({})
                const newParams = new URLSearchParams(searchParams)
                newParams.set('review', 'true')
                navigate({ search: newParams.toString() })
            }
            if (direction === 'next') {
                const isOnLastStepOfStepGroup =
                    activeStepIndex ===
                    (currentStepGroupPagesSorted?.length ?? 0) - 1

                if (isOnLastStepOfStepGroup) {
                    const isOnLastStepGroup =
                        activeStepGroup ===
                        pages?.[pages.length - 1]?.StepGroupID

                    if (isOnLastStepGroup) {
                        if (!proposalId) return
                        updateJourneyStatusMutation.mutate(
                            {
                                proposalUniqueId: proposalId,
                                stage: 'PFSD',
                                status: 'CMPL',
                            },
                            { onSuccess: redirectToReviewForm }
                        )
                        return
                    }
                    setActiveStepGroup((p) => p + 1)
                    setActiveStepIndex(0)
                } else setActiveStepIndex((p) => p + 1)
            } else {
                // eslint-disable-next-line no-lonely-if
                if (activeStepIndex === 0) {
                    setActiveStepGroup((p) => p - 1)
                    setActiveStepIndex(currentStepGroupPagesSorted.length - 1)
                } else setActiveStepIndex((p) => p - 1)
            }
        },
        [
            activeStepGroup,
            activeStepIndex,
            currentStepGroupPagesSorted.length,
            navigate,
            pages,
            proposalId,
            searchParams,
            updateJourneyStatusMutation,
        ]
    )

    const onPartialSaveForm = useCallback(
        ({ activeStepGroup }: { activeStepGroup: number }) => {
            console.log('activeStepGroup', activeStepGroup)
            const allValues = form.getValues()
            const filteredValues = Object.entries(allValues)?.reduce(
                (acc, [key, val]) => {
                    if (
                        allPFControls?.some(
                            (control) =>
                                control.ControlId === key &&
                                control.StepGroupID === activeStepGroup
                        )
                    ) {
                        acc[key] = val
                    }
                    return acc
                },
                {} as typeof allValues
            )

            const proposaldata = JSON.stringify(
                Object.entries(filteredValues).map(([key, value]) => ({
                    ControlId: key,
                    Value: value ?? '',
                }))
            )

            saveForm(
                {
                    id: 0,
                    proposaldata,
                    stepid: activeStepGroup,
                    proposaluniqueid: proposalId ?? '',
                    createddate: new Date(),
                    updateddate: new Date(),
                    isdeleted: false,
                    createdby: loggedInData?.userid ?? '',
                    updatedby: loggedInData?.userid ?? '',
                },
                {
                    onSuccess: () => {
                        changeStep('next')
                    },
                    onError: (err) => {
                        // changeStep('next')
                        console.error(ErrorOutlineTwoTone)
                    },
                }
            )
            console.log({ savedData: JSON.parse(proposaldata) })
        },
        [
            allPFControls,
            changeStep,
            form,
            loggedInData?.userid,
            proposalId,
            saveForm,
        ]
    )

    const controlsInfoByControlId = useMemo(
        () =>
            proposalFormDataResponse?.PFProductMappingFormData.reduce(
                (acc, curr) => {
                    acc[curr.ControlId] = curr
                    return acc
                },
                {} as Record<string, IPForm>
            ),
        [proposalFormDataResponse?.PFProductMappingFormData]
    )
    const [isExpanded, setIsExpanded] = useState<Record<string, boolean>>({})
    const handleToggleExpand = useCallback(
        (controlId: string, toggle?: boolean) => {
            setIsExpanded((p) => ({
                ...p,
                [controlId]: toggle ?? !p[controlId],
            }))
        },
        []
    )

    const { data: uploadedDocs } = useQuery(
        ['getUploadedDocsForProposalForm'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getDocsByRefId', {
                    refId: proposalId ?? '',
                })
            ),
        {
            select: (res) => res.data.response,
            onError: (err) => console.log(err),
            enabled: !!proposalId,
        }
    )

    const value = useMemo(
        () => ({
            isSaveFormLoading,
            groupAndRepeaterByPage,
            pages,
            fieldsByParentId,
            activeStepGroup,
            setActiveStepGroup,
            pValueOptionsByControlId,
            pFormDefaultValues,
            handleBulkChangeAction,
            onPartialSaveForm,
            stepGroups,
            controlsInfoByControlId,
            isExpanded,
            setIsExpanded,
            handleToggleExpand,
            currentStepGroupPagesSorted,
            activeStepIndex,
            setActiveStepIndex,
            changeStep,
            allPFControls,
            uploadedDocs,
        }),
        [
            isSaveFormLoading,
            groupAndRepeaterByPage,
            pages,
            fieldsByParentId,
            activeStepGroup,
            pValueOptionsByControlId,
            pFormDefaultValues,
            handleBulkChangeAction,
            onPartialSaveForm,
            stepGroups,
            controlsInfoByControlId,
            isExpanded,
            handleToggleExpand,
            currentStepGroupPagesSorted,
            activeStepIndex,
            setActiveStepIndex,
            changeStep,
            allPFControls,
            uploadedDocs,
        ]
    )
    return (
        <ProposalContext.Provider value={value}>
            {/* <Button onClick={onPartialSaveForm}>save</Button> */}
            {(getProposalFormData?.isLoading ||
                getAllPFProposalFormData?.isLoading) && <LoadingAnimation />}
            <FormProvider {...form}>
                <Outlet />
            </FormProvider>
        </ProposalContext.Provider>
    )
}
