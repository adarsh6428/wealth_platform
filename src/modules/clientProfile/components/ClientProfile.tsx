import {
    AccountBalanceWalletOutlined,
    ArrowCircleRightOutlined,
    Check,
    Close,
    DescriptionOutlined,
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
    Container,
    Divider,
    Grid,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { ScriptableContext } from 'chart.js'
import { differenceInDays, format } from 'date-fns'
import { useState } from 'react'
import { Line } from 'react-chartjs-2'
import { useMutation } from 'react-query'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { authAxios, getApiUrl } from 'src/http'
import { getFnaScoreColor } from 'src/modules/fnaV2/helper'
import {
    useCustomerContext,
    useFnaGoalContext,
    useGlobalContext,
} from 'src/providers'
import { IFnaInput, handleDownloadFile } from 'src/utilities'
import { ClientPortfolio, RhythmChart } from '.'
import { useClientProfile } from '..'

interface ITextWithIconProps {
    icon: JSX.Element
    text: string
    iconColor?: string
    helperText?: string
    bold?: boolean
    wordWrap?: boolean
}
interface IFnaProfileProps {
    score: number
    savings: 'surplus' | 'deficit' | 'none'
    medicalShields: 'surplus' | 'deficit' | 'none'
    lifeProtection: 'surplus' | 'deficit' | 'none'
    retirement: 'surplus' | 'deficit' | 'none'
    futurePlanning: boolean
    isFNAExpired: boolean
}

interface IFnaOutput {
    backupSavings: BackupSavings
    lifeProtection: BackupSavings
    medical: BackupSavings
    retirement: BackupSavings
    riskProfile: string
}

interface BackupSavings {
    recommended: number
    current: number
    gap: number
    status: 'deficit' | 'surplus' | null
}

const TextWithIcon = ({
    icon,
    text,
    iconColor = 'common.lightgrey',
    helperText,
    bold = false,
    wordWrap = false,
}: ITextWithIconProps) => (
    <Stack direction="row" gap={1} alignItems="center">
        <IconButton sx={{ color: iconColor, p: 0 }} aria-label="portfolio-btn">
            {icon}
        </IconButton>
        <Stack direction="column" gap={1}>
            <Typography
                noWrap
                textOverflow="ellipsis"
                textTransform="capitalize"
                variant={bold ? 'h6' : 'body2'}
                width={wordWrap ? 140 : '100%'}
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
            alt="hour-glass"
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
    retirement,
    savings,
    score,
    isFNAExpired,
}: IFnaProfileProps) => {
    const { customerData } = useCustomerContext()
    const { fnaReportLink } = useCustomerContext()
    const { mutate: sendMessage } = useMutation(['sendMessage'], async () =>
        authAxios.post(getApiUrl('sendMessage'), {
            messagetype: 'FNADETAILS',
            uniqueid: customerData?.customerId,
            isEmail: true,
            isWhatsApp: true,
        })
    )
    const handleDownloadReport = async () => {
        if (!fnaReportLink) return
        toast.info(
            `Financial Assessment Report is being generated. It'll be shared to ${customerData?.firstName || 'customer'} and downloaded to your device once generated`
        )
        try {
            sendMessage()
            const blob = await fetch(fnaReportLink).then((r) => r.blob())
            handleDownloadFile(blob, 'fna-report')
        } catch (error) {
            console.log(error)
        }
    }
    const getFnaIcon = (value: 'surplus' | 'deficit' | 'none') => {
        switch (value) {
            case 'surplus':
                return <Check sx={{ color: 'common.lightGreen' }} />
            case 'deficit':
                return <PriorityHigh sx={{ color: 'error.dark' }} />
            case 'none':
                return <Close sx={{ color: 'error.main' }} />
            default:
                return <Close sx={{ color: 'error.main' }} />
        }
    }
    const otherInfo = [
        {
            text: 'Backup Savings',
            icon: getFnaIcon(savings),
        },
        {
            text: 'Medical Emergency Shield',
            icon: getFnaIcon(medicalShields),
        },
        {
            text: 'Life Protection',
            icon: getFnaIcon(lifeProtection),
        },
        {
            text: 'Retirement Fund',
            icon: getFnaIcon(retirement),
        },
    ]
    const { isDesktop } = useViewPort()
    return (
        <Stack
            bgcolor="background.paper"
            borderRadius={4}
            border="1px solid"
            borderColor={isFNAExpired ? 'error.main' : 'info.light'}
            direction="column"
            gap={2}
            p={2}
        >
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <Stack flexDirection="row">
                    <Typography variant="h6" fontSize={18}>
                        FNA Score{' '}
                    </Typography>
                    {isFNAExpired && (
                        <Typography variant="h5" color="common.redWarning">
                            (Expired)
                        </Typography>
                    )}
                </Stack>
                <Stack direction="row" sx={{ whiteSpace: 'nowrap' }}>
                    <Typography
                        color={getFnaScoreColor(score)}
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
            {otherInfo.map(({ icon, text }) => (
                <TextWithIcon icon={icon} text={text} key={text} />
            ))}
            <Divider />
            <Stack direction="column" gap={2}>
                <Stack direction="row" alignItems="center" gap={1}>
                    <IconButton
                        sx={{
                            color: futurePlanning ? 'success' : 'error.dark',
                        }}
                        aria-label="future-planing"
                    >
                        {futurePlanning ? (
                            <Check sx={{ color: 'common.lightGreen' }} />
                        ) : (
                            <NewReleasesOutlined />
                        )}
                    </IconButton>
                    <Typography
                        sx={{
                            color: futurePlanning
                                ? 'common.lightGreen'
                                : 'common.white',
                        }}
                        variant="overline"
                    >
                        FUTURE PLANNING {futurePlanning ? 'DONE' : 'PENDING'}!
                    </Typography>
                </Stack>
                {isFNAExpired ? (
                    <Stack
                        gap={1.5}
                        flexDirection={isDesktop ? 'row' : 'column'}
                    >
                        <Link
                            to={`/${customerData?.customerId}/fna`}
                            style={{
                                width: '100%',
                                textDecoration: 'none',
                                color: 'inherit',
                            }}
                        >
                            <Button variant="contained" fullWidth>
                                REDO ASSESSMENT
                            </Button>
                        </Link>
                        <Link
                            to={`/${customerData?.customerId}/fna/financial-analysis`}
                            style={{
                                width: '100%',
                                textDecoration: 'none',
                                color: 'inherit',
                            }}
                        >
                            <Button variant="outlined" fullWidth>
                                VIEW DETAILS
                            </Button>
                        </Link>
                    </Stack>
                ) : (
                    <Stack
                        gap={1.5}
                        flexDirection={isDesktop ? 'row' : 'column'}
                    >
                        {score > 6 && (
                            <Link
                                to={`/${customerData?.customerId}/fna/financial-analysis`}
                                style={{
                                    width: '100%',
                                    textDecoration: 'none',
                                    color: 'inherit',
                                }}
                            >
                                <Button variant="contained" fullWidth>
                                    CHECK UP ON FINANCIAL WELLNESS
                                </Button>
                            </Link>
                        )}
                        {score <= 6 && (
                            <Link
                                to={`/${customerData?.customerId}/fna`}
                                style={{
                                    width: '100%',
                                    textDecoration: 'none',
                                    color: 'inherit',
                                }}
                            >
                                <Button variant="contained" fullWidth>
                                    BOOST FINANCIAL WELLNESS
                                </Button>
                            </Link>
                        )}
                        <Button
                            variant="outlined"
                            fullWidth
                            onClick={handleDownloadReport}
                        >
                            SHARE FINANCIAL HEALTH REPORT
                        </Button>
                    </Stack>
                )}
            </Stack>
        </Stack>
    )
}

const FnaScoreHistory = ({
    dateX,
    scoreY,
}: {
    dateX: string[] | undefined
    scoreY: number[]
}) => {
    const theme = useTheme()
    const backgroundGradient = (context: ScriptableContext<'line'>) => {
        const { ctx, height } = context.chart
        const gradient = ctx.createLinearGradient(0, 0, 0, height)
        gradient.addColorStop(0, 'rgba(0, 156, 197, .2)')
        gradient.addColorStop(1, 'rgba(0, 156, 197, 0.00)')
        return gradient
    }

    let isBelowTarget = true

    const fnaGraphData = {
        data: scoreY,
        labels: dateX,
    }

    const compareLastTwoScores = (score: number[]) => {
        if (score.length < 2) {
            return 'Not enough data'
        }

        const lastScore = score[score.length - 1]
        const secondLastScore = score[score.length - 2]

        if (lastScore > secondLastScore) {
            isBelowTarget = false
            return 'Financial Score is improving!'
        }
        if (lastScore === secondLastScore) {
            return 'Financial Score is constant!'
        }
        isBelowTarget = true
        return 'Financial Score is decreasing!'
    }

    return (
        <>
            <Typography variant="h4">FNA Score History</Typography>
            <Stack
                direction="column"
                gap={2}
                p={2}
                width="100%"
                bgcolor="background.paper"
                borderRadius={4}
                alignItems="center"
            >
                <Stack
                    direction="row"
                    width="100%"
                    minHeight={250}
                    maxHeight={300}
                >
                    <Line
                        style={{
                            width: '100%',
                            height: '100%',
                        }}
                        options={{
                            maintainAspectRatio: false,
                            scales: {
                                x: {
                                    display: true,
                                },
                                y: {
                                    display: true,
                                    title: {
                                        display: false,
                                    },
                                    min: 0,
                                    max: 10,
                                },
                            },
                            plugins: {
                                legend: {
                                    display: false,
                                },
                            },
                            elements: {
                                point: {
                                    pointStyle: 'circle',
                                    hitRadius: 5,
                                },
                            },
                        }}
                        data={{
                            labels: fnaGraphData.labels,
                            datasets: [
                                {
                                    data: fnaGraphData.data,
                                    fill: 'origin',
                                    borderColor: isBelowTarget
                                        ? `${theme.palette.common.redWarning}`
                                        : `${theme.palette.common.incomeLeft}`,
                                    // borderColor: `${theme.palette.common.incomeLeft}`,
                                    tension: 0,
                                    pointRadius: 1,
                                    borderWidth: 1.5,
                                    backgroundColor: backgroundGradient,
                                },
                            ],
                        }}
                    />
                </Stack>
                <Typography
                    sx={{
                        // TODO: condition for rendering the bg
                        backgroundColor: 'common.darkGreen',
                        padding: theme.spacing(1, 2),
                        width: '100%',
                        borderRadius: 3,
                    }}
                    variant="body1"
                >
                    {compareLastTwoScores(scoreY)}
                </Typography>
            </Stack>
        </>
    )
}

export const ClientProfile = () => {
    const { customerId } = useParams()
    const { customerData, userAge, profilePhoto } = useCustomerContext()
    const { openFilePreview } = useGlobalContext()
    const { areGoalsPending } = useClientProfile()
    const { isFNAExpired, clientFnaData, formattedExpiryDate } =
        useFnaGoalContext()

    const [showRhythmChart, setShowRhythmChart] = useState(false)
    const navigate = useNavigate()
    const [showUserPortfolio, setShowUserPortfolio] = useState(false)
    const [showUserPortfolioFor, setShowUserPortfolioFor] = useState<
        'Policies' | 'Investments' | 'Fixed Deposits'
    >()
    const [searchParam] = useSearchParams()
    const showInvestments = searchParam.get('type') === 'customer'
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
                    <Male aria-label="male" />
                ) : (
                    <Female aria-label="female" />
                ),
        },
        {
            text: customerData?.smokingStatus ? 'Smoker' : 'Non Smoker',
            icon: customerData?.smokingStatus ? (
                <SmokingRooms aria-label="smoking-room" />
            ) : (
                <SmokeFree aria-label="smoking-free" />
            ),
        },
        {
            text:
                customerData?.customerAddresses[0]?.cityName || 'Not Available',
            icon: <LocationOnOutlined aria-label="loaction" />,
        },
        {
            text: 'Marital Status Unknown',
            icon: <GroupOutlined aria-label="group" />,
        },
    ]
    const portfolioOptions = [
        // {
        //     text: 'Policies',
        //     helperText: `${portfolioDummyData.policies.sold.length} Sold`,
        //     icon: <LocalPoliceOutlined />,
        // onClickEvent: ()=>console.log('here')
        // },
        {
            text: 'Investments',
            // helperText: `${portfolioDummyData.investments.done.length} Done`,
            icon: <AccountBalanceWalletOutlined />,
            onClickEvent: () =>
                navigate(`/mutual-funds/holdings/${customerId}`),
        },
        // {
        //     text: 'Fixed Deposits',
        //     helperText: `${portfolioDummyData.fixedDeposits.open.length} Opened`,
        //     icon: <SavingsOutlined />,
        // onClickEvent: ()=>console.log('here')
        // },
    ]
    // const lifeInsuranceArray = [
    //     { label: 'HDFC Click 2 Protect', value: 'hdfc1' },
    //     { label: 'HDFC Click 2 ', value: 'hdfc2' },
    //     { label: 'HDFC Click  Protect', value: 'hdfc3' },
    //     { label: 'HDFC  2 Protect', value: 'hdfc4' },
    // ]
    const fnaOutput: IFnaOutput | undefined =
        clientFnaData?.custFNAList?.[0]?.output

    const fnaInput: IFnaInput | undefined =
        clientFnaData?.custFNAList?.[0]?.input

    const fnaUpdatedDate = differenceInDays(
        new Date(),
        new Date(fnaInput?.updatedAt ?? new Date())
    )
    const { isMobile } = useViewPort()

    const dateaddedArray = clientFnaData?.allCustFNAList?.map((item) =>
        format(new Date(item.dateadded), 'MMM yy')
    )

    const scoreData =
        clientFnaData?.allCustFNAList.map((item) => item.score) ?? []

    return (
        <Container sx={{ px: 0 }}>
            <Stack>
                <Header
                    options={{
                        text: {
                            title: 'Client Profile',
                        },
                        iconAction: {
                            primary: () => navigate(-1),
                            secondary: () =>
                                navigate(
                                    `/${customerData?.customerId}/customer-notes`
                                ),
                        },
                        icon: {
                            secondary: (
                                <IconButton aria-label="description-btn">
                                    <DescriptionOutlined />
                                </IconButton>
                            ),
                        },
                    }}
                />
                <ClientPortfolio
                    open={showUserPortfolio}
                    openingFor={showUserPortfolioFor ?? 'Policies'}
                    setOpen={setShowUserPortfolio}
                />
                <RhythmChart
                    open={showRhythmChart}
                    setOpen={setShowRhythmChart}
                />
                {isFNAExpired && (
                    <Typography
                        bgcolor="common.darkRed"
                        p={1.5}
                        textAlign="center"
                        variant="body1"
                    >
                        {formattedExpiryDate}
                    </Typography>
                )}
                <Stack
                    p={2}
                    bgcolor="background.paper"
                    direction="column"
                    gap={3}
                >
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
                            alt="user"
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
                                <TextWithIcon
                                    wordWrap
                                    icon={icon}
                                    text={text ?? ''}
                                />
                            </Grid>
                        ))}
                    </Grid>
                    <ButtonGroup
                        variant="text"
                        fullWidth
                        color="secondary"
                        sx={{
                            height: isMobile ? 20 : '',
                            pb: isMobile ? 3 : '',
                        }}
                    >
                        <Button onClick={handleShowRhythmChart} variant="text">
                            Rhythm Chart
                        </Button>
                        <Button
                            onClick={() => navigate('details')}
                            variant="text"
                        >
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
                    {/* <Carousel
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
                            spacing: 10,
                        },
                    }}
                /> */}
                    {clientFnaData?.custFNAList?.length === 0 &&
                    clientFnaData?.custFNAExpired?.length === 0 ? (
                        <FnaPending
                            name={customerData?.firstName ?? ''}
                            customerId={customerData?.customerId ?? ''}
                        />
                    ) : (
                        <>
                            <Link
                                to={`/${customerData?.customerId}/fna/assessment-report`}
                                style={{
                                    width: '100%',
                                    textDecoration: 'none',
                                    color: 'inherit',
                                }}
                            >
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    bgcolor="background.paper"
                                    borderRadius={4}
                                    p={2}
                                >
                                    <Stack direction="column" gap={1}>
                                        <Typography variant="h6" fontSize={18}>
                                            Financial Assessment Report
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="common.lightgrey"
                                        >
                                            {fnaUpdatedDate === 0
                                                ? 'Updated Today'
                                                : `updated ${fnaUpdatedDate} days ago`}
                                        </Typography>
                                    </Stack>
                                    <ArrowCircleRightOutlined color="info" />
                                </Stack>
                            </Link>
                            <FnaProfile
                                futurePlanning={areGoalsPending}
                                lifeProtection={
                                    fnaOutput?.lifeProtection?.status
                                        ? fnaOutput?.lifeProtection.status
                                        : 'none'
                                }
                                medicalShields={
                                    fnaOutput?.medical?.status
                                        ? fnaOutput?.medical.status
                                        : 'none'
                                }
                                savings={
                                    fnaOutput?.backupSavings?.status
                                        ? fnaOutput?.backupSavings.status
                                        : 'none'
                                }
                                retirement={
                                    fnaOutput?.retirement?.status
                                        ? fnaOutput?.retirement.status
                                        : 'none'
                                }
                                isFNAExpired={isFNAExpired}
                                score={getCustomerFnaScore()}
                            />
                            {clientFnaData?.custFNAList &&
                                clientFnaData?.allCustFNAList.length > 1 && (
                                    <FnaScoreHistory
                                        dateX={dateaddedArray}
                                        scoreY={scoreData}
                                    />
                                )}
                        </>
                    )}

                    {showInvestments && (
                        <Stack direction="column">
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography
                                    textTransform="capitalize"
                                    variant="h6"
                                    fontSize={18}
                                >
                                    {customerData?.firstName}&apos;s Portfolio
                                </Typography>
                                <IconButton color="info" aria-label="share-btn">
                                    <Share />
                                </IconButton>
                            </Stack>
                            <Stack
                                bgcolor="background.paper"
                                p={2}
                                borderRadius={4}
                            >
                                {portfolioOptions.map(
                                    ({ text, icon, onClickEvent }, index) => (
                                        <Stack
                                            onClick={onClickEvent}
                                            key={text}
                                        >
                                            {index !== 0 && (
                                                <Divider
                                                    sx={{ mt: 2, mb: 2 }}
                                                />
                                            )}
                                            <Stack
                                                direction="row"
                                                justifyContent="space-between"
                                                alignItems="center"
                                                gap={2}
                                                onClick={() => {
                                                    if (text === 'Investments')
                                                        return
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
                                                    // helperText={helperText}
                                                    bold
                                                />
                                                <ArrowCircleRightOutlined color="info" />
                                            </Stack>
                                        </Stack>
                                    )
                                )}
                            </Stack>
                        </Stack>
                    )}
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
                            <Button
                                sx={{ p: 0, minWidth: '150px' }}
                                variant="text"
                                href={`/${customerId}/profile/sell`}
                            >
                                START DIRECT SALE
                            </Button>
                        </Stack>
                    </Stack>
                </Stack>
            </Stack>
        </Container>
    )
}
