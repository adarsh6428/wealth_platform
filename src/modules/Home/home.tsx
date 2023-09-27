import { useTheme } from '@emotion/react'
import { CalendarToday, MoreVert, UnfoldMore } from '@mui/icons-material'
import {
    Accordion,
    AccordionSummary,
    Box,
    Button,
    Card,
    Collapse,
    Container,
    Divider,
    Stack,
    Typography,
    alpha,
    styled,
} from '@mui/material'
import { addDays, format, isSameDay, subDays } from 'date-fns'
import { useEffect, useMemo, useRef, useState } from 'react'
import { DarkPaper } from 'src/components'
import { Carousel } from 'src/components/carousel'
import { useInView, useViewPort } from 'src/hooks'
import { quickLinks, activities, pendingActivities } from './dummyData'
import { Activities } from './activities'
import { QuickLinks } from './quickLinks'

const SubHeader = () => (
    <SubHeaderStyled direction="row">
        <Box className="userName-container">
            <Box component="img" src="/public/assets/icons/thumbsUp.svg" />
            <Stack direction="column">
                <Typography
                    display="flex"
                    alignItems="center"
                    gap={1}
                    fontSize={12}
                    fontWeight={400}
                >
                    Hello, <Typography fontWeight={700}>user.name</Typography>{' '}
                </Typography>
                <Typography variant="h6">Going great!</Typography>
            </Stack>
        </Box>
        <Typography variant="h6" display="flex" gap={1} alignItems="center">
            06{' '}
            <Typography fontSize={11} fontWeight={400}>
                /12 Tasks Closed
            </Typography>
        </Typography>
    </SubHeaderStyled>
)

interface DateInfo {
    day: string
    date: string
    isToday: boolean
}
const Calender = () => {
    const { isDesktop } = useViewPort()
    const calenderFactor = isDesktop ? 15 : 7
    const startRef = useRef(null)
    const endRef = useRef(null)
    const selectedDateRef = useRef<HTMLButtonElement>(null)
    const isStartLoaderInView = useInView(startRef, '0px')
    const isEndLoaderInView = useInView(endRef, '0px')

    const [dateInfo, setDateInfo] = useState<DateInfo[]>([])
    const [isDetailsExpanded, setIsDetailsExpanded] = useState(false)
    const scrollableContainerRef = useRef<HTMLDivElement | null>(null)
    const isLoadingMore = useRef(false)

    const [selectedDate, setSelectedDate] = useState(new Date())
    const [dateRange, setDateRange] = useState({
        startDate: subDays(new Date(), calenderFactor + 1),
        endDate: addDays(new Date(), calenderFactor * 2 - 2),
    })

    const myCalender = useMemo(() => {
        let date = dateRange.startDate
        const dateArray = []
        while (date <= dateRange.endDate) {
            dateArray.push(date)
            date = addDays(date, 1)
        }
        return dateArray
    }, [dateRange.endDate, dateRange.startDate])

    useEffect(() => {
        if (isStartLoaderInView) {
            setDateRange((p) => ({
                ...p,
                startDate: subDays(p.startDate, calenderFactor),
            }))
        }
        if (isEndLoaderInView) {
            setDateRange((p) => ({
                ...p,
                endDate: addDays(p.startDate, calenderFactor),
            }))
        }
    }, [calenderFactor, isEndLoaderInView, isStartLoaderInView])

    const observeEndOfScroll = () => {
        if (scrollableContainerRef.current && !isLoadingMore.current) {
            const observer = new IntersectionObserver((entries) => {
                if (entries[entries.length - 1].isIntersecting) {
                    isLoadingMore.current = true

                    isLoadingMore.current = false
                    setDateRange((p) => ({
                        ...p,
                        endDate: addDays(p.endDate, 10),
                    }))
                } else if (entries[0].isIntersecting) {
                    isLoadingMore.current = true

                    isLoadingMore.current = false
                    setDateRange((p) => ({
                        ...p,
                        endDate: addDays(p.endDate, 10),
                    }))
                }
            })
            observer.observe(scrollableContainerRef.current)
        }
    }
    console.log(dateRange.endDate)

    useEffect(() => {
        observeEndOfScroll()
    }, [])

    return (
        <Accordion
            onClick={
                isDesktop ? undefined : () => setIsDetailsExpanded((p) => true)
            }
            elevation={0}
            expanded={isDesktop || isDetailsExpanded}
            variant="elevation"
        >
            <AccordionSummary
                sx={{
                    backgroundColor: 'background.default',
                    padding: 0,
                }}
                expandIcon={
                    !isDesktop ? (
                        <UnfoldMore sx={{ color: 'common.white' }} />
                    ) : null
                }
            >
                <Box display="flex" gap={1}>
                    <CalendarToday />
                    <Typography variant="h5" fontWeight={800}>
                        Today&apos;s activities({activities.length})
                    </Typography>
                </Box>
            </AccordionSummary>

            <Collapse component={DarkPaper} in={isDetailsExpanded}>
                <Carousel
                    showControls={isDesktop}
                    carouselOptions={{
                        slideChanged: (slider) => {
                            // if (slider.track.details.rel === 5) {
                            //     console.log('decrementing')

                            //     setDateRange((p) => ({
                            //         ...p,
                            //         startDate: subDays(
                            //             p.startDate,
                            //             calenderFactor
                            //         ),
                            //     }))
                            // }

                            if (
                                slider.track.details.rel + calenderFactor ===
                                slider.track.details.slides.length
                            ) {
                                console.log('incrementing')

                                setDateRange((p) => ({
                                    ...p,
                                    endDate: addDays(p.endDate, calenderFactor),
                                }))
                            }
                        },
                        mode: 'free-snap',
                        initial: 7,
                        slides: {
                            perView: 7,
                            spacing: 8,
                        },
                    }}
                    data={myCalender}
                    renderItem={({ item: date, props }) => {
                        const isSelected = isSameDay(selectedDate, date)

                        return (
                            <Button
                                className={props.className}
                                sx={{
                                    flexDirection: 'column',
                                    color: 'common.white',
                                    origin: 'center',
                                    borderRadius: 2,
                                }}
                                variant={isSelected ? 'contained' : 'text'}
                                color={isSelected ? 'success' : 'primary'}
                                onClick={(e) => {
                                    setSelectedDate(date)
                                }}
                                ref={isSelected ? selectedDateRef : null}
                                key={String(date)}
                            >
                                <Typography
                                    textAlign="center"
                                    variant="h6"
                                    fontSize={11}
                                >
                                    {format(date, 'EEE').toUpperCase()}
                                </Typography>
                                <Typography textAlign="center" variant="h6">
                                    {format(date, 'd')}
                                </Typography>
                            </Button>
                        )
                    }}
                />
            </Collapse>
        </Accordion>
    )
}

export function HomePage() {
    return (
        <Stack direction="column">
            <SubHeader />
            <Container
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    flexDirection: { xs: 'column', md: 'row-reverse' },
                    gap: 2,
                    overflowX: 'scroll',
                }}
            >
                <QuickLinks />
                <Stack direction="column">
                    <Calender />
                    <Activities />
                </Stack>
            </Container>
        </Stack>
    )
}

const SubHeaderStyled = styled(Stack)(({ theme }) => ({
    backgroundColor: theme.palette.success.dark,
    height: 65,
    position: 'sticky',
    zIndex: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(2),
    '.userName-container': {
        display: 'flex',
        gap: theme.spacing(1),
    },
}))
