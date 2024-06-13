/* eslint-disable no-nested-ternary */
import {
    CurrencyRupeeOutlined,
    SchoolOutlined,
    SpaOutlined,
} from '@mui/icons-material'
import {
    Box,
    CircularProgress,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { Fragment, useMemo, useState } from 'react'
import {
    EActivityPriority,
    IActivityDetails,
    getActivityPriorityColor,
} from 'src/utilities'
import { useAgentActivitiesApi } from '../hooks/useAgentActivitiesApi'
import { AgentManagerCalender } from './AgentManagerCalendar'

export const AgentManagerActivities = () => {
    const [selectedDate, setSelectedDate] = useState(new Date())

    const { data, isLoading } = useAgentActivitiesApi({
        date: selectedDate,
    })
    const { pendingActivities, todoActivities } = useMemo(() => {
        const pendingActivities: IActivityDetails[] = data?.filter(
            (activity: IActivityDetails) =>
                new Date(activity.endDate ?? new Date()) < new Date()
        )
        const todoActivities: IActivityDetails[] = data?.filter(
            (activity: IActivityDetails) =>
                new Date(activity.endDate ?? new Date()) >= new Date()
        )
        return { pendingActivities, todoActivities }
    }, [data])

    return (
        <Stack gap={2} height="100%">
            <Box display="flex" gap={1}>
                {/* <CalendarToday /> */}
                <Typography variant="h5" fontWeight={800}>
                    Today&apos;s activities({pendingActivities?.length})
                </Typography>
            </Box>
            <Stack
                bgcolor="background.paper"
                borderRadius={4}
                overflow="scroll"
                height="100%"
                padding={2}
                sx={{
                    '::-webkit-scrollbar': {
                        display: 'none',
                    },
                }}
            >
                <AgentManagerCalender
                    selectedDate={selectedDate}
                    setSelectedDate={setSelectedDate}
                />
                {isLoading ? (
                    <CircularProgress
                        size={40}
                        sx={{ alignSelf: 'center', my: 2 }}
                    />
                ) : (
                    <Box
                        sx={{
                            maxHeight: 'min(60vh , 600px)',
                            overflow: 'auto',
                            '::-webkit-scrollbar': {
                                display: 'none',
                            },
                        }}
                    >
                        <Stack>
                            {todoActivities?.length === 0 &&
                            pendingActivities?.length === 0 ? (
                                <Typography variant="h5" alignSelf="center">
                                    No Activities Found
                                </Typography>
                            ) : (
                                <Stack>
                                    <Typography variant="h4" mb={1}>
                                        Todo Activities
                                    </Typography>
                                    {todoActivities?.map((activity, index) => (
                                        <Fragment
                                            key={
                                                activity.activityName +
                                                activity.id
                                            }
                                        >
                                            {index !== 0 && (
                                                <Divider
                                                    sx={{ margin: '16px 0' }}
                                                />
                                            )}
                                            <Stack
                                                direction="row"
                                                justifyContent="space-between"
                                            >
                                                <Divider
                                                    sx={{
                                                        border: '2px solid',
                                                        borderRadius: 2,
                                                        mr: 2,
                                                        borderColor:
                                                            getActivityPriorityColor(
                                                                EActivityPriority[
                                                                    activity.activityName as keyof typeof EActivityPriority
                                                                ]
                                                            ),
                                                    }}
                                                />
                                                <Stack
                                                    width="100%"
                                                    direction="row"
                                                    justifyContent="space-between"
                                                    alignItems="center"
                                                >
                                                    <Stack>
                                                        <Typography variant="overline">
                                                            {
                                                                activity.taskHeading
                                                            }
                                                        </Typography>
                                                        <Typography variant="body2">
                                                            {
                                                                activity.taskSubHeading
                                                            }
                                                        </Typography>
                                                    </Stack>
                                                    <IconButton
                                                        sx={{
                                                            backgroundColor:
                                                                'common.darkBlue',
                                                        }}
                                                    >
                                                        <CurrencyRupeeOutlined />
                                                    </IconButton>
                                                </Stack>
                                            </Stack>
                                        </Fragment>
                                    ))}
                                    <Typography variant="h4" mb={1}>
                                        Pending Activities
                                    </Typography>
                                    {pendingActivities?.map(
                                        (activity, index) => (
                                            <Fragment
                                                key={
                                                    activity.activityName +
                                                    activity.id
                                                }
                                            >
                                                {index !== 0 && (
                                                    <Divider
                                                        sx={{
                                                            margin: '16px 0',
                                                        }}
                                                    />
                                                )}
                                                <Stack
                                                    direction="row"
                                                    justifyContent="space-between"
                                                >
                                                    <Divider
                                                        sx={{
                                                            border: '2px solid',
                                                            borderRadius: 2,
                                                            mr: 2,
                                                            borderColor:
                                                                getActivityPriorityColor(
                                                                    EActivityPriority[
                                                                        activity.activityName as keyof typeof EActivityPriority
                                                                    ]
                                                                ),
                                                        }}
                                                    />
                                                    <Stack
                                                        width="100%"
                                                        direction="row"
                                                        justifyContent="space-between"
                                                        alignItems="center"
                                                    >
                                                        <Stack>
                                                            <Typography variant="overline">
                                                                {
                                                                    activity.taskHeading
                                                                }
                                                            </Typography>
                                                            <Typography variant="body2">
                                                                {
                                                                    activity.taskSubHeading
                                                                }
                                                            </Typography>
                                                        </Stack>
                                                        <IconButton
                                                            sx={{
                                                                backgroundColor:
                                                                    'common.darkBlue',
                                                            }}
                                                        >
                                                            {activity.activityName ===
                                                            'NEW_LEARNING_MATERIAL' ? (
                                                                <SchoolOutlined />
                                                            ) : activity.activityName ===
                                                              'BIRTHDAY_GREETINGS' ? (
                                                                <SpaOutlined />
                                                            ) : (
                                                                <CurrencyRupeeOutlined />
                                                            )}
                                                        </IconButton>
                                                    </Stack>
                                                </Stack>
                                            </Fragment>
                                        )
                                    )}
                                </Stack>
                            )}
                        </Stack>
                    </Box>
                )}
            </Stack>
        </Stack>
    )
}
