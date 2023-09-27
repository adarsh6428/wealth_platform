import { CalendarToday, UnfoldMore } from '@mui/icons-material'
import {
    Button,
    Accordion,
    AccordionSummary,
    Box,
    Collapse,
    Typography,
} from '@mui/material'
import { addDays, format, isSameDay, subDays } from 'date-fns'
import { useEffect, useMemo, useRef, useState } from 'react'
import { DarkPaper } from 'src/components'
import { Carousel } from 'src/components/carousel'
import { useInView, useViewPort } from 'src/hooks'
import { activities } from '.'

interface DateInfo {
    day: string
    date: string
    isToday: boolean
}

export const Calender = () => {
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
