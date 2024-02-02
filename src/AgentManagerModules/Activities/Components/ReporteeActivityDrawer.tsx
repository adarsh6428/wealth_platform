import { Close } from '@mui/icons-material'
import {
    Box,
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
import { useMemo, useState } from 'react'
import { Activities, Calender } from 'src/modules/Home'
import { IActivityDetails, Nullable } from 'src/utilities'
import { reporteeActivityDetails } from '.'

interface IReporteeActivityDrawerProps {
    reporteeActivityDrawerOpen: boolean
    handleReporteeActivityDrawer: () => void
}

export const ReporteeActivityDrawer: React.FC<IReporteeActivityDrawerProps> = ({
    reporteeActivityDrawerOpen,
    handleReporteeActivityDrawer,
}) => {
    const theme = useTheme()
    const [selectedDate, setSelectedDate] = useState(new Date())
    const [activityDetails, setActivityDetails] = useState<
        Nullable<IActivityDetails[]>
    >(reporteeActivityDetails)

    const { pendingActivities, todoActivities } = useMemo(() => {
        const pendingActivities = activityDetails?.filter(
            (activity) => new Date(activity.endDate ?? new Date()) < new Date()
        )
        const todoActivities = activityDetails?.filter(
            (activity) => new Date(activity.endDate ?? new Date()) >= new Date()
        )
        return { pendingActivities, todoActivities }
    }, [activityDetails])

    return (
        <Drawer
            open={reporteeActivityDrawerOpen}
            onClose={handleReporteeActivityDrawer}
            anchor="right"
            PaperProps={{
                sx: {
                    background: theme.palette.common.black,
                    width: '100%',
                    maxWidth: '540px',
                },
            }}
            sx={{
                '& > .MuiBackdrop-root': {
                    background: 'none',
                },
            }}
        >
            <ReporteeActivityDrawerStyle>
                <DialogTitle>
                    <Stack className="content-between">
                        <Typography variant="h6">
                            Agent&apos;s Activities
                        </Typography>
                        <IconButton
                            onClick={handleReporteeActivityDrawer}
                            disableRipple
                        >
                            <Close />
                        </IconButton>
                    </Stack>
                </DialogTitle>

                <Divider />

                <DialogContent>
                    <Stack
                        sx={{ alignItems: 'flex-start' }}
                        className="content-between"
                    >
                        <Stack gap={0.5}>
                            <Typography variant="h6">
                                Sanjana Smita Desai
                            </Typography>
                            <Typography variant="body2">2459-139134</Typography>
                        </Stack>
                        <Typography variant="body2">
                            Broker Qualified Person
                        </Typography>
                    </Stack>

                    <Box sx={{ width: '100%', overflowX: 'scroll' }}>
                        <Calender
                            selectedDate={selectedDate}
                            setSelectedDate={setSelectedDate}
                            totalActivities={activityDetails?.length ?? 0}
                        />
                    </Box>

                    <Activities
                        pendingActivities={pendingActivities ?? []}
                        todoActivities={todoActivities ?? []}
                        allActivities={activityDetails ?? []}
                    />
                </DialogContent>
            </ReporteeActivityDrawerStyle>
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
