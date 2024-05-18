import { MoreVert } from '@mui/icons-material'
import { Box, Card, Divider, Stack, Typography, styled } from '@mui/material'
import { SetStateAction } from 'react'
import { EActivityPriority, IActivityDetails, Nullable } from 'src/utilities'

interface IActivityProps {
    pendingActivities: Nullable<IActivityDetails[]>
    todoActivities: Nullable<IActivityDetails[]>
    allActivities: Nullable<IActivityDetails[]>
    setIsActivityOpen: React.Dispatch<SetStateAction<boolean>>
    setCurrentActivity: React.Dispatch<
        SetStateAction<Nullable<IActivityDetails>>
    >
}

const getDividerColor = (priority: 'HIGH' | 'MEDIUM' | 'LOW') => {
    switch (priority) {
        case 'HIGH':
            return 'common.others'
        case 'MEDIUM':
            return 'warning.light'
            return
        case 'LOW':
            return 'warning.main'
        default:
            return 'common.white'
    }
}

export const AgentActivityCard = ({
    activity,
    onClickAction,
}: {
    activity: IActivityDetails
    onClickAction: () => void
}) => (
    <Card className="card" onClick={onClickAction}>
        <Divider
            sx={{
                border: '2px solid',
                borderColor: getDividerColor(
                    EActivityPriority[
                        activity.activityName as keyof typeof EActivityPriority
                    ]
                ),
                borderRadius: 2,
            }}
        />
        <Stack width="100%">
            <Box display="flex" justifyContent="space-between">
                <Typography variant="overline">
                    {activity.taskHeading}
                </Typography>
                {/* <Box component="img" src={activity.icon} /> */}
            </Box>
            <Typography variant="body2">{activity.taskSubHeading}</Typography>
        </Stack>
    </Card>
)

export const AgentActivitiesActivities = ({
    pendingActivities,
    todoActivities,
    allActivities,
    setIsActivityOpen,
    setCurrentActivity,
}: IActivityProps) => (
    <ActivitiesStyled direction="column">
        <Box sx={{ gap: 2, display: 'grid' }}>
            {todoActivities?.map((item) => (
                <AgentActivityCard
                    activity={item}
                    key={
                        item.id +
                        item.activityName +
                        item.closedDate +
                        item.startDate +
                        item.updatedby
                    }
                    onClickAction={() => {
                        setIsActivityOpen(true)
                        setCurrentActivity(
                            allActivities?.find(
                                (activity) => activity.id === item.id
                            ) ?? null
                        )
                    }}
                />
            ))}

            <Box display="flex">
                <MoreVert />
                <Typography variant="h5" fontWeight={800}>
                    Pending ({pendingActivities?.length || 0})
                </Typography>
            </Box>
            {pendingActivities?.map((item) => (
                <AgentActivityCard
                    activity={item}
                    key={
                        item.id +
                        item.activityName +
                        item.closedDate +
                        item.startDate +
                        item.updatedby
                    }
                    onClickAction={() => {
                        setIsActivityOpen(true)
                        setCurrentActivity(
                            allActivities?.find(
                                (activity) => activity.id === item.id
                            ) ?? null
                        )
                    }}
                />
            ))}
        </Box>
    </ActivitiesStyled>
)

const ActivitiesStyled = styled(Stack)(({ theme }) => ({
    marginTop: theme.spacing(2),
    gap: theme.spacing(1),
    paddingBottom: theme.spacing(5),
    '.card': {
        padding: theme.spacing(2),
        display: 'flex',
        gap: 10,
    },
    '.bg-dialog-title': {},
}))
