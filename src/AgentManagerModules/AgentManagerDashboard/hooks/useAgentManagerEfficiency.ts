import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { useAgentDetails, useAllAgentApi, useDashboardApi } from '.'
import { EfficiencyChartDataMaster, EfficiencyDataMaster } from '../constant'
import { getEfficiency } from '../helper.agentManager'

interface IEfficiencyData {
    label: string
    days: null
    tooltipText: string
    performanceStatus: string
    details: {
        score: number
        total: number
        description: string
    }
}

interface IFnaData {
    data: number[]
    labels: string[]
    target: number
}

const EFFICIENCY = 'efficiency'
const FNA_ADOPTION = 'fna_adoption'
const GOAL_ADOPTION = 'goal_adoption'
const ACTIVITY_CLOSURE = 'activity_closure'

export const useAgentManagerEfficiency = () => {
    const agentDropDownForm = useForm({
        defaultValues: { agent: 'all' },
    })

    const { data: efficiencyRawData, isLoading } = useDashboardApi({
        sectionName: EFFICIENCY,
        searchUserid: agentDropDownForm.watch('agent'),
    })

    const { data: fnaRawData } = useDashboardApi({
        sectionName: FNA_ADOPTION,
        searchUserid: agentDropDownForm.watch('agent'),
    })

    const { data: goalRawData } = useDashboardApi({
        sectionName: GOAL_ADOPTION,
        searchUserid: agentDropDownForm.watch('agent'),
    })

    const { data: activityRawData } = useDashboardApi({
        sectionName: ACTIVITY_CLOSURE,
        searchUserid: agentDropDownForm.watch('agent'),
    })

    const efficiencyData: IEfficiencyData[] = useMemo(
        () =>
            efficiencyRawData?.map(
                ({
                    caption,
                    totalCount: total,
                    totalSubCount: score,
                    performanceStatus,
                }: {
                    caption: string
                    totalCount: number
                    totalSubCount: number
                    performanceStatus: string
                }) => ({
                    label: EfficiencyDataMaster[caption]?.label,
                    days:
                        EfficiencyDataMaster[caption]?.label ===
                        EfficiencyDataMaster.CONVERSION_TIME?.label
                            ? total
                            : null,
                    details: {
                        score,
                        total,
                        description:
                            EfficiencyDataMaster[caption]?.label ===
                            EfficiencyDataMaster.CONVERSION_TIME?.label
                                ? EfficiencyDataMaster[caption]?.description?.(
                                      total
                                  )
                                : EfficiencyDataMaster[caption]?.description?.(
                                      total === 0
                                          ? 0
                                          : getEfficiency({ score, total })
                                  ),
                    },
                    tooltipText: EfficiencyDataMaster[caption]?.tooltipText,
                    performanceStatus,
                })
            ),
        [efficiencyRawData]
    )

    const efficiencyChartData = useMemo(
        () =>
            [fnaRawData, goalRawData, activityRawData]
                ?.filter(Boolean)
                ?.map((fnaRawData) => ({
                    tooltipText:
                        EfficiencyChartDataMaster[fnaRawData?.[0]?.caption]
                            .tooltipText,
                    title: EfficiencyChartDataMaster[fnaRawData?.[0]?.caption]
                        ?.label,
                    graphYLabel: 'Number of Policies',
                    ...fnaRawData?.reduce(
                        (
                            acc: IFnaData,
                            { recordCount, labelName }: Record<string, string>
                        ) => ({
                            ...acc,
                            data: [...acc.data, recordCount],
                            labels: [...acc.labels, labelName],
                        }),
                        { data: [], labels: [], target: 30 }
                    ),
                })),
        [fnaRawData, goalRawData, activityRawData]
    )

    const { data: allUserRowData } = useAllAgentApi({
        pageName: 'MYAGENT',
        stageCode: 'ACTV',
    })

    const allUserOption = useMemo(
        () =>
            allUserRowData?.userData?.map(
                ({ userId, firstName, lastName }: Record<string, string>) => ({
                    value: userId,
                    label: `${firstName} ${lastName}`,
                })
            ) ?? [],
        [allUserRowData?.userData]
    )

    const { agentData } = useAgentDetails()

    return {
        isLoading,
        agentData,
        efficiencyData,
        efficiencyChartData,
        allUserOption,
        agentDropDownForm,
    }
}
