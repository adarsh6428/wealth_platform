import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { useAgentManagerStore } from 'src/providers'
import { Nullable } from 'src/utilities'
import { useAgentDetails } from './useAgentDetails'
import { useAllAgentApi } from './useAllAgentApi'
import { useDashboardApi } from './useDashboardApi'

export interface IMutualFundDashboard {
    sumOfCurrentValues: Nullable<number>
    distinctCustomerCount: Nullable<string>
    caption: Nullable<string>
    labelName: Nullable<string>
    numberOfMFSold: number
}
const MUTUAL_FUND = 'mutual_fund'
const MUTUAL_FUND_ALL = 'mutual_fund_all'

export const useOtherBusiness = () => {
    const agentDropDownForm = useForm({
        defaultValues: { agent: 'all' },
    })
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
    const { loggedInData: agentLoggedInData } = useAgentManagerStore()

    const { data } = useDashboardApi({
        sectionName:
            agentDropDownForm.watch('agent') !== 'all'
                ? MUTUAL_FUND
                : MUTUAL_FUND_ALL,
        searchUserid:
            agentDropDownForm.watch('agent') !== 'all'
                ? agentDropDownForm.watch('agent')
                : agentLoggedInData?.userid,
    })
    const mutualFundData = data as IMutualFundDashboard[] | undefined
    const totalMutualFundData = mutualFundData?.find(
        (item) => item.labelName === null
    )
    const { agentData } = useAgentDetails()

    return {
        agentData,
        mutualFundData,
        totalMutualFundData,
        allUserOption,
        agentDropDownForm,
    }
}
