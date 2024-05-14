import { Box, Container, Stack } from '@mui/material'
import { LoadingAnimation } from 'src/components'
import { Activities, Calender, QuickLinks } from '.'
import { useHomePage } from '..'
import { Analytics } from './Analytics'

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
                    overflowX: 'auto',
                    p: 0,
                }}
            >
                <Box flex={1}>
                    <Analytics />
                    <QuickLinks quickLinks={quickLinks} />
                </Box>
                <Stack direction="column" flex={1} p={2}>
                    <Calender
                        selectedDate={selectedDate}
                        setSelectedDate={setSelectedDate}
                        totalActivities={activityDetails?.length ?? 0}
                    />

                    {isApiLoading ? (
                        <LoadingAnimation sx={{ zIndex: 1 }} />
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
