import { Box, styled } from '@mui/material'
import { AgentListStyles } from 'src/AgentManagerModules'
import { useAgentManagerContext } from 'src/providers'
import { ActivityTypeList, ReporteeActivity } from '.'

export const ActivityList = () => {
    const { activityShow } = useAgentManagerContext()
    return (
        <ActivityListStyles>
            <AgentListStyles>
                {activityShow === 'All Activities' && <ActivityTypeList />}

                {activityShow === 'Activities by Reportees' && (
                    <ReporteeActivity />
                )}
            </AgentListStyles>
        </ActivityListStyles>
    )
}

const ActivityListStyles = styled(Box)(({ theme }) => ({
    '.error-text': {
        color: theme.palette.common.redWarning,
    },
    '.priority-icons': {
        '& svg': {
            marginLeft: '-8px',
        },
        '&.high-class': {
            color: theme.palette.common.redWarning,
        },
        '&.medium-class': {
            color: theme.palette.error.dark,
        },
        '&.normal-class': {
            color: '#0A5F75',
        },
    },
}))
