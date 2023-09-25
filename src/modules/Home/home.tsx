import {
    CurrencyRupeeOutlined,
    NotificationsNoneOutlined,
    Person,
} from '@mui/icons-material'
import {
    Box,
    Card,
    Container,
    Divider,
    IconButton,
    Stack,
    Typography,
    styled,
} from '@mui/material'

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

const QuickLinks = () => (
    <QuickLinksStyled direction="column">
        <Box display="flex" gap={1} padding={2}>
            <Box component="img" src="/public/assets/icons/cubes.svg" />
            <Typography variant="h5" fontWeight={800}>
                Quick Links (20)
            </Typography>
        </Box>

        <Box className="quickLinks" display="flex" gap={4} width="100%">
            {quickLinks.map((item) => (
                <Box className="quicklinks-container">
                    <Box
                        className="quantity"
                        backgroundColor={
                            item.value === '00' ? 'transparent' : 'primary.main'
                        }
                        border={
                            item.value === '00'
                                ? '1px solid rgba(255, 255, 255, 0.60)'
                                : 'none'
                        }
                    >
                        <Typography
                            color={
                                item.value === '00'
                                    ? 'rgba(255, 255, 255, 0.60)'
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
                                ? ' rgba(255, 255, 255, 0.60)'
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

const pendingActivites = [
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

const Activities = () => (
    <ActivitesStyled direction="column">
        <Container sx={{ gap: 2, display: 'grid' }}>
            {activities.map((item) => (
                <Card className="card">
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
        </Container>
    </ActivitesStyled>
)
export function HomePage() {
    return (
        <Stack direction="column">
            <HomeHeader />
            <SubHeader />
            <QuickLinks />
            <Activities />
            <Typography>home</Typography>
        </Stack>
    )
}

const HomeHeaderStyle = styled(Stack)(({ theme }) => ({
    backgroundColor: theme.palette.common.black,
    height: 55,
    position: 'sticky',
    zIndex: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(2),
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
    backgroundColor: '#004B30',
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
    '.quickLinks': {
        width: '100%',
        overflowX: 'scroll',
        '.quicklinks-container': {
            '.quantity': {
                display: 'flex',
                height: 65,
                width: 65,
                borderRadius: '100%',
                justifyContent: 'center',
                alignItems: 'center',
            },
        },
    },
}))

const ActivitesStyled = styled(Stack)(({ theme }) => ({
    marginTop: theme.spacing(2),
    gap: theme.spacing(1),
    '.card': {
        padding: theme.spacing(2),
        display: 'flex',
        gap: 10,
    },
}))
