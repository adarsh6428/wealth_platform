import { PropsWithChildren, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useQuery } from 'react-query'
import { LabelWithValue } from 'src/utilities'
import { ProposalContext } from '.'
import { FieldTypeArray } from './constants'
import { mockData } from './mockData'
import { IInitialProposalData, IPForm } from './types'

export const ProposalProvider = ({ children }: PropsWithChildren) => {
    const [pForm, setPForm] = useState<IPForm[]>()
    const [initialDataResponse, setInitialDataResponse] =
        useState<IInitialProposalData>()
    const [activeStep, setActiveStep] = useState<number>(1)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const form = useForm<any>()

    const getInitalProposalValues = useQuery(
        ['getProposalInitialData'],
        () => Promise.resolve(true),
        {
            onSuccess: () => {
                const response = mockData as IInitialProposalData
                setInitialDataResponse(response)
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
            },
            onError: (error) => console.log(error),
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
        }),
        [activeStep, fieldsByGroup, groupsByPage, pages, stepGroups]
    )
    return (
        <ProposalContext.Provider value={value}>
            <FormProvider {...form}>{children}</FormProvider>
        </ProposalContext.Provider>
    )
}
