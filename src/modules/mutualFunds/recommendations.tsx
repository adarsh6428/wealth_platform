import {
    ArrowCircleRight,
    BorderColorOutlined,
    CreditCard,
    FavoriteBorderOutlined,
    InfoOutlined,
    Support,
} from '@mui/icons-material'
import {
    Box,
    Card,
    CardContent,
    CardMedia,
    CircularProgress,
    IconButton,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Header } from 'src/components'
import { useCountryContext } from 'src/providers'
import { Goal } from 'src/utilities'
import { GoalFulfillment } from '.'
import { useRecommendations } from './hooks'

export interface IGoalProps {
    label?: string
    price?: string
    currentGap?: string
    suggestedInvestment?: string
    value: number
}

export function Recommendations() {
    const navigate = useNavigate()
    const { customerId } = useParams()
    const [searchParam, setSearchParam] = useSearchParams()

    const { goals, fna, getClientFna, selectedGoal, setSelectedGoal } =
        useRecommendations()

    const handleCardClick = (goal: Goal) => {
        setSelectedGoal(goal)
        const urlParams = new URLSearchParams(searchParam)
        urlParams.set('goalId', goal.goalId)
        setSearchParam(urlParams)
    }
    const theme = useTheme()
    const pillarCardData = [
        {
            label: 'Life Insurance',
            icon: <Support fontSize="small" />,
            price: '~ ₹5 to ₹8K / M',
            value: 30,
        },
        {
            label: 'Health Insurance',
            icon: <FavoriteBorderOutlined fontSize="small" />,
            price: '~ ₹2 to ₹3K / M',
            value: 60,
        },
        {
            label: 'Emergency Fund',
            icon: <CreditCard fontSize="small" />,
            price: '~ ₹5 to ₹8K / M',
            value: 90,
        },
    ]

    const allGoals = goals?.goalsDetails?.filter((goal) => goal.pendingGap > 0)

    const partiallyClosedGoals = allGoals?.filter(
        (goal) => goal.percentCompletion > 0
    )
    const goalsToBePlannedFor = allGoals?.filter(
        (goal) => goal.percentCompletion === 0
    )

    const { symbol } = useCountryContext()
    const securedFna = fna?.filter(
        (item) => item?.completionPercentage && (item?.fNAScore ?? 0) > 50
    )
    const totalInvestmentNeeded = goalsToBePlannedFor?.reduce(
        (acc, item) => acc + item.newInvestmentValue,
        0
    )
    console.log(selectedGoal)
    return (
        <Stack height="100dvh">
            {selectedGoal ? (
                <GoalFulfillment
                    onClose={() => {
                        searchParam.delete('goalId')
                        setSelectedGoal(null)
                    }}
                    selectedGoal={selectedGoal}
                />
            ) : (
                <>
                    <Header
                        options={{
                            icon: {
                                secondary: <InfoOutlined />,
                            },
                            iconAction: {
                                primary: () => navigate(-1),
                            },
                            text: {
                                title: 'Recommendations',
                                subtitle: 'Rohan Vikram Sharma',
                            },
                        }}
                    />
                    {getClientFna.isLoading || getClientFna.isLoading ? (
                        <CircularProgress
                            color="secondary"
                            sx={{ alignSelf: 'center', mt: 2 }}
                        />
                    ) : (
                        <Stack height="100%">
                            <RecommendationsStyled direction="column">
                                {/* <Typography variant="h5" fontWeight={800}>
                            Pillars Of Financial Security.
                        </Typography>
                        <Box className="pillarCard-container">
                            {fna.map((item) => (
                                <Card className="card" key={item.fnaId}>
                                    <CardMedia className="card-media">
                                        <Box
                                            position="relative"
                                            display="inline-flex"
                                        >
                                            <CircularProgress
                                                variant="determinate"
                                                disableShrink
                                                value={100}
                                                sx={{
                                                    color: 'primary',
                                                    position: 'absolute',
                                                    left: 0,
                                                }}
                                                thickness={5}
                                                size={50}
                                            />
                                            <CircularProgress
                                                thickness={5}
                                                size={50}
                                                variant="determinate"
                                                sx={{
                                                    color:
                                                        (item?.fNAScore ?? 0) >
                                                        50
                                                            ? theme.palette
                                                                  .common
                                                                  .incomeLeft
                                                            : theme.palette
                                                                  .error.main,
                                                }}
                                                value={item.fNAScore}
                                            />
                                            <Box
                                                position="absolute"
                                                zIndex={10}
                                                top={14}
                                                left={14}
                                                right={0}
                                                bottom={0}
                                                display="flex"
                                                alignItems="center"
                                                justifyContent="center"
                                                height={22}
                                                width={22}
                                                component="img"
                                                src={`/assets/images/${FnaSteps.find(
                                                    (fna) =>
                                                        fna.id === item.fnaId
                                                )?.key}.svg`}
                                            />
                                        </Box>
                                    </CardMedia>
                                    <CardContent className="card-content">
                                        <Typography
                                            textTransform="inherit"
                                            variant="overline"
                                            lineHeight={0}
                                        >
                                            {item.fnaName}
                                        </Typography>
                                    </CardContent>
                                    <IconButton sx={{ padding: '10px 0 0 0' }}>
                                        <ArrowCircleRight />
                                    </IconButton>
                                    {(item?.fNAScore ?? 0) > 50 && (
                                        <Typography
                                            variant="body2"
                                            fontSize={11}
                                            color="common.white"
                                            padding="10px 0 0 0"
                                        >
                                            Score: {item.fNAScore}
                                        </Typography>
                                    )}
                                </Card>
                            ))}
                        </Box>
                        <Stack direction="row" gap={2}>
                            <Box
                                component="img"
                                src="/assets/icons/emergency_icon.svg"
                            />
                            <Typography variant="overline">
                                Only {securedFna?.length} out of {fna?.length}{' '}
                                is secured!
                            </Typography>
                        </Stack> */}

                                <Stack>
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography
                                            variant="h5"
                                            fontWeight={800}
                                        >
                                            Goals To Be Planned For.
                                        </Typography>
                                        <IconButton
                                            href={`/${customerId}/goals`}
                                        >
                                            <BorderColorOutlined />
                                        </IconButton>
                                    </Stack>
                                    <Stack direction="column" gap={2} pt={2}>
                                        {goalsToBePlannedFor?.map((item) => (
                                            <Card
                                                onClick={() =>
                                                    handleCardClick(item)
                                                }
                                                className="goals-card"
                                                key={item.goalId}
                                            >
                                                <Stack
                                                    direction="row"
                                                    justifyContent="space-between"
                                                    alignItems="center"
                                                >
                                                    <Box display="flex" gap={2}>
                                                        <CardMedia
                                                            sx={{
                                                                width: 50,
                                                                position:
                                                                    'relative',
                                                            }}
                                                        >
                                                            <CircularProgress
                                                                thickness={6}
                                                                sx={{
                                                                    color: 'primary',
                                                                    position:
                                                                        'absolute',
                                                                    left: 0,
                                                                }}
                                                                variant="determinate"
                                                                value={100}
                                                            />
                                                            <CircularProgress
                                                                thickness={6}
                                                                sx={{
                                                                    color:
                                                                        item.percentCompletion >
                                                                        50
                                                                            ? theme
                                                                                  .palette
                                                                                  .common
                                                                                  .lightGreen
                                                                            : theme
                                                                                  .palette
                                                                                  .common
                                                                                  .spend,
                                                                }}
                                                                variant="determinate"
                                                                value={
                                                                    item.percentCompletion
                                                                }
                                                            />
                                                        </CardMedia>
                                                        <CardContent
                                                            sx={{
                                                                padding:
                                                                    '0 !important',
                                                                width: '100%',
                                                            }}
                                                        >
                                                            <Typography variant="h6">
                                                                {item.goalName}
                                                            </Typography>
                                                            <Typography
                                                                variant="body2"
                                                                fontSize={11}
                                                                color="common.white"
                                                            >
                                                                {symbol}{' '}
                                                                {Math.ceil(
                                                                    (item.newInvestmentValue ??
                                                                        0) / 12
                                                                )}{' '}
                                                                / M
                                                            </Typography>
                                                        </CardContent>
                                                    </Box>
                                                    <IconButton>
                                                        <ArrowCircleRight />
                                                    </IconButton>
                                                </Stack>
                                            </Card>
                                        ))}
                                    </Stack>
                                </Stack>

                                {!!partiallyClosedGoals?.length && (
                                    <Stack gap={2}>
                                        <Typography variant="h6">
                                            Partially Closed Goals
                                        </Typography>
                                        <Stack direction="column">
                                            {partiallyClosedGoals?.map(
                                                (item) => (
                                                    <Card
                                                        onClick={() =>
                                                            handleCardClick(
                                                                item
                                                            )
                                                        }
                                                        className="goals-card"
                                                        key={item.goalName}
                                                    >
                                                        <Stack
                                                            direction="row"
                                                            justifyContent="space-between"
                                                            alignItems="center"
                                                            // pb={1}
                                                        >
                                                            <Box
                                                                display="flex"
                                                                gap={2}
                                                            >
                                                                <CardMedia
                                                                    sx={{
                                                                        width: 50,
                                                                        position:
                                                                            'relative',
                                                                    }}
                                                                >
                                                                    <CircularProgress
                                                                        thickness={
                                                                            6
                                                                        }
                                                                        sx={{
                                                                            color: 'primary',
                                                                            position:
                                                                                'absolute',
                                                                            left: 0,
                                                                        }}
                                                                        variant="determinate"
                                                                        value={
                                                                            100
                                                                        }
                                                                    />
                                                                    <CircularProgress
                                                                        thickness={
                                                                            6
                                                                        }
                                                                        sx={{
                                                                            color:
                                                                                item?.percentCompletion >
                                                                                50
                                                                                    ? theme
                                                                                          .palette
                                                                                          .common
                                                                                          .incomeLeft
                                                                                    : theme
                                                                                          .palette
                                                                                          .common
                                                                                          .spend,
                                                                        }}
                                                                        variant="determinate"
                                                                        value={
                                                                            item.percentCompletion
                                                                        }
                                                                    />
                                                                </CardMedia>
                                                                <Stack
                                                                    textAlign="center"
                                                                    alignSelf="center"
                                                                >
                                                                    <Typography variant="h6">
                                                                        {
                                                                            item.goalName
                                                                        }
                                                                    </Typography>
                                                                </Stack>
                                                            </Box>
                                                            <IconButton>
                                                                <ArrowCircleRight />
                                                            </IconButton>
                                                        </Stack>
                                                        {/* <Divider />
                                <Typography
                                    pt={2}
                                    variant="body2"
                                    fontSize={11}
                                    color="common.lightGreen"
                                >
                                    {symbol}
                                    {item.pendingGap}
                                </Typography> */}
                                                    </Card>
                                                )
                                            )}
                                        </Stack>
                                    </Stack>
                                )}
                            </RecommendationsStyled>
                            <BottomBarStyled>
                                <Typography variant="body2">
                                    Total Investment Needed
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color="common.lightGreen"
                                    fontWeight={700}
                                >
                                    {symbol}
                                    {Math.ceil(
                                        (totalInvestmentNeeded ?? 0) / 12
                                    )}{' '}
                                    / M
                                </Typography>
                            </BottomBarStyled>
                        </Stack>
                    )}
                </>
            )}
        </Stack>
    )
}
const BottomBarStyled = styled(Stack)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: theme.spacing(2),
    position: 'sticky',
    bottom: 0,
    backgroundColor: theme.palette.common.black,
    marginTop: 'auto',
}))

const RecommendationsStyled = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(2),
    padding: theme.spacing(2),
    '.pillarCard-container': {
        display: 'flex',
        gap: theme.spacing(1),
        width: '100%',
        overflow: 'auto',
        minHeight: 200,
        '-ms-overflow-style': 'none',
        'scrollbar-width': 'none',
        '.card': {
            minWidth: 110,
            maxWidth: 110,
            borderRadius: 18,
            padding: theme.spacing(1),
            // flex: 1,
            border: `1px solid ${theme.palette.info.main}`,
            '.card-media': {
                position: 'relative',
            },
            '.card-content': {
                padding: '10px 0 0 0 ',
            },
        },
    },

    '.goals-card': {
        padding: theme.spacing(1),
        alignItems: 'center',
        borderRadius: 18,
        border: `1px solid ${theme.palette.info.main}`,
    },
}))
