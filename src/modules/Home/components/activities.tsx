import { MoreVert } from '@mui/icons-material'
import { Box, Card, Divider, Stack, Typography, styled } from '@mui/material'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
    EActivityPriority,
    IActivityDetails,
    Nullable,
    getActivityPriorityColor,
} from 'src/utilities'
import { ActivityDetails } from '.'

interface IActivityProps {
    pendingActivities: Nullable<IActivityDetails[]>
    todoActivities: Nullable<IActivityDetails[]>
    allActivities: Nullable<IActivityDetails[]>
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

export const ActivityCard = ({
    activity,
    onClickAction,
}: {
    activity: IActivityDetails
    onClickAction: () => void
}) => {
    const getActivityIcon = (activityName: string) => {
        switch (activityName) {
            case 'NEW_LEARNING_MATERIAL':
                return <Box component="img" src="/assets/icons/Learning.svg" />
            case 'BIRTHDAY_GREETINGS':
                return <Box component="img" src="/assets/icons/Birthday.svg" />
            default:
                return <Box component="img" src="/assets/icons/Renewal.svg" />
        }
    }
    return (
        <Card className="card" onClick={onClickAction}>
            <Divider
                sx={{
                    border: '2px solid',
                    borderColor: getActivityPriorityColor(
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
                    {getActivityIcon(activity.activityName)}
                </Box>
                <Typography variant="body2">
                    {activity.taskSubHeading}
                </Typography>
            </Stack>
        </Card>
    )
}

export const Activities = ({
    pendingActivities,
    todoActivities,
    allActivities,
}: IActivityProps) => {
    const [searchParam, setSearchParam] = useSearchParams()
    const defaultActivity = allActivities?.find(
        (item) => item.id === searchParam.get('activity')
    )
    const [selectedActivity, setSelectedActivity] = useState<
        Nullable<IActivityDetails>
    >(defaultActivity ?? null)
    return (
        <ActivitiesStyled direction="column">
            <ActivityDetails
                allActivities={allActivities ?? null}
                color={getActivityPriorityColor(
                    EActivityPriority[
                        selectedActivity?.activityName as keyof typeof EActivityPriority
                    ] ?? 'HIGH'
                )}
                priority={
                    EActivityPriority[
                        selectedActivity?.activityName as keyof typeof EActivityPriority
                    ]
                }
            />
            <Box sx={{ gap: 2, display: 'grid' }}>
                {todoActivities?.map((item) => (
                    <ActivityCard
                        activity={item}
                        key={
                            item.id +
                            item.activityName +
                            item.closedDate +
                            item.startDate +
                            item.updatedby
                        }
                        onClickAction={() => {
                            setSelectedActivity(item)
                            const params = new URLSearchParams(searchParam)
                            params.set('activity', item.id)
                            setSearchParam(params)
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
                    <ActivityCard
                        activity={item}
                        key={
                            item.id +
                            item.activityName +
                            item.closedDate +
                            item.startDate +
                            item.updatedby
                        }
                        onClickAction={() => {
                            setSelectedActivity(item)
                            const params = new URLSearchParams(searchParam)
                            params.set('activity', item.id)
                            setSearchParam(params)
                        }}
                    />
                ))}
            </Box>
        </ActivitiesStyled>
    )
}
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
