import {
    AccountBalanceWalletOutlined,
    ArrowCircleRightOutlined,
    Check,
    Close,
    Female,
    GroupOutlined,
    LocationOnOutlined,
    Male,
    NewReleasesOutlined,
    PriorityHigh,
    Share,
    SmokeFree,
    SmokingRooms,
} from '@mui/icons-material'
import {
    Box,
    Button,
    ButtonGroup,
    Divider,
    Grid,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import clsx from 'clsx'
import { Fragment, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Carousel, Header } from 'src/components'
import { useCustomerContext, useGlobalContext } from 'src/providers'
import { ClientPortfolio, RhythmChart, portfolioDummyData } from '.'

interface ITextWithIconProps {
    icon: JSX.Element
    text: string
    iconColor?: string
    helperText?: string
    bold?: boolean
}
interface IFnaProfileProps {
    score: number
    savings: boolean
    medicalShields: boolean
    lifeProtection: boolean
    futurePlanning: boolean
}

const TextWithIcon = ({
    icon,
    text,
    iconColor = 'common.lightgrey',
    helperText,
    bold = false,
}: ITextWithIconProps) => (
    <Stack direction="row" gap={1} alignItems="center">
        <IconButton sx={{ color: iconColor, p: 0 }}>{icon}</IconButton>
        <Stack direction="column" gap={1}>
            <Typography
                noWrap
                textOverflow="ellipsis"
                textTransform="capitalize"
                variant={bold ? 'h6' : 'body2'}
                width={iconColor === 'common.lightgrey' ? 150 : '100%'}
            >
                {text}
            </Typography>
            {helperText && (
                <Typography
                    noWrap
                    textOverflow="ellipsis"
                    textTransform="capitalize"
                    variant="body2"
                >
                    {helperText}
                </Typography>
            )}
        </Stack>
    </Stack>
)

const FnaPending = ({
    name,
    customerId,
}: {
    name: string
    customerId: string
}) => (
    <Stack
        direction="column"
        p={2}
        border="2px solid"
        borderColor="info.light"
        borderRadius={4}
        justifyContent="center"
        alignItems="center"
        bgcolor="background.paper"
        gap={2}
        textAlign="center"
    >
        <Box
            component="img"
            src="/assets/images/hourGlass.png"
            borderRadius="100%"
            height={100}
            width={100}
        />
        <Typography fontSize={18} fontWeight={800}>
            {name}&apos;s financial profile assessment is pending!
        </Typography>
        <Link
            style={{ width: '100%', textDecoration: 'none' }}
            to={`/${customerId}/fna`}
        >
            <Button fullWidth variant="contained">
                Start Fna
            </Button>
        </Link>
    </Stack>
)

const FnaProfile = ({
    futurePlanning,
    lifeProtection,
    medicalShields,
    savings,
    score,
}: IFnaProfileProps) => {
    const getFnaScoreColor = () => {
        if (score < 4) return 'error.main'
        if (score > 4 && score < 7) return 'error.dark'
        if (score > 7) return 'common.lightGreen'
    }
    const otherInfo = [
        {
            text: 'Backup Savings',
            icon: savings ? <Check /> : <Close />,
            color: savings ? 'common.lightGreen' : 'error.main',
        },
        {
            text: 'Medical Emergency Shield',
            icon: medicalShields ? <Check /> : <PriorityHigh />,
            color: medicalShields ? 'common.lightGreen' : 'error.dark',
        },
        {
            text: 'Life Protection',
            icon: lifeProtection ? <Check /> : <Close />,
            color: lifeProtection ? 'common.lightGreen' : 'error.main',
        },
    ]
    return (
        <Stack
            bgcolor="background.paper"
            borderRadius={4}
            border="1px solid"
            borderColor="info.light"
            direction="column"
            gap={2}
            p={2}
        >
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <Typography variant="h6" fontSize={18}>
                    Financial Stability Score.
                </Typography>
                <Stack direction="row">
                    <Typography
                        color={getFnaScoreColor()}
                        fontSize={36}
                        fontWeight={900}
                    >
                        {' '}
                        {score}{' '}
                    </Typography>
                    <Typography alignSelf="end" p={1}>
                        {' '}
                        / 10
                    </Typography>
                </Stack>
            </Stack>
            <Divider />
            {otherInfo.map(({ color, icon, text }) => (
                <TextWithIcon
                    icon={icon}
                    text={text}
                    iconColor={color}
                    key={text}
                />
            ))}
            <Divider />
            <Stack direction="column" gap={2}>
                <Stack direction="row" alignItems="center" gap={1}>
                    <IconButton
                        sx={{
                            color: futurePlanning ? 'success' : 'error.dark',
                        }}
                    >
                        {futurePlanning ? <Check /> : <NewReleasesOutlined />}
                    </IconButton>
                    <Typography variant="overline">
                        FUTURE PLANNING {futurePlanning ? 'DONE' : 'PENDING'}!
                    </Typography>
                </Stack>
                <Button variant="contained" fullWidth>
                    BOOST FINANCIAL WELLNESS
                </Button>
            </Stack>
        </Stack>
    )
}

export const ClientProfile = () => {
    const { customerData, userAge, profilePhoto } = useCustomerContext()
    const { openFilePreview } = useGlobalContext()

    const [showRhythmChart, setShowRhythmChart] = useState(false)
    const navigate = useNavigate()
    const [showUserPortfolio, setShowUserPortfolio] = useState(false)
    const [showUserPortfolioFor, setShowUserPortfolioFor] = useState<
        'Policies' | 'Investments' | 'Fixed Deposits'
    >()
    const handleShowRhythmChart = () => setShowRhythmChart(true)
    const getGender = () => {
        switch (customerData?.gender.toLowerCase()) {
            case 'm':
                return 'Male'
            case 'f':
                return 'Female'
            case 'o':
                return 'Others'
            default:
                return 'Unknown'
        }
    }
    const getCustomerFnaScore = () => {
        if ((customerData?.fnaScore ?? 0) <= 0) {
            return 0
        }
        if ((customerData?.fnaScore ?? 0) > 10) {
            return 10
        }
        return customerData?.fnaScore ?? 0
    }

    const userInfo = [
        {
            text: `${getGender()} , ${userAge}`,
            icon:
                customerData?.gender.toLowerCase() === 'm' ? (
                    <Male />
                ) : (
                    <Female />
                ),
        },
        {
            text: customerData?.smokingStatus ? 'Smoker' : 'Non Smoker',
            icon: customerData?.smokingStatus ? (
                <SmokingRooms />
            ) : (
                <SmokeFree />
            ),
        },
        {
            text: customerData?.customerAddresses[0].cityName,
            icon: <LocationOnOutlined />,
        },
        {
            text: 'Marital Status Unknown',
            icon: <GroupOutlined />,
        },
    ]
    const portfolioOptions = [
        // {
        //     text: 'Policies',
        //     helperText: `${portfolioDummyData.policies.sold.length} Sold`,
        //     icon: <LocalPoliceOutlined />,
        // },
        {
            text: 'Investments',
            helperText: `${portfolioDummyData.investments.done.length} Done`,
            icon: <AccountBalanceWalletOutlined />,
        },
        // {
        //     text: 'Fixed Deposits',
        //     helperText: `${portfolioDummyData.fixedDeposits.open.length} Opened`,
        //     icon: <SavingsOutlined />,
        // },
    ]
    const lifeInsuranceArray = [
        { label: 'HDFC Click 2 Protect', value: 'hdfc1' },
        { label: 'HDFC Click 2 ', value: 'hdfc2' },
        { label: 'HDFC Click  Protect', value: 'hdfc3' },
        { label: 'HDFC  2 Protect', value: 'hdfc4' },
    ]

    return (
        <Stack>
            <Header
                options={{
                    text: {
                        title: 'Client Profile',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            <ClientPortfolio
                open={showUserPortfolio}
                openingFor={showUserPortfolioFor ?? 'Policies'}
                setOpen={setShowUserPortfolio}
            />
            <RhythmChart open={showRhythmChart} setOpen={setShowRhythmChart} />
            <Stack p={2} bgcolor="background.paper" direction="column" gap={3}>
                <Stack direction="row" gap={2} alignItems="center">
                    <Box
                        component="img"
                        src={profilePhoto}
                        borderRadius="100%"
                        height={60}
                        width={60}
                        border="2px solid white"
                        onClick={() =>
                            openFilePreview({
                                files: [
                                    {
                                        id: 'userDocId',
                                        path: profilePhoto,
                                    },
                                ],
                            })
                        }
                    />
                    <Stack direction="column" gap={1}>
                        <Typography
                            textTransform="capitalize"
                            fontSize={18}
                            variant="h6"
                        >
                            {customerData?.fullName}
                        </Typography>
                        <Typography variant="body2">
                            {customerData?.customerId}
                        </Typography>
                    </Stack>
                </Stack>
                <Grid
                    container
                    spacing={1}
                    columnSpacing={{ xs: 2, sm: 2, md: 3 }}
                >
                    {userInfo.map(({ icon, text }) => (
                        <Grid key={text} item xs={6} sm={3} md={3}>
                            <TextWithIcon icon={icon} text={text ?? ''} />
                        </Grid>
                    ))}
                </Grid>
                <ButtonGroup
                    variant="text"
                    fullWidth
                    color="secondary"
                    sx={{ height: 20, pb: 3 }}
                >
                    <Button onClick={handleShowRhythmChart} variant="text">
                        Rhythm Chart
                    </Button>
                    <Button onClick={() => navigate('details')} variant="text">
                        Full details
                    </Button>
                </ButtonGroup>
            </Stack>

            <Stack
                p={2}
                direction="column"
                gap={3}
                bgcolor="background.default"
            >
                <Carousel
                    autoplay
                    interval={3000}
                    data={lifeInsuranceArray}
                    renderItem={({ item, props }) => (
                        <Stack
                            className={
                                (clsx('carousel-slide'), props.className)
                            }
                            direction="row"
                            justifyContent="space-between"
                            bgcolor="primary.dark"
                            borderRadius={4}
                            p={2}
                            border="1px solid"
                            borderColor="info.light"
                        >
                            <Stack direction="column" gap={1}>
                                <Typography variant="h6" fontSize={11}>
                                    Upcoming Renewal- Term Insurance
                                </Typography>
                                <Typography variant="h6">
                                    {item.label}
                                </Typography>
                            </Stack>
                            <ArrowCircleRightOutlined color="info" />
                        </Stack>
                    )}
                    carouselOptions={{
                        mode: 'free-snap',
                        loop: true,
                        slides: {
                            perView: 1,
                        },
                    }}
                />
                {customerData?.customerFna.custFNAList.length === 0 ? (
                    <FnaPending
                        name={customerData?.firstName ?? ''}
                        customerId={customerData?.customerId ?? ''}
                    />
                ) : (
                    <>
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            bgcolor="background.paper"
                            borderRadius={4}
                            p={2}
                        >
                            <Stack direction="column" gap={1}>
                                <Typography variant="h6" fontSize={18}>
                                    Financial Profile
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color="common.lightgrey"
                                >
                                    updated today
                                </Typography>
                            </Stack>
                            <ArrowCircleRightOutlined color="info" />
                        </Stack>
                        <FnaProfile
                            futurePlanning={false}
                            lifeProtection
                            medicalShields={false}
                            savings={false}
                            score={getCustomerFnaScore()}
                        />
                    </>
                )}

                <Stack direction="column">
                    <Stack direction="row" justifyContent="space-between">
                        <Typography
                            textTransform="capitalize"
                            variant="h6"
                            fontSize={18}
                        >
                            {customerData?.firstName}&apos;s Portfolio
                        </Typography>
                        <IconButton color="info">
                            <Share />
                        </IconButton>
                    </Stack>
                    <Stack bgcolor="background.paper" p={2} borderRadius={4}>
                        {portfolioOptions.map(
                            ({ text, helperText, icon }, index) => (
                                <Fragment key={text}>
                                    {index !== 0 && (
                                        <Divider sx={{ mt: 2, mb: 2 }} />
                                    )}
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                        gap={2}
                                        onClick={() => {
                                            if (text === 'Investments') return
                                            setShowUserPortfolio(true)
                                            setShowUserPortfolioFor(
                                                text as
                                                    | 'Policies'
                                                    | 'Investments'
                                                    | 'Fixed Deposits'
                                            )
                                        }}
                                    >
                                        <TextWithIcon
                                            icon={icon}
                                            text={text}
                                            helperText={helperText}
                                            bold
                                        />
                                        <ArrowCircleRightOutlined color="info" />
                                    </Stack>
                                </Fragment>
                            )
                        )}
                    </Stack>
                </Stack>
                <Stack>
                    <Typography variant="h6" fontSize={18}>
                        Direct Sale
                    </Typography>
                    <Stack
                        bgcolor="background.paper"
                        p={2}
                        borderRadius={4}
                        alignItems="flex-start"
                        direction="column"
                        gap={2}
                    >
                        <Typography variant="h6">
                            Know exactly what you want to sell?
                        </Typography>
                        <Button sx={{ p: 0 }} variant="text">
                            START DIRECT SALE
                        </Button>
                    </Stack>
                </Stack>
            </Stack>
        </Stack>
    )
}
