import { Box, Container, Stack, styled } from '@mui/material'
import { LoadingAnimation } from 'src/components'
import { Activities, Calender, QuickLinks } from '.'
import { useHomePage } from '..'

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
            <Container
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    flexDirection: { xs: 'column', md: 'row-reverse' },
                    gap: 2,
                    overflowX: 'scroll',
                }}
            >
                <Box flex={1}>
                    <QuickLinks quickLinks={quickLinks} />
                </Box>
                <Stack direction="column" flex={1}>
                    <Calender
                        selectedDate={selectedDate}
                        setSelectedDate={setSelectedDate}
                        totalActivities={activityDetails?.length ?? 0}
                    />

                    {getAgentActivities.isLoading ? (
                        <LoadingAnimation />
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
