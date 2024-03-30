import { Box, Container, Stack } from '@mui/material'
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
        isApiLoading,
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
                    scrollbarWidth: 'none',
                    '&::-webkit-scrollbar': {
                        display: 'none',
                    },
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

                    {isApiLoading ? (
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
