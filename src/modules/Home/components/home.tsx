import { Stars } from '@mui/icons-material'
import {
    Box,
    CircularProgress,
    Container,
    Stack,
    styled,
    Typography,
    useTheme,
} from '@mui/material'
import { PerformanceProgress } from 'src/components/common/PerformanceProgress'
import { Activities, Calender, QuickLinks } from '.'
import { useHomePage } from '..'

const SubHeader = () => {
    const theme = useTheme()

    return (
        <SubHeaderStyled direction="row">
            <Box>
                <Stack flexDirection="row" justifyContent="center">
                    <PerformanceProgress
                        progressValue={3}
                        maxValue={6}
                        hideContent
                        isBlock
                        size={20}
                        thickness={22}
                        background={theme.palette.primary.dark}
                    />
                    <Typography
                        display="flex"
                        flexDirection="row"
                        paddingLeft="5px"
                    >
                        <Typography className="md-text">03</Typography>/06
                    </Typography>
                </Stack>
                <Typography className="sm-text-gray">
                    Activities Closed
                </Typography>
            </Box>
            <Box>
                <Stack flexDirection="row" justifyContent="center">
                    <PerformanceProgress
                        progressValue={12}
                        maxValue={36}
                        hideContent
                        isBlock
                        size={20}
                        thickness={22}
                        background={theme.palette.primary.dark}
                    />
                    <Typography
                        display="flex"
                        flexDirection="row"
                        paddingLeft="5px"
                        paddingBottom="2px"
                    >
                        <Typography className="md-text">12</Typography>/36
                    </Typography>
                </Stack>
                <Typography className="sm-text-gray">
                    Sales This Month
                </Typography>
            </Box>
            <Box>
                <Stack flexDirection="row" justifyContent="center">
                    <Stars className="star-color" />
                    <Typography
                        display="flex"
                        flexDirection="row"
                        paddingLeft="5px"
                    >
                        <Typography className="md-text">#02</Typography>/27
                    </Typography>
                </Stack>
                <Typography className="sm-text-gray">
                    Productivity Rank
                </Typography>
            </Box>
        </SubHeaderStyled>
    )
}

export function HomePage() {
    const {
        activityDetails,
        selectedDate,
        getAgentActivities,
        setSelectedDate,
        pendingActivities,
        todoActivities,
        quickLinks,
    } = useHomePage()

    return (
        <Stack direction="column">
            {/* <SubHeader /> */}
            <Container
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    flexDirection: { xs: 'column', md: 'row-reverse' },
                    gap: 2,
                    overflowX: 'scroll',
                }}
            >
                <QuickLinks quickLinks={quickLinks} />
                <Stack direction="column">
                    <Calender
                        selectedDate={selectedDate}
                        setSelectedDate={setSelectedDate}
                        totalActivities={activityDetails?.length ?? 0}
                    />
                    {getAgentActivities.isLoading ? (
                        <CircularProgress
                            size={40}
                            color="secondary"
                            sx={{ alignSelf: 'center' }}
                        />
                    ) : (
                        <Activities
                            pendingActivities={pendingActivities ?? []}
                            todoActivities={todoActivities ?? []}
                            allActivities={activityDetails ?? []}
                        />
                    )}
                </Stack>
            </Container>
        </Stack>
    )
}

const SubHeaderStyled = styled(Stack)(({ theme }) => ({
    backgroundColor: '#1A2A30',
    height: 65,
    position: 'sticky',
    zIndex: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(2),
    '.sm-text-gray': {
        fontSize: '11px',
        fontWeight: '400',
        color: theme.palette.common.lightgrey,
    },
    '.md-text': {
        fontSize: '16px',
        fontWeight: '700',
    },
    '.star-color': {
        color: '#00BF2A',
    },
}))
