import { yupResolver } from '@hookform/resolvers/yup'
import {
    ArrowBack,
    Close,
    KeyboardArrowDownOutlined,
    KeyboardArrowUpOutlined,
    KeyboardDoubleArrowDown,
    KeyboardDoubleArrowRight,
    KeyboardDoubleArrowUp,
} from '@mui/icons-material'
import { TabContext } from '@mui/lab'
import {
    Box,
    Button,
    Chip,
    Collapse,
    Container,
    Dialog,
    DialogContent,
    DialogTitle,
    Divider,
    IconButton,
    MenuItem,
    Select,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { format } from 'date-fns'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Link, useParams } from 'react-router-dom'
import { ButtonContainer, DropDown, LoadingAnimation } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCountryContext } from 'src/providers'
import { Nullable, yup } from 'src/utilities'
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
    const [showSysTerminatebtn, setShowSysTerminatebtn] = useState(false)
    const [selectedTab, setSelectedTab] = useState<'holding' | 'systematic'>(
        'holding'
    )
    const [isSIPPauseDialogOpen, setIsSIPPauseDialogOpen] = useState(false)
    const [isSIPTerminateDialogOpen, setIsSIPTerminateDialogOpen] =
        useState(false)
    const theme = useTheme()
    const { formatCurrency } = useCountryContext()
    const { customerId } = useParams()
    const {
        holdings,
        transactions,
        // userHoldings,
        groupedHoldings,
        holdingSummaryValues,
        setTabValue,
        tabValue,
        existingHolders,
        totalHoldings,
        // selfHoldings,
        getCustomerHoldings,
        dynamicTabs,
    } = useCustomerHoldings()
    const { isMobile } = useViewPort()
    const systematicPlans = [
        {
            id: 1,
            schemeName: 'Franklin India Smaller Companies Direct Fund Growth',
            investedAmount: 56555,
            orderDate: '2024-08-03T12:37:50.053579Z',
            startdate: '2024-01-03T12:37:50.053579Z',
            enddate: '2028-01-03T12:37:50.053579Z',
            type: 'SIP',
            switchTo: null,
        },
        {
            id: 2,
            schemeName: 'Quant Small Cap Fund',
            investedAmount: 15000,
            orderDate: '2024-08-03T12:37:50.053579Z',
            startdate: '2024-01-03T12:37:50.053579Z',
            enddate: '2028-01-03T12:37:50.053579Z',
            type: 'SWP',
            switchTo: null,
        },
        {
            id: 3,
            schemeName: 'Quant Small Cap Fund',
            investedAmount: 10000,
            orderDate: '2024-08-03T12:37:50.053579Z',
            startdate: '2024-01-03T12:37:50.053579Z',
            enddate: '2028-01-03T12:37:50.053579Z',
            type: 'STP',
            switchTo: 'Tata Defense Fund',
        },
    ]

    const getChipIcon = (type: string) => {
        switch (type) {
            case 'SIP':
                return <KeyboardDoubleArrowUp />
            case 'STP':
                return <KeyboardDoubleArrowRight />
            case 'SWP':
                return <KeyboardDoubleArrowDown />
            default:
                return <KeyboardDoubleArrowUp />
        }
    }
    const Form = useForm({
        defaultValues: {
            installments: '',
        },
        resolver: yupResolver(
            yup.object().shape({
                installments: yup.string().required(),
            })
        ),
    })
    const handlePauseSIPDialog = Form.handleSubmit((values) => {
        console.log(values)
    })

    return (
        <Container disableGutters={isMobile} sx={{ height: '100dvh' }}>
            <MutualFundsHeader />
            {getCustomerHoldings.isFetching || !dynamicTabs ? (
                <LoadingAnimation />
            ) : (
                <TabContext value={tabValue}>
                    <Stack
                        sx={{
                            backgroundColor: 'primary.dark',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <Select
                            value={tabValue}
                            onChange={(e) => setTabValue(e.target.value)}
                            displayEmpty
                            autoWidth
                            sx={{
                                backgroundColor: 'primary.dark',
                                color: theme.palette.common.white,
                                borderRadius: 0,
                                fontSize: 14,
                                fontWeight: 700,
                                p: 1,
                                textAlign: 'center',
                                justifyContent: 'center',
                                '.MuiSelect-select': {
                                    display: 'flex',
                                    alignItems: 'center',
                                },
                                '&:before, &:after': {
                                    borderColor: 'transparent', // Remove the underline (optional)
                                },
                                '& .MuiSelect-icon': {
                                    color: theme.palette.common.white,
                                },
                                '.MuiOutlinedInput-notchedOutline': {
                                    border: 'none',
                                },
                            }}
                            MenuProps={{
                                // we can use MenuListProps also
                                PaperProps: {
                                    sx: {
                                        backgroundColor: 'primary.dark',
                                        left: '0 !important',
                                        borderRadius: 4,
                                        margin: theme.spacing(0, 2),
                                        padding: theme.spacing(0, 2),
                                        minWidth:
                                            '-webkit-fill-available !important',
                                        '.MuiMenuItem-root:not(:last-child)': {
                                            borderBottom: '1px solid #ccc',
                                        },
                                    },
                                },
                            }}
                            // slotProps={{
                            //     root: {
                            //         sx: {
                            //             borderRadius: 5,
                            //             bgcolor: 'primary.dark',
                            //             width: '100%',
                            //             border: '2px solid #22c896',
                            //         },
                            //     },
                            //     input: {
                            //         sx: {
                            //             border: '2px solid #ccc',
                            //         },
                            //     },
                            // }}
                        >
                            {/* "All" option */}
                            {/* <MenuItem value="all">
                                All (
                                {holdings?.relatedCustomerTransactionsAndHoldings?.flatMap(
                                    (client) => client.customerHoldings.holdings
                                ).length ?? 0}
                                )
                            </MenuItem> */}

                            {/* "Self" option */}
                            {existingHolders.isSelfExisting && (
                                <MenuItem value="self">
                                    Self’s Holdings (
                                    {holdings?.parentCustomerName.split(' ')[0]}
                                    )
                                    {/* (
                                    {selfHoldings?.customerHoldings?.holdings
                                        ?.length ?? 0}
                                    ) */}
                                </MenuItem>
                            )}

                            {/* Dynamic options */}
                            {dynamicTabs.map((tab) => (
                                <MenuItem key={tab.label} value={tab.label}>
                                    {tab.label}
                                    {/* (
                                    {tab.value?.customerHoldings?.holdings
                                        ?.length ?? 0}
                                    ) */}
                                </MenuItem>
                            ))}

                            {/* Uncomment the following sections if needed */}
                            {/* 
                                {existingHolders.isJointExisting && (
                                    <MenuItem value="joint">
                                        Joint ({jointHoldings?.customerHoldings?.holdings?.length})
                                    </MenuItem>
                                )}

                                {existingHolders.isMinorExisting && (
                                    <MenuItem value="minor">
                                        Minor ({minorHoldings?.customerHoldings?.holdings?.length})
                                    </MenuItem>
                                )}
                            */}
                        </Select>
                    </Stack>

                    {/* <TabList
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
                        )} 
                    </TabList> */}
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
                            <Stack direction="row" mt={1} gap={1} p={2}>
                                <Button
                                    variant="contained"
                                    sx={{
                                        backgroundColor:
                                            selectedTab === 'holding'
                                                ? 'info.dark'
                                                : 'primary.dark',
                                        textTransform: 'capitalize',
                                    }}
                                    onClick={() => setSelectedTab('holding')}
                                    disableRipple
                                >
                                    Holdings ({totalHoldings})
                                </Button>
                                <Button
                                    variant="contained"
                                    sx={{
                                        backgroundColor:
                                            selectedTab === 'systematic'
                                                ? 'info.dark'
                                                : 'primary.dark',
                                        textTransform: 'capitalize',
                                    }}
                                    onClick={() => setSelectedTab('systematic')}
                                    disableRipple
                                >
                                    Systematic Plans (4)
                                </Button>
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
                                    {selectedTab === 'holding' && (
                                        <Box>
                                            {Object.entries(
                                                groupedHoldings
                                            ).map(([folioNumber, holdings]) => (
                                                <div key={folioNumber}>
                                                    <Typography
                                                        variant="h6"
                                                        sx={{
                                                            marginBottom: 2,
                                                            paddingLeft: 1.5,
                                                            borderLeft: `4px solid ${theme.palette.info.dark}`,
                                                        }}
                                                    >
                                                        Folio {folioNumber}
                                                    </Typography>
                                                    {holdings.map((holding) => (
                                                        <Link
                                                            to={`/mutual-funds/details/${customerId}/${holding.bseId}/${holding.schemeCode}/${encodeURIComponent(holding.folioNumber)}`}
                                                            key={
                                                                holding.schemeCode +
                                                                holding.folioNumber
                                                            }
                                                            style={{
                                                                textDecoration:
                                                                    'none',
                                                                color: theme
                                                                    .palette
                                                                    .common
                                                                    .white,
                                                            }}
                                                        >
                                                            <Stack
                                                                bgcolor="background.paper"
                                                                borderRadius={4}
                                                                direction="column"
                                                                gap={0}
                                                                p={2}
                                                                mb={2} // Add margin bottom for spacing between cards
                                                            >
                                                                {/* <Stack
                                                                    fontSize={
                                                                        11
                                                                    }
                                                                    direction="row"
                                                                    justifyContent="space-between"
                                                                >
                                                                    <Typography variant="body2">
                                                                        {GoalsSchema[
                                                                            holding.goal as keyof typeof GoalsSchema
                                                                        ]
                                                                            ?.title ??
                                                                            'Independent Purchase'}
                                                                    </Typography>
                                                                    <Typography variant="body2">
                                                                        {holding.distinctOrderType?.join(
                                                                            ', '
                                                                        )}
                                                                    </Typography>
                                                                </Stack> */}
                                                                <Stack
                                                                    direction="row"
                                                                    justifyContent="space-between"
                                                                    gap={2}
                                                                    mb={1}
                                                                >
                                                                    <Typography
                                                                        lineHeight={
                                                                            1.5
                                                                        }
                                                                        textTransform="inherit"
                                                                        variant="overline"
                                                                    >
                                                                        {
                                                                            holding?.schemeName
                                                                        }
                                                                    </Typography>
                                                                </Stack>
                                                                <Stack
                                                                    direction="row"
                                                                    justifyContent="space-between"
                                                                    alignItems="center"
                                                                    gap={2}
                                                                >
                                                                    <Typography
                                                                        variant="h2"
                                                                        fontSize={
                                                                            11
                                                                        }
                                                                    >
                                                                        {Number(
                                                                            Math.trunc(
                                                                                (holding?.units ??
                                                                                    0) *
                                                                                    100
                                                                            ) /
                                                                                100
                                                                        ).toFixed(
                                                                            2
                                                                        )}{' '}
                                                                        Units
                                                                    </Typography>
                                                                    <Typography
                                                                        variant="overline"
                                                                        color={
                                                                            holding.differenceInValue >
                                                                            0
                                                                                ? theme
                                                                                      .palette
                                                                                      .common
                                                                                      .lightGreen
                                                                                : theme
                                                                                      .palette
                                                                                      .error
                                                                                      .main
                                                                        }
                                                                        lineHeight={
                                                                            2
                                                                        }
                                                                    >
                                                                        {formatCurrency(
                                                                            Math.trunc(
                                                                                (holding?.currentValue ??
                                                                                    0) *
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
                                                                <Stack
                                                                    direction="row"
                                                                    justifyContent="space-between"
                                                                    alignItems="center"
                                                                    gap={2}
                                                                >
                                                                    <Stack
                                                                        direction="row"
                                                                        justifyContent="flex-start"
                                                                        gap={1}
                                                                    >
                                                                        <Typography
                                                                            variant="caption"
                                                                            fontSize={
                                                                                11
                                                                            }
                                                                        >
                                                                            XIRR
                                                                        </Typography>
                                                                        <Typography
                                                                            variant="caption"
                                                                            fontSize={
                                                                                11
                                                                            }
                                                                        >
                                                                            {holding.xirr >
                                                                            0
                                                                                ? '+'
                                                                                : '-'}
                                                                            {holding.xirr?.toFixed(
                                                                                2
                                                                            )}
                                                                        </Typography>
                                                                    </Stack>
                                                                    <Typography variant="caption">
                                                                        {formatCurrency(
                                                                            Math.trunc(
                                                                                (holding?.amountInvested ??
                                                                                    0) *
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
                                                        </Link>
                                                    ))}
                                                </div>
                                            ))}
                                        </Box>
                                    )}
                                    {selectedTab === 'systematic' && (
                                        <Box>
                                            {systematicPlans.map((plan) => (
                                                <Stack
                                                    key={plan.id}
                                                    bgcolor="background.paper"
                                                    borderRadius={4}
                                                    direction="column"
                                                    justifyContent="space-between"
                                                    gap={2}
                                                    p={2}
                                                    mb={2}
                                                >
                                                    <Stack
                                                        direction="row"
                                                        justifyContent="space-between"
                                                        gap={1}
                                                        mb={1}
                                                    >
                                                        <Typography
                                                            lineHeight={1.5}
                                                            textTransform="inherit"
                                                            variant="overline"
                                                        >
                                                            {plan.schemeName}
                                                        </Typography>
                                                        <Box>
                                                            <Chip
                                                                icon={getChipIcon(
                                                                    plan.type
                                                                )}
                                                                label={
                                                                    plan.type
                                                                }
                                                                sx={{
                                                                    backgroundColor:
                                                                        'primary.dark',
                                                                }}
                                                            />
                                                        </Box>
                                                    </Stack>
                                                    <Stack
                                                        direction="row"
                                                        alignItems="center"
                                                        spacing={1}
                                                    >
                                                        <Typography variant="body1">
                                                            03-Jan-24
                                                        </Typography>
                                                        <Box
                                                            sx={{
                                                                flexGrow: 1,
                                                                height: 2,
                                                                backgroundColor:
                                                                    'grey.500',
                                                            }}
                                                        />
                                                        <Typography variant="body1">
                                                            03-Jan-28
                                                        </Typography>
                                                    </Stack>
                                                    <Stack
                                                        direction="row"
                                                        justifyContent="space-between"
                                                    >
                                                        <Stack
                                                            sx={{
                                                                paddingLeft: 1.5,
                                                                borderLeft: `4px solid ${theme.palette.info.dark}`,
                                                            }}
                                                        >
                                                            <Typography variant="body1">
                                                                03-AUG
                                                            </Typography>
                                                            <Typography variant="body1">
                                                                Due in 12 days
                                                            </Typography>
                                                        </Stack>
                                                        <Stack>
                                                            <Typography variant="overline">
                                                                {formatCurrency(
                                                                    plan.investedAmount
                                                                )}
                                                            </Typography>
                                                            <Typography
                                                                variant="h2"
                                                                fontSize={11}
                                                            >
                                                                every month
                                                            </Typography>
                                                        </Stack>
                                                    </Stack>
                                                    <Stack
                                                        justifyContent="center"
                                                        alignItems="center"
                                                        onClick={() =>
                                                            setShowSysTerminatebtn(
                                                                (prev) => !prev
                                                            )
                                                        }
                                                    >
                                                        <IconButton
                                                            sx={{
                                                                alignItems:
                                                                    'center',
                                                                padding: 0,
                                                            }}
                                                            aria-label="arrowDownUp"
                                                        >
                                                            {!showSysTerminatebtn ? (
                                                                <KeyboardArrowDownOutlined color="primary" />
                                                            ) : (
                                                                <KeyboardArrowUpOutlined color="primary" />
                                                            )}
                                                        </IconButton>
                                                    </Stack>
                                                    <Collapse
                                                        in={showSysTerminatebtn}
                                                    >
                                                        <Stack
                                                            direction="row"
                                                            spacing={2}
                                                            justifyContent="space-between"
                                                        >
                                                            <Button
                                                                variant="outlined"
                                                                fullWidth
                                                                onClick={() =>
                                                                    setIsSIPTerminateDialogOpen(
                                                                        true
                                                                    )
                                                                }
                                                                sx={{
                                                                    color: 'common.white',
                                                                    borderColor:
                                                                        'common.white',
                                                                }}
                                                            >
                                                                Terminate
                                                            </Button>
                                                            <Button
                                                                variant="contained"
                                                                onClick={() =>
                                                                    setIsSIPPauseDialogOpen(
                                                                        true
                                                                    )
                                                                }
                                                                fullWidth
                                                                color="primary"
                                                            >
                                                                Pause
                                                            </Button>
                                                        </Stack>
                                                    </Collapse>
                                                </Stack>
                                            ))}
                                        </Box>
                                    )}
                                </Stack>
                            </Stack>
                        </Stack>
                        <ButtonContainer noBackground={isDesktop}>
                            <Button
                                variant="outlined"
                                href={`/mutual-funds/allTransactions/${customerId}/${holdingSummaryValues.bseId}`}
                                disabled={tabValue === '' || tabValue === 'all'}
                                fullWidth
                                sx={{
                                    color: 'common.white',
                                    borderColor: 'common.white',
                                }}
                            >
                                TRANSACTIONS
                            </Button>
                            <Button
                                variant="outlined"
                                onClick={() => setShowReportDialog(true)}
                                fullWidth
                                sx={{
                                    color: 'common.white',
                                    borderColor: 'common.white',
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
                    <Dialog
                        PaperProps={{
                            sx: {
                                borderRadius: 2,
                            },
                        }}
                        open={isSIPPauseDialogOpen}
                        onClose={() => setIsSIPPauseDialogOpen(false)}
                    >
                        <DialogTitle pb={0.5}>
                            <Stack
                                sx={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                }}
                            >
                                <Typography variant="h5">Pause SIP?</Typography>
                                <IconButton
                                    onClick={() =>
                                        setIsSIPPauseDialogOpen(false)
                                    }
                                    sx={{
                                        padding: 0,
                                        color: theme.palette.grey[500],
                                    }}
                                >
                                    <Close />
                                </IconButton>
                            </Stack>
                        </DialogTitle>
                        <DialogContent>
                            <Typography variant="body2" mb={2}>
                                No investments for scheduled time
                            </Typography>
                            <FormProvider {...Form}>
                                <DropDown
                                    name="installments"
                                    label="Number of Installments"
                                    variant="dark"
                                    options={[
                                        {
                                            label: '01',
                                            value: '01',
                                        },
                                        {
                                            label: '02',
                                            value: '02',
                                        },
                                        {
                                            label: '03',
                                            value: '03',
                                        },
                                    ]}
                                />
                            </FormProvider>

                            <Box mt={2}>
                                <Button
                                    fullWidth
                                    onClick={handlePauseSIPDialog}
                                    variant="contained"
                                    color="primary"
                                >
                                    SEND CONFIRMATION LINK
                                </Button>
                            </Box>
                        </DialogContent>
                    </Dialog>
                    <Dialog
                        PaperProps={{
                            sx: {
                                borderRadius: 2,
                            },
                        }}
                        open={isSIPTerminateDialogOpen}
                        onClose={() => setIsSIPTerminateDialogOpen(false)}
                    >
                        <DialogTitle>
                            <Stack
                                sx={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                }}
                            >
                                <Typography variant="h5">
                                    Terminate SIP?
                                </Typography>
                                <IconButton
                                    onClick={() =>
                                        setIsSIPTerminateDialogOpen(false)
                                    }
                                    sx={{
                                        padding: 0,
                                        color: theme.palette.grey[500],
                                    }}
                                >
                                    <Close />
                                </IconButton>
                            </Stack>
                        </DialogTitle>
                        <DialogContent>
                            <Typography variant="body2" mb={2}>
                                No further instalments will be invested
                            </Typography>
                            <Stack mt={2} spacing={2}>
                                <Button
                                    fullWidth
                                    // onClick={handleDialog}
                                    variant="contained"
                                    sx={{
                                        color: 'common.white',
                                        backgroundColor:
                                            theme.palette.error.main,
                                    }}
                                >
                                    SEND CONFIRMATION LINK
                                </Button>
                                <Button
                                    fullWidth
                                    // onClick={handleDialog}
                                    variant="contained"
                                    color="primary"
                                >
                                    No
                                </Button>
                            </Stack>
                        </DialogContent>
                    </Dialog>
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

const ReportsDialog = styled(Dialog)(() => ({}))
