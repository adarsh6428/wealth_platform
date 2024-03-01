import { CalendarToday, UnfoldMore } from '@mui/icons-material'
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Box,
    Button,
    CircularProgress,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { addDays, format, isSameDay, subDays } from 'date-fns'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Carousel } from 'src/components/carousel'
import { useInView, useViewPort } from 'src/hooks'

interface DateInfo {
    day: string
    date: string
    isToday: boolean
}

interface CalenderProps {
    selectedDate: Date
    setSelectedDate: React.Dispatch<React.SetStateAction<Date>>
    totalActivities: number
}
export const Calender = ({
    selectedDate,
    setSelectedDate,
    totalActivities,
}: CalenderProps) => {
    const { isDesktop } = useViewPort()
    const calenderFactor = isDesktop ? 7 : 7
    const startRef = useRef(null)
    const endRef = useRef(null)
    const selectedDateRef = useRef<HTMLButtonElement>(null)
    const isStartLoaderInView = useInView(startRef, '0px')
    const isEndLoaderInView = useInView(endRef, '0px')
    const theme = useTheme()

    // const [dateInfo, setDateInfo] = useState<DateInfo[]>([])
    const [isDetailsExpanded, setIsDetailsExpanded] = useState(false)
    // const scrollableContainerRef = useRef<HTMLDivElement | null>(null)
    // const isLoadingMore = useRef(false)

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

    // console.log(dateRange.endDate)

    return (
        <Accordion
            onClick={
                isDesktop ? undefined : () => setIsDetailsExpanded((p) => !p)
            }
            elevation={0}
            expanded={isDesktop || isDetailsExpanded}
            variant="elevation"
            // expanded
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
                        Today&apos;s activities({totalActivities})
                    </Typography>
                </Box>
            </AccordionSummary>
            <AccordionDetails
                sx={{
                    width: { xs: '100%', md: '30vw' },
                    backgroundColor: theme.palette.background.default,
                    overflow: 'scroll',
                    scrollbarWidth: 'none',
                    '&::-webkit-scrollbar': {
                        display: 'none',
                    },
                }}
            >
                {/* <Collapse component={DarkPaper} in={isDetailsExpanded}> */}
                <Carousel
                    // showControls={isDesktop}
                    carouselOptions={{
                        slideChanged: (slider) => {
                            if (slider.track.details.rel === 5) {
                                // console.log('decrementing')

                                setDateRange((p) => ({
                                    ...p,
                                    startDate: subDays(
                                        p.startDate,
                                        calenderFactor
                                    ),
                                }))
                            }

                            if (
                                slider.track.details.rel + calenderFactor ===
                                slider.track.details.slides.length
                            ) {
                                // console.log('incrementing')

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
                                    // flexDirection: 'column   ',
                                    color: 'common.white',
                                    borderRadius: 2,
                                    display: 'flex',
                                }}
                                variant={isSelected ? 'contained' : 'text'}
                                color={isSelected ? 'success' : 'primary'}
                                onClick={(e) => {
                                    setSelectedDate(date)
                                }}
                                ref={isSelected ? selectedDateRef : null}
                                key={String(date)}
                            >
                                <Box>
                                    {date === myCalender[0] && (
                                        <CircularProgress color="error" />
                                    )}
                                </Box>
                                <Stack direction="column">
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
                                </Stack>
                                <Box>
                                    {date ===
                                        myCalender[myCalender.length - 1] && (
                                        <CircularProgress color="error" />
                                    )}
                                </Box>
                            </Button>
                        )
                    }}
                />
                {/* </Collapse> */}
            </AccordionDetails>
        </Accordion>
    )
}
