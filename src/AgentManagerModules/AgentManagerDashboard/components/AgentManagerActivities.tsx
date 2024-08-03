import { CurrencyRupeeOutlined, ExpandLess } from '@mui/icons-material'
import {
    Box,
    CircularProgress,
    Collapse,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { Fragment, useMemo, useState } from 'react'
import { getActivityIcon } from 'src/modules/Home/components/activityIcons'
import {
    EActivityPriority,
    IActivityDetails,
    getActivityPriorityColor,
} from 'src/utilities'
import { useAgentActivitiesApi } from '../hooks/useAgentActivitiesApi'
import { AgentManagerCalender } from './AgentManagerCalendar'

export const AgentManagerActivities = () => {
    const [detailView, setDetailView] = useState<{
        isOpen: boolean
        tab: 'TODO' | 'PENDING'
    }>({
        isOpen: false,
        tab: 'TODO',
    })
    const [selectedDate, setSelectedDate] = useState(new Date())

    const { data, isLoading } = useAgentActivitiesApi({
        date: selectedDate,
    })

    const handleCollapseChange = (tab: 'TODO' | 'PENDING') => {
        if (detailView.isOpen && tab === detailView.tab) {
            setDetailView({
                isOpen: false,
                tab,
            })
        } else {
            setDetailView({
                isOpen: true,
                tab,
            })
        }
    }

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
                                    <Stack
                                        flexDirection="row"
                                        justifyContent="space-between"
                                        gap={2}
                                        onClick={() =>
                                            handleCollapseChange('TODO')
                                        }
                                    >
                                        <Typography variant="h4" mb={1}>
                                            Todo Activities (
                                            {todoActivities?.length ?? '0'})
                                        </Typography>
                                        <IconButton
                                            sx={{
                                                transform:
                                                    detailView.isOpen &&
                                                    detailView.tab === 'TODO'
                                                        ? ''
                                                        : 'rotate(180deg)',
                                                transition: '0.3s',
                                            }}
                                            aria-label="Todo Activities Expand"
                                        >
                                            <ExpandLess />
                                        </IconButton>
                                    </Stack>
                                    <Collapse
                                        in={
                                            detailView.isOpen &&
                                            detailView.tab === 'TODO'
                                        }
                                        sx={{ marginBottom: 2 }}
                                    >
                                        {todoActivities?.map(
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
                                                                <CurrencyRupeeOutlined />
                                                            </IconButton>
                                                        </Stack>
                                                    </Stack>
                                                </Fragment>
                                            )
                                        )}
                                    </Collapse>
                                    <Stack
                                        flexDirection="row"
                                        justifyContent="space-between"
                                        gap={2}
                                        onClick={() =>
                                            handleCollapseChange('PENDING')
                                        }
                                    >
                                        <Typography variant="h4" mb={1}>
                                            Pending Activities (
                                            {pendingActivities?.length ?? '0'})
                                        </Typography>
                                        <IconButton
                                            sx={{
                                                transform:
                                                    detailView.isOpen &&
                                                    detailView.tab === 'PENDING'
                                                        ? ''
                                                        : 'rotate(180deg)',
                                                transition: '0.3s',
                                            }}
                                            aria-label="Pending Activities Expand"
                                        >
                                            <ExpandLess />
                                        </IconButton>
                                    </Stack>

                                    <Collapse
                                        in={
                                            detailView.isOpen &&
                                            detailView.tab === 'PENDING'
                                        }
                                    >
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
                                                                {getActivityIcon(
                                                                    activity.activityName
                                                                )}
                                                            </IconButton>
                                                        </Stack>
                                                    </Stack>
                                                </Fragment>
                                            )
                                        )}
                                    </Collapse>
                                </Stack>
                            )}
                        </Stack>
                    </Box>
                )}
            </Stack>
        </Stack>
    )
}
