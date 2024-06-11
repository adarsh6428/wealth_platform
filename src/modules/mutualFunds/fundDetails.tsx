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
import { format, parseISO } from 'date-fns'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ButtonContainer, Header, Riskometer } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCountryContext } from 'src/providers'
import {
    EFundSetupSteps,
    useMutualFundsContext,
} from 'src/providers/mutualFunds'
import { FundGraph } from './fundDetailsGraph'
import { useMinimumSipLumpsum, useMutualFundDetails } from './hooks'

const technicalDetailsTabValues = [
    {
        label: '1Y',
        value: '1Y',
    },
    {
        label: '3Y',
        value: '3Y',
    },
    {
        label: '5Y',
        value: '5Y',
    },
    {
        label: '10Y',
        value: '10Y',
    },
    {
        label: '15Y',
        value: '15Y',
    },
    {
        label: '20Y',
        value: '20Y',
    },
]

const graphTabValues = [
    {
        label: '1M',
        value: '1M',
    },
    {
        label: '6M',
        value: '6M',
    },
    {
        label: '1Y',
        value: '1Y',
    },
    {
        label: '3Y',
        value: '3Y',
    },
    {
        label: '5Y',
        value: '5Y',
    },
    {
        label: 'MAX',
        value: 'MAX',
    },
]
export type TGraphTabs = '1M' | '6M' | '1Y' | '3Y' | '5Y' | 'MAX'
export type TTechnicalDetailsTabs = '1Y' | '3Y' | '5Y' | '10Y' | '15Y' | '20Y'

export function FundDetails() {
    const { funds } = useMutualFundsContext()
    const { minimumLumpsumAmount, minimumSipAmount } = useMinimumSipLumpsum()
    const { isDesktop } = useViewPort()
    const { fundId, goalId } = useParams()
    const { symbol } = useCountryContext()
    const [selectedTechnicalDetailsTab, setSelectedTechnicalDetailsTab] =
        useState<TTechnicalDetailsTabs>('1Y')
    const [selectedGraphTab, setSelectedGraphTab] = useState<TGraphTabs>('1M')
    const [showCategoryAverage, setShowCategoryAverage] = useState(false)
    const { fundDetails, fundDetailsToDisplay } = useMutualFundDetails({
        selectedTechnicalDetailsTab,
        selectedGraphTab,
    })
    const [isExpanded, setIsExpanded] = useState<boolean>(true)
    const theme = useTheme()
    const navigate = useNavigate()
    const { customerId } = useParams()
    const dayEndNavDate = format(
        parseISO(
            fundDetails?.dayEndNAVDate ?? format(new Date(), 'yyyy-MM-dd')
        ),
        'do MMMM'
    )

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
                        {fundDetails?.fundName}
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
                                border: '1px solid ',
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
                                NAV as on {dayEndNavDate}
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
                                {fundDetails?.return1Yr.toFixed(2)}%
                            </Typography>
                        </Stack>
                    </Stack>
                    <FundGraph
                        selectedGraphTab={selectedGraphTab}
                        showCategoryAverage={showCategoryAverage}
                        categoryId={fundDetails?.categoryId ?? ''}
                    />
                    <Tabs
                        value={selectedGraphTab}
                        onChange={(e, value: TGraphTabs) => {
                            setSelectedGraphTab(value)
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
                        {graphTabValues.map((graphTab) => (
                            <Tab
                                key={graphTab.value}
                                value={graphTab.value}
                                label={
                                    <Chip
                                        sx={{ fontSize: 11 }}
                                        label={graphTab.label}
                                        color={
                                            selectedGraphTab === graphTab.value
                                                ? 'info'
                                                : 'primary'
                                        }
                                    />
                                }
                            />
                        ))}
                    </Tabs>
                </Stack>
                {/* <Stack direction="row" justifyContent="space-between">
                    <Stack direction="row" alignItems="center" gap={1}>
                        <Divider sx={{ width: 30, border: 0.1 }} />
                        <Typography variant="overline" fontSize={11}>
                            SHOW Category Average
                        </Typography>
                    </Stack>
                    <Switch
                        onChange={() => setShowCategoryAverage((p) => !p)}
                    />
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
                                    {fundDetailsToDisplay?.fundAge}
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
                                    {fundDetailsToDisplay.rating !== '-'
                                        ? `${fundDetailsToDisplay?.rating} Star`
                                        : 'Not rated'}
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
                                value={selectedTechnicalDetailsTab}
                                onChange={(e, value: TTechnicalDetailsTabs) => {
                                    setSelectedTechnicalDetailsTab(value)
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
                                {technicalDetailsTabValues.map(
                                    (technicalTab) => (
                                        <Tab
                                            key={technicalTab.value}
                                            value={technicalTab.value}
                                            label={
                                                <Chip
                                                    sx={{ fontSize: 11 }}
                                                    label={technicalTab.label}
                                                    color={
                                                        selectedTechnicalDetailsTab ===
                                                        technicalTab.value
                                                            ? 'info'
                                                            : 'primary'
                                                    }
                                                />
                                            }
                                        />
                                    )
                                )}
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
                        <Stack flex={1}>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography variant="body2">
                                    Exit Load
                                </Typography>
                                {/* <InfoOutlined /> */}
                            </Stack>
                            <Typography variant="h6">
                                {fundDetails?.deferloadvalue ?? '-'}
                            </Typography>
                        </Stack>
                        <Stack flex={1}>
                            <Stack
                                flex={1}
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography variant="body2">
                                    Expense Ratio
                                </Typography>
                                {/* <InfoOutlined /> */}
                            </Stack>
                            <Typography variant="h6">
                                {fundDetailsToDisplay?.expenseRatio ?? '-'}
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
            <ButtonContainer
                noBackground={isDesktop}
                zIndex={100}
                sx={{
                    justifyContent: isDesktop
                        ? 'flex-end!important'
                        : 'inherit',
                }}
            >
                <Link
                    to={`/${customerId}/mutual-funds/setupForm?activeStep=${EFundSetupSteps.accountSetup}&fundId=${fundId}${goalId ? `goalId=${goalId}}` : ''}`}
                    // to={`/${customerId}/mutual-funds/${goalId}/${fundId}/invest`}
                    style={{
                        textDecoration: 'none',
                        width: '100%',
                        maxWidth: isDesktop ? '250px' : 'inherit',
                    }}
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
