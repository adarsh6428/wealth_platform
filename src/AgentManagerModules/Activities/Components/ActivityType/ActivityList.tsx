import {
    ActivityTypeList,
    AgentListStyles,
    ReporteeActivity,
} from 'src/AgentManagerModules'
import { useAgentManagerContext } from 'src/providers'

export const ActivityList = () => {
    const { activityShow } = useAgentManagerContext()
    return (
        <AgentListStyles>
            {activityShow === 'All Activities' && <ActivityTypeList />}

            {activityShow === 'Activities by Reportees' && <ReporteeActivity />}
        </AgentListStyles>
    )
}
