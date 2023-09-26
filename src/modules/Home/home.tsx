import {
    CalendarToday,
    CurrencyRupeeOutlined,
    MoreVert,
    NotificationsNoneOutlined,
    Person,
    School,
    Storefront,
    UnfoldMore,
} from '@mui/icons-material'
import {
    Accordion,
    AccordionSummary,
    BottomNavigation,
    BottomNavigationAction,
    Box,
    Button,
    Card,
    Collapse,
    Container,
    Divider,
    IconButton,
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

const HomeHeader = () => (
    <HomeHeaderStyle direction="row">
        <Box className="logo-container">
            <Box component="img" src="/public/assets/images/logo.svg" />
            <Typography variant="h6">Home</Typography>
        </Box>
        <Box className="icon-container">
            <IconButton
                className="icon-button"
                sx={{ backgroundColor: 'common.white', height: 25, width: 25 }}
            >
                <CurrencyRupeeOutlined sx={{ color: 'common.black' }} />
            </IconButton>
            <IconButton className="icon-button">
                <NotificationsNoneOutlined />
            </IconButton>
            <IconButton className="icon-button">
                <Person />
            </IconButton>
        </Box>
    </HomeHeaderStyle>
)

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
const quickLinks = [
    { label: 'Pending Applications', value: '11' },
    { label: 'Pending FNA', value: '4' },
    { label: 'Expiring Quotes', value: '6' },
    { label: 'Expiring FNAs', value: '00' },
    { label: 'Newly Assigned', value: '00' },
]

const QuickLinks = () => {
    let sum = 0

    for (let i = 0; i < quickLinks.length; i += 1) {
        sum += parseInt(quickLinks[i].value, 10)
    }
    return (
        <QuickLinksStyled direction="column">
            <Box display="flex" gap={1}>
                <Box component="img" src="/public/assets/icons/cubes.svg" />
                <Typography variant="h5" fontWeight={800}>
                    Quick Links ({sum})
                </Typography>
            </Box>

            <Box className="quickLinks" display="flex" gap={4} width="100%">
                {quickLinks.map((item) => (
                    <Box key={item.label} className="quicklinks-container">
                        <Box
                            className="quantity"
                            bgcolor={
                                item.value === '00'
                                    ? 'transparent'
                                    : 'primary.main'
                            }
                            border={
                                item.value === '00'
                                    ? `1px solid ${alpha('#fff', 0.6)}`
                                    : 'none'
                            }
                        >
                            <Typography
                                color={
                                    item.value === '00'
                                        ? alpha('#fff', 0.6)
                                        : 'common.white'
                                }
                            >
                                {item.value}
                            </Typography>
                        </Box>
                        <Typography
                            textAlign="center"
                            fontSize={11}
                            color={
                                item.value === '00'
                                    ? alpha('#fff', 0.6)
                                    : 'common.white'
                            }
                            fontWeight={400}
                        >
                            {item.label}
                        </Typography>
                    </Box>
                ))}
            </Box>
        </QuickLinksStyled>
    )
}

const activities = [
    {
        label: 'Policy Renewal',
        value: 'Arjun Sengupata | ReAssure 2.0 ₹14,000',
        icon: '/public/assets/icons/rupeeRenewal.svg',
    },
    {
        label: 'Client’s Birthday',
        value: 'Ishika Deshmukh | 26F',
        icon: '/public/assets/icons/gift.svg',
    },
    {
        label: 'NEW LEARNING MATERIAL',
        value: 'Motor Sales Mastery Course.',
        icon: '/public/assets/icons/cap.svg',
    },

    {
        label: 'Policy Renewal',
        value: 'Arjun Sengupata | ReAssure 2.0 ₹14,000',
        icon: '/public/assets/icons/rupeeRenewal.svg',
    },
    {
        label: 'Client’s Birthday',
        value: 'Ishika Deshmukh | 26F',
        icon: '/public/assets/icons/gift.svg',
    },
    {
        label: 'NEW LEARNING MATERIAL',
        value: 'Motor Sales Mastery Course.',
        icon: '/public/assets/icons/cap.svg',
    },
]

const pendingActivities = [
    {
        label: 'Policy Renewal',
        value: 'Arjun Sengupata | ReAssure 2.0 ₹14,000',
        icon: '/public/assets/icons/rupeeRenewal.svg',
    },
    {
        label: 'Client’s Birthday',
        value: 'Ishika Deshmukh | 26F',
        icon: '/public/assets/icons/gift.svg',
    },
    {
        label: 'NEW LEARNING MATERIAL',
        value: 'Motor Sales Mastery Course.',
        icon: '/public/assets/icons/cap.svg',
    },
]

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
                                    color: 'white',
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

const Activities = () => (
    <ActivitiesStyled direction="column">
        <Box sx={{ gap: 2, display: 'grid' }}>
            {/* <Calender /> */}
            {activities.map((item) => (
                <Card key={item.label} className="card">
                    <Divider
                        sx={{
                            border: '2px solid',
                            borderColor: 'common.white',
                        }}
                    />
                    <Stack width="100%">
                        <Box display="flex" justifyContent="space-between">
                            <Typography variant="overline">
                                {item.label}
                            </Typography>
                            <Box component="img" src={item.icon} />
                        </Box>
                        <Typography variant="body2">{item.value}</Typography>
                    </Stack>
                </Card>
            ))}

            <Box display="flex">
                <MoreVert />
                <Typography variant="h5" fontWeight={800}>
                    Pending ({pendingActivities.length})
                </Typography>
            </Box>
            {pendingActivities.map((item, index) => (
                <Card key={item.label} className="card">
                    <Divider
                        sx={{
                            border: '2px solid',
                            borderColor: 'common.white',
                        }}
                    />
                    <Stack width="100%">
                        <Box display="flex" justifyContent="space-between">
                            <Typography variant="overline">
                                {item.label}
                            </Typography>
                            <Box component="img" src={item.icon} />
                        </Box>
                        <Typography variant="body2">{item.value}</Typography>
                    </Stack>
                </Card>
            ))}
        </Box>
    </ActivitiesStyled>
)
export function HomePage() {
    const [selectedTab, setSelectedTab] = useState(0)
    return (
        <Stack direction="column">
            <HomeHeader />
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
            <BottomNavigation
                showLabels
                sx={{
                    backgroundColor: 'common.black',
                    color: 'common.white',
                    position: 'sticky',
                    bottom: 0,
                }}
                value={selectedTab}
                onChange={(event, newValue) => {
                    setSelectedTab(newValue)
                }}
            >
                <BottomNavigationAction
                    label="Home"
                    icon={
                        <Box component="img" src="/assets/icons/homeIcon.svg" />
                    }
                />
                <BottomNavigationAction label="Sell" icon={<Storefront />} />
                <BottomNavigationAction
                    label="Add Client"
                    icon={
                        <Box
                            component="img"
                            src="/assets/icons/addClientIcon.svg"
                        />
                    }
                />
                <BottomNavigationAction
                    label="Service"
                    icon={
                        <Box
                            component="img"
                            src="/assets/icons/serviceIcon.svg"
                        />
                    }
                />
                <BottomNavigationAction label="Learn" icon={<School />} />
            </BottomNavigation>
        </Stack>
    )
}

const HomeHeaderStyle = styled(Stack)(({ theme }) => ({
    backgroundColor: theme.palette.common.black,
    height: 55,
    position: 'sticky',
    zIndex: 100,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(2),
    top: 0,
    '.logo-container': {
        display: 'flex',
        gap: theme.spacing(1),
    },
    '.icon-container': {
        display: 'flex',
        gap: theme.spacing(1),
        '.icon-button': {
            height: 25,
            width: 25,
        },
    },
}))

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

const QuickLinksStyled = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(2),
    paddingTop: theme.spacing(2),

    '.quickLinks': {
        // position: 'absolute',
        // top: 20,
        // left: 0,
        // bottom: '-20px',
        // right: '-20px',
        overflow: 'scroll',
        '::-webkit-scrollbar': {
            display: 'none',
        },
        '-ms-overflow-style': 'none',
        'scrollbar-width': 'none',
        width: '100%',
        overflowX: 'auto',
        [theme.breakpoints.up('md')]: {
            gridTemplateColumns: '0.7fr 0.7fr 0.7fr',
            gridTemplateRows: '0.7fr 0.7fr',
            display: 'grid',
        },

        '.quicklinks-container': {
            display: 'flex',
            flexDirection: 'column',
            // justifyContent: 'center',
            alignItems: 'center',
            '.quantity': {
                display: 'flex',
                height: 65,
                width: 65,
                borderRadius: '100%',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
            },
        },
    },
}))

const ActivitiesStyled = styled(Stack)(({ theme }) => ({
    marginTop: theme.spacing(2),
    gap: theme.spacing(1),
    paddingBottom: theme.spacing(5),
    '.card': {
        padding: theme.spacing(2),
        display: 'flex',
        gap: 10,
    },
}))
