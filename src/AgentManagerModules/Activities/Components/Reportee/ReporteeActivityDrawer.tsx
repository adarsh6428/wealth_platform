import { Close, West } from '@mui/icons-material'
import {
    Box,
    CircularProgress,
    DialogContent,
    DialogTitle,
    Divider,
    Drawer,
    IconButton,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { format } from 'date-fns'
import { SetStateAction, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { Calender } from 'src/modules/Home'
import { useAgentManagerContext } from 'src/providers'
import { IActivityDetails, Nullable } from 'src/utilities'
import {
    ActivityContent,
    AgentActivitiesActivities,
    useAgentActivityReporteeData,
} from '../..'

interface IReporteeActivityDrawerProps {
    reporteeActivityDrawerOpen: boolean
    handleReporteeActivityDrawer: () => void
    isActivityOpen: boolean
    setIsActivityOpen: React.Dispatch<SetStateAction<boolean>>
}

export const ReporteeActivityDrawer: React.FC<IReporteeActivityDrawerProps> = ({
    reporteeActivityDrawerOpen,
    handleReporteeActivityDrawer,
    isActivityOpen,
    setIsActivityOpen,
}) => {
    const theme = useTheme()
    const [selectedDate, setSelectedDate] = useState(new Date())
    const [activityDetails, setActivityDetails] =
        useState<Nullable<IActivityDetails[]>>()
    const { agentActivityReporteeData } = useAgentActivityReporteeData()
    const { reporteeAgentActive } = useAgentManagerContext()

    const data = {
        startDate: format(selectedDate, 'dd-MM-yyyy'),
        assignedTo: reporteeAgentActive ?? '',
    }

    const getAgentActivities = useQuery(
        ['getAgentActivities', selectedDate, reporteeAgentActive],
        () => authAxios.post(getApiUrl('getAgentActivities'), data),
        {
            enabled: reporteeActivityDrawerOpen,
            onSuccess: (res) => {
                const resData = res.data.response
                setActivityDetails(resData)
            },
        }
    )

    const agentDetails = agentActivityReporteeData.find(
        (agent) => agent.userId === reporteeAgentActive
    )

    const { pendingActivities, todoActivities } = useMemo(() => {
        const pendingActivities = activityDetails?.filter(
            (activity) =>
                new Date(activity.endDate ?? new Date()) < new Date() &&
                activity.assignedBy === reporteeAgentActive
        )
        const todoActivities = activityDetails?.filter(
            (activity) =>
                new Date(activity.endDate ?? new Date()) >= new Date() &&
                activity.assignedBy === reporteeAgentActive
        )
        return { pendingActivities, todoActivities }
    }, [activityDetails, reporteeAgentActive])

    const [currentActivity, setCurrentActivity] =
        useState<Nullable<IActivityDetails>>(null)

    return (
        <Drawer
            open={reporteeActivityDrawerOpen}
            onClose={handleReporteeActivityDrawer}
            anchor="right"
            PaperProps={{
                sx: {
                    background: theme.palette.common.black,
                    width: '100%',
                    maxWidth: '600px',
                },
            }}
            sx={{
                '& > .MuiBackdrop-root': {
                    background: 'none',
                },
            }}
        >
            {getAgentActivities.isLoading ? (
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        my: 4,
                    }}
                >
                    <CircularProgress
                        sx={{
                            color: theme.palette.common.white,
                        }}
                    />
                </Box>
            ) : (
                <ReporteeActivityDrawerStyle>
                    <DialogTitle>
                        {isActivityOpen ? (
                            <Stack className="content-between">
                                <Stack flexDirection="row" alignItems="center">
                                    <IconButton
                                        onClick={() => setIsActivityOpen(false)}
                                        aria-label="Back Button"
                                    >
                                        <West />
                                    </IconButton>
                                    <Typography variant="h5">
                                        Managed Activity&apos;s Details
                                    </Typography>
                                </Stack>
                                <IconButton
                                    onClick={handleReporteeActivityDrawer}
                                    disableRipple
                                    aria-label="Close"
                                >
                                    <Close />
                                </IconButton>
                            </Stack>
                        ) : (
                            <Stack className="content-between">
                                <Typography variant="h6">
                                    Agent&apos;s Activities
                                </Typography>
                                <IconButton
                                    onClick={handleReporteeActivityDrawer}
                                    disableRipple
                                    aria-label="Close"
                                >
                                    <Close />
                                </IconButton>
                            </Stack>
                        )}
                    </DialogTitle>

                    <Divider />

                    {isActivityOpen ? (
                        <ActivityContent
                            activity={currentActivity as IActivityDetails}
                        />
                    ) : (
                        <DialogContent>
                            <Stack
                                sx={{ alignItems: 'flex-start' }}
                                className="content-between"
                            >
                                <Stack gap={0.5}>
                                    <Typography variant="h6">
                                        {agentDetails?.agentName}
                                    </Typography>
                                    <Typography variant="body2">
                                        {agentDetails?.userId}
                                    </Typography>
                                </Stack>
                            </Stack>

                            <Box>
                                <Calender
                                    selectedDate={selectedDate}
                                    setSelectedDate={setSelectedDate}
                                    totalActivities={
                                        activityDetails?.length ?? 0
                                    }
                                />
                            </Box>

                            <AgentActivitiesActivities
                                pendingActivities={pendingActivities ?? []}
                                todoActivities={todoActivities ?? []}
                                allActivities={activityDetails ?? []}
                                setIsActivityOpen={setIsActivityOpen}
                                setCurrentActivity={setCurrentActivity}
                            />
                        </DialogContent>
                    )}
                </ReporteeActivityDrawerStyle>
            )}
        </Drawer>
    )
}

const ReporteeActivityDrawerStyle = styled(Box)(({ theme }) => ({
    '.content-between': {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: theme.spacing(2),
    },
}))
