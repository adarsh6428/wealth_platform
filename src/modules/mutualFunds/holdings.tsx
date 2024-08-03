import {
    ArrowBack,
    Close,
    KeyboardArrowDownOutlined,
    KeyboardArrowUpOutlined,
} from '@mui/icons-material'
import { TabContext, TabList } from '@mui/lab'
import {
    Box,
    Button,
    Chip,
    Collapse,
    Container,
    Dialog,
    Divider,
    IconButton,
    Stack,
    Tab,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { format } from 'date-fns'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ButtonContainer, LoadingAnimation } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCountryContext } from 'src/providers'
import { Nullable } from 'src/utilities'
import { GoalsSchema } from '../goalsV2/goals.constants'
import { useCustomerHoldings } from './hooks/useCustomerHoldings'
import { MutualFundsHeader } from './mutualFundsHeader'

interface IHoldingDetails {
    totalCurr: number
    totalInvested: number
    totalReturns: number
    totalXirr: number
    distinctOrderType: Nullable<string[]>
}

export function Holdings() {
    const { isDesktop } = useViewPort()
    const [showReportDialog, setShowReportDialog] = useState(false)
    const [showShareDialog, setShowShareDialog] = useState(false)
    const [isShowingTransactions, setIsShowingTransactions] = useState(false)
    const theme = useTheme()
    const { formatCurrency } = useCountryContext()
    const { customerId } = useParams()
    const {
        holdings,
        transactions,
        userHoldings,
        holdingSummaryValues,
        setTabValue,
        tabValue,
        existingHolders,
        totalHoldings,
        selfHoldings,
        getCustomerHoldings,
        dynamicTabs,
    } = useCustomerHoldings()
    const { isMobile } = useViewPort()

    return (
        <Container disableGutters={isMobile} sx={{ height: '100dvh' }}>
            <MutualFundsHeader />
            {getCustomerHoldings.isFetching || !dynamicTabs ? (
                <LoadingAnimation />
            ) : (
                <TabContext value={tabValue}>
                    <Typography p={2} variant="h4" fontWeight={800}>
                        Holdings ({totalHoldings})
                    </Typography>
                    <TabList
                        textColor="secondary"
                        onChange={(_, newValue) => setTabValue(newValue)}
                        TabIndicatorProps={{
                            sx: {
                                display: 'none',
                            },
                        }}
                        sx={{
                            '.MuiTabs-flexContainer': {
                                gap: 2,
                                p: 2,
                                pt: 0,
                                overflowX: 'auto',
                                scrollbarWidth: 'none',
                                '::-webkit-scrollbar': {
                                    display: 'none',
                                },
                                '-ms-overflow-style': 'none',
                                'scrollbar-width': 'none',
                            },
                            '.MuiTab-root': {
                                textTransform: 'inherit',
                                fontSize: 14,
                                fontWeight: 700,
                                borderRadius: 10,
                                color: theme.palette.common.white,
                            },
                        }}
                    >
                        <Tab
                            sx={{
                                backgroundColor:
                                    tabValue === 'all'
                                        ? 'info.main'
                                        : 'primary.dark',
                            }}
                            label={`All (${
                                holdings?.relatedCustomerTransactionsAndHoldings?.flatMap(
                                    (client) => client.customerHoldings.holdings
                                ).length ?? 0
                            })`}
                            value="all"
                            aria-label="toggleMFP"
                            aria-expanded="false"
                        />
                        {existingHolders.isSelfExisting && (
                            <Tab
                                sx={{
                                    backgroundColor:
                                        tabValue === 'self'
                                            ? 'info.main'
                                            : 'primary.dark',
                                }}
                                label={`Self (${
                                    selfHoldings?.customerHoldings?.holdings
                                        ?.length ?? 0
                                })`}
                                value="self"
                                aria-label="toggleMFP"
                                aria-expanded="false"
                            />
                        )}
                        {dynamicTabs.map((tab) => (
                            <Tab
                                key={tab.label}
                                sx={{
                                    backgroundColor:
                                        tabValue === tab.label
                                            ? 'info.main'
                                            : 'primary.dark',
                                }}
                                label={`${tab.label} (${
                                    tab.value?.customerHoldings?.holdings
                                        ?.length ?? 0
                                })`}
                                value={tab.label}
                            />
                        ))}
                        {/* {existingHolders.isJointExisting && (
                            <Tab
                                sx={{
                                    backgroundColor:
                                        tabValue === 'joint'
                                            ? 'info.main'
                                            : 'primary.dark',
                                }}
                                label={`Joint (${jointHoldings?.customerHoldings?.holdings?.length})`}
                                value="joint"
                            />
                        )}

                        {existingHolders.isMinorExisting && (
                            <Tab
                                sx={{
                                    backgroundColor:
                                        tabValue === 'minor'
                                            ? 'info.main'
                                            : 'primary.dark',
                                }}
                                label={`Minor (${minorHoldings?.customerHoldings?.holdings?.length})`}
                                value="minor"
                            />
                        )} */}
                    </TabList>
                    <HoldingsStyled>
                        <Stack height="100%">
                            <Stack
                                bgcolor={theme.palette.background.paper}
                                p={2}
                            >
                                <Stack direction="column" gap={0.7}>
                                    <Typography variant="body2">
                                        Total Value (as of{' '}
                                        {format(new Date(), 'dd MMM, yy')})
                                    </Typography>
                                    <Typography
                                        variant="h5"
                                        lineHeight={theme.spacing(4)}
                                    >
                                        {formatCurrency(
                                            Math.trunc(
                                                (holdingSummaryValues?.totalValue ??
                                                    0) * 100
                                            ) / 100,
                                            {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2,
                                            }
                                        )}
                                    </Typography>
                                    <Typography
                                        variant="caption"
                                        sx={{
                                            lineHeight: theme.spacing(3),
                                            color:
                                                holdingSummaryValues?.amountChange >=
                                                0
                                                    ? theme.palette.common
                                                          .lightGreen
                                                    : theme.palette.error.main,
                                        }}
                                    >
                                        {formatCurrency(
                                            Math.trunc(
                                                (holdingSummaryValues?.amountChange ??
                                                    0) * 100
                                            ) / 100,
                                            {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2,
                                            }
                                        )}{' '}
                                        | 1D
                                    </Typography>
                                </Stack>
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                >
                                    <Stack direction="column">
                                        <Typography variant="body2">
                                            Invested
                                        </Typography>
                                        <Typography
                                            variant="overline"
                                            sx={{
                                                lineHeight: theme.spacing(3),
                                            }}
                                        >
                                            {formatCurrency(
                                                Math.trunc(
                                                    (holdingSummaryValues?.investedValue ??
                                                        0) * 100
                                                ) / 100,
                                                {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2,
                                                }
                                            )}
                                        </Typography>
                                    </Stack>
                                    <Stack direction="column">
                                        <Typography variant="body2">
                                            Returns
                                        </Typography>
                                        <Typography
                                            variant="overline"
                                            sx={{
                                                color:
                                                    holdingSummaryValues.totalValue -
                                                        holdingSummaryValues.investedValue >
                                                    0
                                                        ? theme.palette.common
                                                              .lightGreen
                                                        : theme.palette.error
                                                              .main,
                                                lineHeight: theme.spacing(3),
                                            }}
                                        >
                                            {formatCurrency(
                                                Math.trunc(
                                                    ((holdingSummaryValues.totalValue ??
                                                        0) -
                                                        (holdingSummaryValues.investedValue ??
                                                            0)) *
                                                        100
                                                ) / 100,
                                                {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2,
                                                }
                                            )}
                                        </Typography>
                                    </Stack>
                                    <Stack direction="column">
                                        <Typography variant="body2">
                                            XIRR
                                        </Typography>
                                        <Typography
                                            variant="overline"
                                            sx={{
                                                color:
                                                    holdingSummaryValues?.xirr >=
                                                    0
                                                        ? theme.palette.common
                                                              .lightGreen
                                                        : theme.palette.error
                                                              .main,
                                                lineHeight: theme.spacing(3),
                                            }}
                                        >
                                            {holdingSummaryValues.xirr ?? '0'}%
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </Stack>

                            <Stack direction="column" gap={2} p={2}>
                                {transactions.length ? (
                                    <Stack
                                        bgcolor="background.paper"
                                        p={2}
                                        borderRadius={4}
                                    >
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                            onClick={() =>
                                                setIsShowingTransactions(
                                                    (prev) => !prev
                                                )
                                            }
                                        >
                                            <Typography variant="h6">
                                                Transactions in Progress
                                            </Typography>
                                            <IconButton
                                                sx={{ alignItems: 'center' }}
                                                aria-label="arrowDownUp"
                                            >
                                                {!isShowingTransactions ? (
                                                    <KeyboardArrowDownOutlined />
                                                ) : (
                                                    <KeyboardArrowUpOutlined />
                                                )}
                                            </IconButton>
                                        </Stack>
                                        <Collapse in={isShowingTransactions}>
                                            <Stack direction="column" gap={2}>
                                                <Divider />
                                                <Stack
                                                    direction="column"
                                                    gap={2}
                                                >
                                                    {transactions.map(
                                                        (t, index) => (
                                                            <Stack
                                                                direction="column"
                                                                gap={1}
                                                                key={
                                                                    t.fundName +
                                                                    t.date
                                                                }
                                                            >
                                                                {index !==
                                                                    0 && (
                                                                    <Divider />
                                                                )}
                                                                <Stack
                                                                    direction="row"
                                                                    justifyContent="space-between"
                                                                    alignItems="center"
                                                                >
                                                                    <Chip
                                                                        label="In Progress"
                                                                        sx={{
                                                                            backgroundColor:
                                                                                'warning.light',
                                                                            fontWeight: 700,
                                                                        }}
                                                                    />
                                                                    <Typography
                                                                        variant="body2"
                                                                        fontSize={
                                                                            11
                                                                        }
                                                                    >
                                                                        {format(
                                                                            new Date(
                                                                                t.date
                                                                            ),
                                                                            'dd MMM, yy'
                                                                        )}
                                                                    </Typography>
                                                                </Stack>
                                                                <Stack
                                                                    direction="row"
                                                                    justifyContent="space-between"
                                                                    gap={2}
                                                                >
                                                                    <Typography
                                                                        variant="overline"
                                                                        textTransform="inherit"
                                                                        lineHeight={
                                                                            1.5
                                                                        }
                                                                    >
                                                                        {
                                                                            t.fundName
                                                                        }
                                                                    </Typography>
                                                                    <Typography variant="overline">
                                                                        {formatCurrency(
                                                                            Math.trunc(
                                                                                Number(
                                                                                    t.amount ??
                                                                                        0
                                                                                ) *
                                                                                    100
                                                                            ) /
                                                                                100,
                                                                            {
                                                                                minimumFractionDigits: 2,
                                                                                maximumFractionDigits: 2,
                                                                            }
                                                                        )}
                                                                    </Typography>
                                                                </Stack>
                                                            </Stack>
                                                        )
                                                    )}
                                                </Stack>
                                            </Stack>
                                        </Collapse>
                                    </Stack>
                                ) : null}
                                <Stack direction="column" gap={2}>
                                    {userHoldings?.map((holding) => (
                                        <Link
                                            to={`/mutual-funds/details/${customerId}/${holding.bseId}/${holding.schemeCode}/${encodeURIComponent(holding.folioNumber)}`}
                                            key={
                                                holding.schemeCode +
                                                holding.folioNumber
                                            }
                                            style={{
                                                textDecoration: 'none',
                                                color: theme.palette.common
                                                    .white,
                                            }}
                                        >
                                            <Stack
                                                bgcolor="background.paper"
                                                borderRadius={4}
                                                direction="column"
                                                gap={2}
                                                p={2}
                                            >
                                                <Stack
                                                    fontSize={11}
                                                    direction="row"
                                                    justifyContent="space-between"
                                                >
                                                    <Typography variant="body2">
                                                        {GoalsSchema[
                                                            holding.goal as keyof typeof GoalsSchema
                                                        ]?.title ??
                                                            'Independent Purchase'}
                                                    </Typography>
                                                    <Typography variant="body2">
                                                        {holding.distinctOrderType?.join(
                                                            ', '
                                                        )}
                                                    </Typography>
                                                </Stack>
                                                <Stack
                                                    direction="row"
                                                    justifyContent="space-between"
                                                    gap={2}
                                                >
                                                    <Typography
                                                        lineHeight={1.5}
                                                        textTransform="inherit"
                                                        variant="overline"
                                                    >
                                                        {holding.schemeName}
                                                    </Typography>
                                                    <Typography variant="overline">
                                                        {formatCurrency(
                                                            Math.trunc(
                                                                (holding?.currentValue ??
                                                                    0) * 100
                                                            ) / 100,
                                                            {
                                                                minimumFractionDigits: 2,
                                                                maximumFractionDigits: 2,
                                                            }
                                                        )}
                                                    </Typography>
                                                </Stack>
                                                <Stack
                                                    direction="row"
                                                    justifyContent="space-between"
                                                    gap={2}
                                                    color={
                                                        holding.xirr > 0
                                                            ? theme.palette
                                                                  .common
                                                                  .lightGreen
                                                            : theme.palette
                                                                  .error.main
                                                    }
                                                >
                                                    <Typography
                                                        variant="h2"
                                                        fontSize={11}
                                                    >
                                                        XIRR
                                                    </Typography>
                                                    <Typography
                                                        variant="h2"
                                                        fontSize={11}
                                                    >
                                                        {holding.xirr > 0
                                                            ? '+'
                                                            : '-'}
                                                        {holding.xirr?.toFixed(
                                                            2
                                                        )}
                                                    </Typography>
                                                </Stack>
                                            </Stack>
                                        </Link>
                                    ))}
                                </Stack>
                                <Button
                                    variant="outlined"
                                    color="secondary"
                                    href={`/mutual-funds/allTransactions/${customerId}/${holdingSummaryValues.bseId}`}
                                    disabled={
                                        tabValue === '' || tabValue === 'all'
                                    }
                                >
                                    VIEW ALL TRANSACTIONS
                                </Button>
                            </Stack>
                        </Stack>
                        <ButtonContainer
                            noBackground={isDesktop}
                            sx={{
                                // position: 'fixed',
                                justifyContent: 'center',
                            }}
                        >
                            <Button
                                variant="text"
                                onClick={() => setShowReportDialog(true)}
                                startIcon={
                                    <Box
                                        component="img"
                                        src="/assets/icons/lab_profile_icon.svg"
                                        width="24px"
                                        height="24px"
                                        alt="lab_profile_icon"
                                    />
                                }
                                sx={{
                                    color: 'common.white',
                                }}
                            >
                                Reports
                            </Button>
                        </ButtonContainer>
                    </HoldingsStyled>
                    <ReportsDialog
                        open={showReportDialog}
                        PaperProps={{
                            sx: {
                                position: 'absolute',
                                bottom: 0,
                                borderRadius: 4,
                                width: '90%',
                                minHeight: '300px',
                                backgroundColor: theme.palette.background.paper,
                            },
                        }}
                    >
                        {!showShareDialog ? (
                            <Stack p={2} gap={2}>
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                >
                                    <Typography variant="h4">
                                        Reports
                                    </Typography>
                                    <IconButton
                                        onClick={() =>
                                            setShowReportDialog(false)
                                        }
                                    >
                                        <Close />
                                    </IconButton>
                                </Stack>
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                >
                                    <Stack direction="column">
                                        <Typography variant="h6">
                                            Portfolio Snapshot
                                        </Typography>
                                        <Typography variant="body2">
                                            PDF
                                        </Typography>
                                    </Stack>
                                    <IconButton>
                                        <Box
                                            component="img"
                                            src="/assets/icons/share_windows_icon.svg"

                                            // onClick={() => {
                                            //     setShowShareDialog(true)
                                            // }}
                                        />
                                    </IconButton>
                                </Stack>
                                <Divider />
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                >
                                    <Stack direction="column">
                                        <Typography variant="h6">
                                            Tax Report - 80C ELSS Proof
                                        </Typography>
                                        <Typography variant="body2">
                                            PDF | Password is PAN in all caps.
                                        </Typography>
                                    </Stack>
                                    <IconButton>
                                        <Box
                                            component="img"
                                            src="/assets/icons/share_windows_icon.svg"
                                            onClick={() => {
                                                setShowShareDialog(true)
                                            }}
                                        />
                                    </IconButton>
                                </Stack>
                                <Divider />
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                >
                                    <Stack direction="column">
                                        <Typography variant="h6">
                                            Tax Report - Capital Gains
                                        </Typography>
                                        <Typography variant="body2">
                                            PDF | Password is PAN in all caps.
                                        </Typography>
                                    </Stack>
                                    <IconButton>
                                        <Box
                                            component="img"
                                            src="/assets/icons/share_windows_icon.svg"
                                            onClick={() => {
                                                setShowShareDialog(true)
                                            }}
                                        />
                                    </IconButton>
                                </Stack>
                            </Stack>
                        ) : (
                            <Stack p={2} gap={2}>
                                <Stack
                                    direction="row"
                                    // justifyContent="space-between"
                                    alignItems="center"
                                >
                                    <IconButton
                                        onClick={() =>
                                            setShowShareDialog(false)
                                        }
                                    >
                                        <ArrowBack />
                                    </IconButton>
                                    <Typography variant="h4">
                                        Share Document
                                    </Typography>
                                </Stack>
                                <Stack direction="column">
                                    <Typography variant="h6">
                                        Portfolio Snapshot
                                    </Typography>
                                    <Typography variant="body2">PDF</Typography>
                                </Stack>
                                <Stack justifyContent="space-between">
                                    <Button
                                        fullWidth
                                        variant="contained"
                                        sx={{ mb: theme.spacing(2) }}
                                    >
                                        SEND VIA EMAIL
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        color="secondary"
                                        sx={{ mb: theme.spacing(2) }}
                                    >
                                        SEND VIA WHATSAPP
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        color="secondary"
                                        sx={{ mb: theme.spacing(2) }}
                                    >
                                        SEND VIA SMS
                                    </Button>
                                </Stack>
                            </Stack>
                        )}
                    </ReportsDialog>
                </TabContext>
            )}
        </Container>
    )
}

const HoldingsStyled = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(2),
    flex: 1,
    minHeight: '100dvh',
    '.reports': {
        marginTop: 'auto',
        padding: theme.spacing(2),
        bottom: 0,
        left: 0,
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        position: 'sticky',
        backgroundColor: theme.palette.common.black,
        gap: theme.spacing(2),
    },
}))

const ReportsDialog = styled(Dialog)(({ theme }) => ({}))
