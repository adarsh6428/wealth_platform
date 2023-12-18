import { PropsWithChildren, useCallback, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useQuery } from 'react-query'
import { LabelWithValue } from 'src/utilities'
import { ProposalContext } from '.'
import { FieldTypeArray } from './constants'
import { mockData } from './mockData'
import { IInitialProposalData, IPForm, IPValue, ISavedInfo } from './types'

export const ProposalProvider = ({ children }: PropsWithChildren) => {
    const [pForm, setPForm] = useState<IPForm[]>()
    const [initialData, setInitialData] = useState<IInitialProposalData>()
    const [activeStep, setActiveStep] = useState<number>(1)

    const form = useForm<Record<string, string | number>>()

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

    const createPValueByControlId = useCallback(
        (pValue: IPValue[]) =>
            pValue?.reduce(
                (acc, curr) => {
                    acc[curr.ControlId] = [...(acc[curr.ControlId] ?? []), curr]
                    return acc
                },
                {} as Record<string, IPValue[]>
            ),
        []
    )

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
                const pValue = JSON.parse(response.PValue)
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
            },
            onError: (error) => console.log(error),
        }
    )

    const pValueByControlId = useMemo(() => {
        if (!initialData?.PValue) return

        const pValue: IPValue[] = JSON.parse(initialData?.PValue)
        return createPValueByControlId(pValue)
    }, [createPValueByControlId, initialData?.PValue])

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

    const groupsByPage = useMemo(
        () =>
            pForm?.reduce(
                (acc, current) => {
                    if (current.ControlType === 'Group') {
                        acc[current.ParentId] = [
                            ...(acc[current.ParentId] ?? []),
                            current,
                        ]
                    }
                    return acc
                },
                {} as Record<string, IPForm[]>
            ),
        [pForm]
    )

    const fieldsByGroup = useMemo(
        () =>
            pForm?.reduce(
                (acc, current) => {
                    if (
                        current.ControlType &&
                        FieldTypeArray.includes(current.ControlType)
                    ) {
                        acc[current.ParentId] = [
                            ...(acc[current.ParentId] ?? []),
                            current,
                        ]
                    }
                    return acc
                },
                {} as Record<string, IPForm[]>
            ),
        [pForm]
    )

    const value = useMemo(
        () => ({
            stepGroups,
            groupsByPage,
            pages,
            fieldsByGroup,
            activeStep,
            setActiveStep,
            pValueByControlId,
        }),
        [
            activeStep,
            fieldsByGroup,
            groupsByPage,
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
