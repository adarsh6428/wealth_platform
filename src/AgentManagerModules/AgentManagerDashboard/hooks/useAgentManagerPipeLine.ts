import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { useAgentDetails, useAllAgentApi, useDashboardApi } from '.'

interface IPipeLineData {
    data: number[]
    xLabel: string[][]
    target: number
}
const APPLICATION = 'application'
const HIRING = 'hiring'
export const useAgentManagerPipeLine = () => {
    const agentDropDownForm = useForm({
        defaultValues: { agent: 'all' },
    })
    const { data: applicationRowData } = useDashboardApi({
        sectionName: APPLICATION,
        searchUserid: agentDropDownForm.watch('agent'),
    })
    const { data: hiringRowData } = useDashboardApi({
        sectionName: HIRING,
        searchUserid: agentDropDownForm.watch('agent'),
    })

    const pipeLineChartData = useMemo(
        () =>
            [applicationRowData, hiringRowData]
                ?.filter(Boolean)
                ?.map((items, index) => ({
                    label: index ? 'Hiring' : 'Applications Pipeline',
                    ...items?.reduce(
                        (
                            acc: IPipeLineData,
                            { labelCount, labelName }: Record<string, string>
                        ) => ({
                            data: [...acc.data, labelCount],
                            xLabel: [...acc.xLabel, labelName.split(' ')],
                            target: [0],
                        }),
                        { data: [], xLabel: [], target: [0] }
                    ),
                }))
                ?.map((item) => ({
                    ...item,
                    data: [...item.data, item.data?.at(-1)],
                    xLabel: [...item.xLabel, ['']],
                })),
        [applicationRowData, hiringRowData]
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

    return { agentData, pipeLineChartData, allUserOption, agentDropDownForm }
}
