import {
    ExpandLessOutlined,
    ExpandMoreOutlined,
    InfoOutlined,
} from '@mui/icons-material'
import {
    Button,
    Card,
    Chip,
    Collapse,
    Container,
    Stack,
    Tab,
    Tabs,
    Typography,
    alpha,
    useTheme,
} from '@mui/material'
import { differenceInYears } from 'date-fns'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ButtonContainer, Header, Riskometer } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCountryContext } from 'src/providers'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import { IRiskProfile } from 'src/utilities'
import { useMinimumSipLumpsum, useMutualFundDetails } from './hooks'

interface IFundDetailsToDisplay {
    low: number | string
    high: number | string
    fundAge: number | string
    rating: number | string
    investmentTypes: string[]
    alpha: number | string
    beta: number | string
    trackingError: number | string
    treynorRatio: number | string
    sharpeRatio: number | string
    standardDeviation: number | string
    minInvestmentLumpSum?: number | string
    minInvestmentSIP?: number | string
    exitLoad: number | string
    expenseRatio: number | string
    riskometerAngle: number
    riskProfileText?: IRiskProfile
}

const replaceZeroWithDash = (value: number) =>
    Number(value) !== 0 ? value : '-'

export function FundDetails() {
    const { funds } = useMutualFundsContext()
    const { fundDetails } = useMutualFundDetails()
    const { minimumLumpsumAmount, minimumSipAmount } = useMinimumSipLumpsum()
    const { isDesktop } = useViewPort()
    const { fundId, goalId } = useParams()
    const { symbol } = useCountryContext()
    const [selectedTab, setSelectedTab] = useState<
        '1 Y' | '3 Y' | '5 Y' | '10 Y' | '15 Y' | '20 Y'
    >('1 Y')
    const [isExpanded, setIsExpanded] = useState<boolean>(true)
    const rating = replaceZeroWithDash(
        Number(funds?.find((fund) => fund.mStarID === fundId)?.ratingOverall)
    )
    const low52Week = replaceZeroWithDash(Number(fundDetails?.nAV52wkLow))
    const high52Week = replaceZeroWithDash(Number(fundDetails?.nAV52wkHigh))
    const investmentTypes = [
        'One Time',
        fundDetails?.sIPAvailability ? 'SIP' : '',
    ]
    const riskProfile = funds?.find((fund) => fund.mStarID === fundId)
        ?.indianRiskLevel
    const expenseRatio = replaceZeroWithDash(
        Number(
            funds?.find((fund) => fund.mStarID === fundId)?.netExpenseRatio
        ) ?? 0
    )
    const fundAge = differenceInYears(
        new Date(),
        new Date(fundDetails?.inceptionDate as string)
    )
    const riskometerAngle = Number(
        riskProfile?.toLowerCase() === 'very low risk'
            ? 30
            : riskProfile?.toLowerCase() === 'low to moderate risk'
            ? 60
            : riskProfile?.toLowerCase() === 'moderate risk'
            ? 90
            : riskProfile?.toLowerCase() === 'moderately high risk'
            ? 150
            : riskProfile?.toLowerCase() === 'very high risk'
            ? 180
            : 0
    )
    const alphaValue = replaceZeroWithDash(
        Number(
            selectedTab === '1 Y'
                ? fundDetails?.alpha1yr
                : selectedTab === '3 Y'
                ? fundDetails?.alpha3yr
                : selectedTab === '5 Y'
                ? fundDetails?.alpha5yr
                : selectedTab === '10 Y'
                ? fundDetails?.alpha10yr
                : selectedTab === '15 Y'
                ? fundDetails?.alpha15yr
                : selectedTab === '20 Y'
                ? fundDetails?.alpha20yr
                : 0
        )
    )
    const betaValue = replaceZeroWithDash(
        Number(
            selectedTab === '1 Y'
                ? fundDetails?.beta1yr
                : selectedTab === '3 Y'
                ? fundDetails?.beta3yr
                : selectedTab === '5 Y'
                ? fundDetails?.beta5yr
                : selectedTab === '10 Y'
                ? fundDetails?.beta10yr
                : selectedTab === '15 Y'
                ? fundDetails?.beta15yr
                : selectedTab === '20 Y'
                ? fundDetails?.beta20yr
                : 0
        )
    )
    const trackingErrorValue = replaceZeroWithDash(
        Number(
            selectedTab === '1 Y'
                ? fundDetails?.trackingerror10yr
                : selectedTab === '3 Y'
                ? fundDetails?.trackingerror3yr
                : selectedTab === '5 Y'
                ? fundDetails?.trackingerror5yr
                : selectedTab === '10 Y'
                ? fundDetails?.trackingerror10yr
                : selectedTab === '15 Y'
                ? fundDetails?.trackingerror15yr
                : selectedTab === '20 Y'
                ? fundDetails?.trackingerror20yr
                : 0
        )
    )
    const treynorRatioValue = replaceZeroWithDash(
        Number(
            selectedTab === '1 Y'
                ? fundDetails?.treynorratio1yr
                : selectedTab === '3 Y'
                ? fundDetails?.treynorratio3yr
                : selectedTab === '5 Y'
                ? fundDetails?.treynorratio5yr
                : selectedTab === '10 Y'
                ? fundDetails?.treynorratio10yr
                : selectedTab === '15 Y'
                ? fundDetails?.treynorratio15yr
                : selectedTab === '20 Y'
                ? fundDetails?.treynorratio20yr
                : 0
        )
    )

    const sharpeRatioValue = replaceZeroWithDash(
        Number(
            selectedTab === '1 Y'
                ? fundDetails?.sharperatio1yr
                : selectedTab === '3 Y'
                ? fundDetails?.sharperatio3yr
                : selectedTab === '5 Y'
                ? fundDetails?.sharperatio5yr
                : selectedTab === '10 Y'
                ? fundDetails?.sharperatio10yr
                : selectedTab === '15 Y'
                ? fundDetails?.sharperatio15yr
                : selectedTab === '20 Y'
                ? fundDetails?.sharperatio20yr
                : 0
        )
    )
    const standardDeviationValue = replaceZeroWithDash(
        Number(
            selectedTab === '1 Y'
                ? fundDetails?.stddev1yr
                : selectedTab === '3 Y'
                ? fundDetails?.stddev3yr
                : selectedTab === '5 Y'
                ? fundDetails?.stddev5yr
                : selectedTab === '10 Y'
                ? fundDetails?.stddev10yr
                : selectedTab === '15 Y'
                ? fundDetails?.stddev15yr
                : selectedTab === '20 Y'
                ? fundDetails?.stddev20yr
                : 0
        )
    )

    const fundDetailsToDisplay: IFundDetailsToDisplay =
        selectedTab === '1 Y'
            ? {
                  low: low52Week,
                  high: high52Week,
                  fundAge,
                  rating,
                  investmentTypes,
                  alpha: alphaValue,
                  beta: betaValue,
                  trackingError: trackingErrorValue,
                  treynorRatio: treynorRatioValue,
                  sharpeRatio: sharpeRatioValue,
                  standardDeviation: standardDeviationValue,
                  minInvestmentLumpSum: fundDetails?.minimumLumpsumInvestment,
                  minInvestmentSIP: fundDetails?.minimumSipInvestment,
                  exitLoad: 1,
                  expenseRatio,
                  riskometerAngle,
                  riskProfileText: riskProfile,
              }
            : selectedTab === '3 Y'
            ? {
                  low: low52Week,
                  high: high52Week,
                  fundAge,
                  rating,
                  investmentTypes,
                  alpha: alphaValue,
                  beta: betaValue,
                  trackingError: trackingErrorValue,
                  treynorRatio: treynorRatioValue,
                  sharpeRatio: sharpeRatioValue,
                  standardDeviation: standardDeviationValue,
                  minInvestmentLumpSum: fundDetails?.minimumLumpsumInvestment,
                  minInvestmentSIP: fundDetails?.minimumSipInvestment,
                  exitLoad: 1.5,
                  expenseRatio,
                  riskometerAngle,
                  riskProfileText: riskProfile,
              }
            : selectedTab === '5 Y'
            ? {
                  low: low52Week,
                  high: high52Week,
                  fundAge,
                  rating,
                  investmentTypes,
                  alpha: alphaValue,
                  beta: betaValue,
                  trackingError: trackingErrorValue,
                  treynorRatio: treynorRatioValue,
                  sharpeRatio: sharpeRatioValue,
                  standardDeviation: standardDeviationValue,
                  minInvestmentLumpSum: fundDetails?.minimumLumpsumInvestment,
                  minInvestmentSIP: fundDetails?.minimumSipInvestment,
                  exitLoad: 2,
                  expenseRatio,
                  riskometerAngle,
                  riskProfileText: riskProfile,
              }
            : selectedTab === '10 Y'
            ? {
                  low: low52Week,
                  high: high52Week,
                  fundAge,
                  rating,
                  investmentTypes,
                  alpha: alphaValue,
                  beta: betaValue,
                  trackingError: trackingErrorValue,
                  treynorRatio: treynorRatioValue,
                  sharpeRatio: sharpeRatioValue,
                  standardDeviation: standardDeviationValue,
                  minInvestmentLumpSum: fundDetails?.minimumLumpsumInvestment,
                  minInvestmentSIP: fundDetails?.minimumSipInvestment,
                  exitLoad: 2.5,
                  expenseRatio,
                  riskometerAngle,
                  riskProfileText: riskProfile,
              }
            : selectedTab === '15 Y'
            ? {
                  low: low52Week,
                  high: high52Week,
                  fundAge,
                  rating,
                  investmentTypes,
                  alpha: alphaValue,
                  beta: betaValue,
                  trackingError: trackingErrorValue,
                  treynorRatio: treynorRatioValue,
                  sharpeRatio: sharpeRatioValue,
                  standardDeviation: standardDeviationValue,
                  minInvestmentLumpSum: fundDetails?.minimumLumpsumInvestment,
                  minInvestmentSIP: fundDetails?.minimumSipInvestment,
                  exitLoad: 3,
                  expenseRatio,
                  riskometerAngle,
                  riskProfileText: riskProfile,
              }
            : selectedTab === '20 Y'
            ? {
                  low: low52Week,
                  high: high52Week,
                  fundAge,
                  rating,
                  investmentTypes,
                  alpha: alphaValue,
                  beta: betaValue,
                  trackingError: trackingErrorValue,
                  treynorRatio: treynorRatioValue,
                  sharpeRatio: sharpeRatioValue,
                  standardDeviation: standardDeviationValue,
                  minInvestmentLumpSum: fundDetails?.minimumLumpsumInvestment,
                  minInvestmentSIP: fundDetails?.minimumSipInvestment,
                  exitLoad: 3.5,
                  expenseRatio,
                  riskometerAngle,
                  riskProfileText: riskProfile,
              }
            : {
                  low: low52Week,
                  high: high52Week,
                  fundAge,
                  rating,
                  investmentTypes,
                  alpha: alphaValue,
                  beta: betaValue,
                  trackingError: trackingErrorValue,
                  treynorRatio: treynorRatioValue,
                  sharpeRatio: sharpeRatioValue,
                  standardDeviation: standardDeviationValue,
                  minInvestmentLumpSum: fundDetails?.minimumLumpsumInvestment,
                  minInvestmentSIP: fundDetails?.minimumSipInvestment,
                  exitLoad: 0,
                  expenseRatio,
                  riskometerAngle,
                  riskProfileText: riskProfile,
              }

    const theme = useTheme()
    const navigate = useNavigate()
    const { customerId } = useParams()

    return (
        <Container
            sx={{ backgroundColor: theme.palette.background.default }}
            disableGutters
        >
            <Header
                options={{
                    icon: {
                        secondary: <InfoOutlined />,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                    text: {
                        title: 'Mutual Fund Details',
                    },
                }}
            />

            <Stack p={2} gap={2}>
                <Stack gap={2}>
                    <Typography variant="h4" fontWeight={800}>
                        {
                            funds?.find((fund) => fund.mStarID === fundId)
                                ?.fundName
                        }
                    </Typography>
                    <Stack
                        display="flex"
                        flexDirection="row"
                        justifyContent="space-between"
                    >
                        <Typography variant="overline" textTransform="inherit">
                            {fundDetails?.nAVChange} % D
                        </Typography>
                        <Chip
                            sx={{
                                backgroundColor: 'transparent',
                                border: '1px solid white',
                                color: 'common.white',
                            }}
                            label={
                                funds?.find((fund) => fund.mStarID === fundId)
                                    ?.broadCategoryGroup
                            }
                        />
                    </Stack>
                </Stack>
                <Stack direction="column">
                    <Stack direction="row" gap={5}>
                        <Stack>
                            <Typography variant="body2" fontSize={11}>
                                NAV as on {fundDetails?.dayEndNAVDate}
                            </Typography>
                            <Typography
                                variant="overline"
                                textTransform="inherit"
                            >
                                {symbol} {fundDetails?.dayEndNAV}
                            </Typography>
                        </Stack>
                        <Stack>
                            <Typography variant="body2" fontSize={11}>
                                Returns (annualized)
                            </Typography>
                            <Typography
                                variant="overline"
                                textTransform="inherit"
                            >
                                {fundDetails?.return1Yr}%
                            </Typography>
                        </Stack>
                    </Stack>
                    {/* <Line
                        options={{
                            scales: {
                                x: {
                                    display: false,
                                },
                                y: {
                                    display: false,
                                },
                            },
                            plugins: {
                                legend: {
                                    display: false,
                                },
                            },
                        }}
                        data={
                            fund?.lineGraphData as ChartData<
                                'line',
                                number[],
                                string
                            >
                        }
                    /> */}
                    {/* <Tabs
                        value={selectedTab}
                        onChange={(
                            e,
                            value:
                                | '1 Y'
                                | '3 Y'
                                | '5 Y'
                                | '10 Y'
                                | '15 Y'
                                | '20 Y'
                        ) => {
                            setSelectedTab(value)
                        }}
                        sx={{
                            ' .MuiTab-root': {
                                minWidth: 57,
                                maxWidth: 0,
                                padding: 0,
                                alignItems: 'start',
                            },
                            '& .MuiTabs-indicator': {
                                display: 'none',
                            },
                        }}
                    >
                        <Tab
                            value="1 Y"
                            label={
                                <Chip
                                    label="1M"
                                    color={
                                        selectedTab === '1 Y'
                                            ? 'info'
                                            : 'primary'
                                    }
                                />
                            }
                        />
                        <Tab
                            value="3 Y"
                            label={
                                <Chip
                                    label="6M"
                                    color={
                                        selectedTab === '3 Y'
                                            ? 'info'
                                            : 'primary'
                                    }
                                />
                            }
                        />
                        <Tab
                            value="5 Y"
                            label={
                                <Chip
                                    label="1Y"
                                    color={
                                        selectedTab === '5 Y'
                                            ? 'info'
                                            : 'primary'
                                    }
                                />
                            }
                        />
                        <Tab
                            value="10 Y"
                            label={
                                <Chip
                                    label="3Y"
                                    color={
                                        selectedTab === '10 Y'
                                            ? 'info'
                                            : 'primary'
                                    }
                                />
                            }
                        />
                        <Tab
                            value="15 Y"
                            label={
                                <Chip
                                    label="5Y"
                                    color={
                                        selectedTab === '15 Y'
                                            ? 'info'
                                            : 'primary'
                                    }
                                />
                            }
                        />
                        <Tab
                            value="20 Y"
                            label={
                                <Chip
                                    label="MAX"
                                    color={
                                        selectedTab === '20 Y'
                                            ? 'info'
                                            : 'primary'
                                    }
                                />
                            }
                        />
                    </Tabs> */}
                </Stack>
                {/* <Stack direction="row" justifyContent="space-between">
                    <Stack direction="row" alignItems="center" gap={1}>
                        <Divider sx={{ width: 30, border: 0.1 }} />
                        <Typography variant="overline" fontSize={11}>
                            SHOW Category Average
                        </Typography>
                    </Stack>
                    <Switch />
                </Stack> */}
                <Card
                    sx={{
                        p: 2,
                        gap: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        borderRadius: 3.51,
                    }}
                >
                    <Typography variant="h4" fontWeight={800}>
                        Fund Details
                    </Typography>
                    <Stack direction="column" gap={2}>
                        <Typography fontSize={18} fontWeight={800}>
                            General Details
                        </Typography>
                        <Stack direction="row">
                            <Stack flex={1} direction="column">
                                <Typography
                                    color={alpha(
                                        theme.palette.common.white,
                                        0.5
                                    )}
                                    variant="body2"
                                >
                                    {/* {selectedTab} */}
                                    52 Week Low
                                </Typography>
                                <Typography variant="h6" color="error">
                                    {symbol}
                                    {fundDetailsToDisplay?.low}
                                </Typography>
                            </Stack>
                            <Stack flex={1} direction="column">
                                <Typography
                                    color={alpha(
                                        theme.palette.common.white,
                                        0.5
                                    )}
                                    variant="body2"
                                >
                                    {/* {selectedTab}  */}
                                    52 Week High
                                </Typography>
                                <Typography
                                    variant="h6"
                                    color="common.incomeLeft"
                                >
                                    {symbol}
                                    {fundDetailsToDisplay?.high}
                                </Typography>
                            </Stack>
                        </Stack>
                        <Stack direction="row">
                            <Stack flex={1} direction="column">
                                <Typography
                                    color={alpha(
                                        theme.palette.common.white,
                                        0.5
                                    )}
                                    variant="body2"
                                >
                                    Fund Age
                                </Typography>
                                <Typography variant="h6">
                                    {fundDetailsToDisplay?.fundAge}y
                                </Typography>
                            </Stack>
                            <Stack flex={1} direction="column">
                                <Typography
                                    color={alpha(
                                        theme.palette.common.white,
                                        0.5
                                    )}
                                    variant="body2"
                                >
                                    Rating
                                </Typography>
                                <Typography variant="h6">
                                    {fundDetailsToDisplay?.rating} Star
                                </Typography>
                            </Stack>
                        </Stack>
                        <Stack>
                            <Typography
                                color={alpha(theme.palette.common.white, 0.5)}
                                variant="body2"
                            >
                                Investment Types
                            </Typography>
                            <Typography variant="h6">
                                {fundDetailsToDisplay?.investmentTypes.join(
                                    ', '
                                )}
                            </Typography>
                        </Stack>
                    </Stack>
                    <Stack gap={2}>
                        <Stack
                            onClick={() => setIsExpanded((p) => !p)}
                            direction="row"
                            justifyContent="space-between"
                        >
                            <Typography fontSize={18} fontWeight={800}>
                                Technical Details
                            </Typography>
                            {isExpanded ? (
                                <ExpandLessOutlined />
                            ) : (
                                <ExpandMoreOutlined />
                            )}
                        </Stack>
                        <Collapse in={isExpanded}>
                            <Tabs
                                value={selectedTab}
                                onChange={(
                                    e,
                                    value:
                                        | '1 Y'
                                        | '3 Y'
                                        | '5 Y'
                                        | '10 Y'
                                        | '15 Y'
                                        | '20 Y'
                                ) => {
                                    setSelectedTab(value)
                                }}
                                sx={{
                                    ' .MuiTab-root': {
                                        minWidth: 50,
                                        maxWidth: 0,
                                        padding: 0,
                                        alignItems: 'start',
                                    },
                                    '& .MuiTabs-indicator': {
                                        display: 'none',
                                    },
                                }}
                            >
                                <Tab
                                    value="1 Y"
                                    label={
                                        <Chip
                                            sx={{ fontSize: 11 }}
                                            label="1Y"
                                            color={
                                                selectedTab === '1 Y'
                                                    ? 'info'
                                                    : 'primary'
                                            }
                                        />
                                    }
                                />
                                <Tab
                                    value="3 Y"
                                    label={
                                        <Chip
                                            sx={{ fontSize: 11 }}
                                            label="3Y"
                                            color={
                                                selectedTab === '3 Y'
                                                    ? 'info'
                                                    : 'primary'
                                            }
                                        />
                                    }
                                />
                                <Tab
                                    value="5 Y"
                                    label={
                                        <Chip
                                            sx={{ fontSize: 11 }}
                                            label="5Y"
                                            color={
                                                selectedTab === '5 Y'
                                                    ? 'info'
                                                    : 'primary'
                                            }
                                        />
                                    }
                                />
                                <Tab
                                    value="10 Y"
                                    label={
                                        <Chip
                                            sx={{ fontSize: 11 }}
                                            label="10Y"
                                            color={
                                                selectedTab === '10 Y'
                                                    ? 'info'
                                                    : 'primary'
                                            }
                                        />
                                    }
                                />
                                <Tab
                                    value="15 Y"
                                    label={
                                        <Chip
                                            sx={{ fontSize: 11 }}
                                            label="15Y"
                                            color={
                                                selectedTab === '15 Y'
                                                    ? 'info'
                                                    : 'primary'
                                            }
                                        />
                                    }
                                />
                                <Tab
                                    value="20 Y"
                                    label={
                                        <Chip
                                            sx={{ fontSize: 11 }}
                                            label="20Y"
                                            color={
                                                selectedTab === '20 Y'
                                                    ? 'info'
                                                    : 'primary'
                                            }
                                        />
                                    }
                                />
                            </Tabs>
                            <Stack gap={2} pt={1}>
                                <Stack direction="row">
                                    <Stack flex={1}>
                                        <Typography
                                            color={alpha(
                                                theme.palette.common.white,
                                                0.5
                                            )}
                                            variant="body2"
                                        >
                                            Alpha
                                        </Typography>
                                        <Typography variant="h6">
                                            {fundDetailsToDisplay?.alpha}
                                        </Typography>
                                    </Stack>
                                    <Stack flex={1}>
                                        <Typography
                                            color={alpha(
                                                theme.palette.common.white,
                                                0.5
                                            )}
                                            variant="body2"
                                        >
                                            Beta
                                        </Typography>

                                        <Typography variant="h6">
                                            {fundDetailsToDisplay?.beta}
                                        </Typography>
                                    </Stack>
                                </Stack>
                                <Stack direction="row">
                                    <Stack flex={1}>
                                        <Typography
                                            color={alpha(
                                                theme.palette.common.white,
                                                0.5
                                            )}
                                            variant="body2"
                                        >
                                            Tracking Error
                                        </Typography>
                                        <Typography variant="h6">
                                            {
                                                fundDetailsToDisplay?.trackingError
                                            }
                                        </Typography>
                                    </Stack>
                                    <Stack flex={1}>
                                        <Typography
                                            color={alpha(
                                                theme.palette.common.white,
                                                0.5
                                            )}
                                            variant="body2"
                                        >
                                            Treynor Ratio
                                        </Typography>
                                        <Typography variant="h6">
                                            {fundDetailsToDisplay?.treynorRatio}
                                        </Typography>
                                    </Stack>
                                </Stack>
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                >
                                    <Stack flex={1}>
                                        <Typography
                                            color={alpha(
                                                theme.palette.common.white,
                                                0.5
                                            )}
                                            variant="body2"
                                        >
                                            Sharpe Ratio
                                        </Typography>
                                        <Typography variant="h6">
                                            {fundDetailsToDisplay?.sharpeRatio}
                                        </Typography>
                                    </Stack>
                                    <Stack flex={1}>
                                        <Typography
                                            color={alpha(
                                                theme.palette.common.white,
                                                0.5
                                            )}
                                            variant="body2"
                                        >
                                            Standard Deviation
                                        </Typography>
                                        <Typography variant="h6">
                                            {
                                                fundDetailsToDisplay?.standardDeviation
                                            }
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </Stack>
                        </Collapse>
                    </Stack>
                </Card>

                <Card
                    sx={{
                        p: 2,
                        gap: 2,
                        display: 'flex',
                        flexDirection: 'column',
                    }}
                >
                    <Typography variant="h4" fontWeight={800}>
                        Investment Details
                    </Typography>
                    <Stack>
                        <Typography color="common.white" variant="body2">
                            Minimum Investment (Lump sum)
                        </Typography>
                        <Typography variant="h6">
                            {symbol}
                            {minimumLumpsumAmount?.toLocaleString()}
                        </Typography>
                    </Stack>
                    <Stack>
                        <Typography color="common.white" variant="body2">
                            Minimum Investment (SIP)
                        </Typography>
                        <Typography variant="h6">
                            {symbol}
                            {minimumSipAmount?.toLocaleString()}
                        </Typography>
                    </Stack>
                    <Stack direction="row" gap={2}>
                        {/* <Stack flex={1}>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography variant="body2">
                                    Exit Load
                                </Typography>
                                <InfoOutlined />
                            </Stack>
                            <Typography variant="h6">
                                {dummyFundDetails?.exitLoad}
                            </Typography>
                        </Stack> */}
                        <Stack flex={1}>
                            <Stack
                                flex={1}
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography variant="body2">
                                    Expense Ratio
                                </Typography>
                                <InfoOutlined />
                            </Stack>
                            <Typography variant="h6">
                                {fundDetailsToDisplay?.expenseRatio}
                            </Typography>
                        </Stack>
                    </Stack>
                </Card>
                <Card
                    sx={{
                        p: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                    }}
                >
                    <Typography variant="h4" fontWeight={800}>
                        Riskometer
                    </Typography>
                    <Riskometer
                        mapScoreAngle={fundDetailsToDisplay?.riskometerAngle}
                        riskProfileText={`Capital is ${fundDetailsToDisplay?.riskProfileText}`}
                    />
                </Card>
            </Stack>
            <ButtonContainer noBackground={isDesktop} zIndex={100}>
                <Link
                    to={`/${customerId}/mutual-funds/${goalId}/${fundId}/invest`}
                    style={{ textDecoration: 'none', width: '100%' }}
                >
                    <Button
                        fullWidth
                        variant="contained"
                        sx={{
                            backgroundColor: theme.palette.common.incomeLeft,
                        }}
                    >
                        Invest
                    </Button>
                </Link>
            </ButtonContainer>
        </Container>
    )
}
