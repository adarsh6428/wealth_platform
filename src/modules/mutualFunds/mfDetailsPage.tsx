import { Close, ContentCopyOutlined } from '@mui/icons-material'
import CardMembershipIcon from '@mui/icons-material/CardMembership'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'
import {
    Button,
    Card,
    Chip,
    Container,
    Dialog,
    Divider,
    IconButton,
    Radio,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { format } from 'date-fns'
import { ChangeEvent, Fragment, useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import { DropDown, Header, LoadingAnimation } from 'src/components'
import { useCountryContext, useHoldingsContext } from 'src/providers'
import { convertTimestamp } from 'src/utilities/helpers/dateStdToReqFormat'
import { goalItems } from '../goalsV2/goals.constants'
import { useCustomerHoldings } from './hooks'
import { useHoldingsDetails } from './hooks/useHoldingsDetails'
import { SystematicPlanCard } from './SystematicPlanCard'

interface ICircularMenuButtonProps {
    text: string
    icon: JSX.Element
    onClickAction: () => void
}
const CircularMenuButton = ({
    icon,
    onClickAction,
    text,
}: ICircularMenuButtonProps) => (
    <Stack direction="column" gap={0.5} alignItems="center">
        <Stack
            borderRadius="100%"
            justifyContent="center"
            alignItems="center"
            bgcolor="info.dark"
            onClick={onClickAction}
            height={72}
            width={72}
        >
            {icon}
        </Stack>
        <Typography variant="overline">{text}</Typography>
    </Stack>
)

export function MFDetails() {
    const theme = useTheme()
    const [showMoreOptionDialog, setShowMoreOptionDialog] = useState(false)
    const [showRedeemDialog, setShowRedeemDialog] = useState(false)
    const [selectedFolio, setSelectedFolio] = useState('')
    const { formatCurrency } = useCountryContext()
    const { customerId, BSEStarClientCode, folioNumber, schemeCode } =
        useParams()
    const { nav } = useHoldingsContext()
    const [visibleTransactions, setVisibleTransactions] = useState<number>(3)

    const handleLoadMore = () => {
        setVisibleTransactions(transactions?.length ?? 0)
    }
    const {
        registeredOnBse,
        holdingDetails,
        transactions,
        form,
        isAPIsLoading,
        bseClientDetails,
    } = useHoldingsDetails()

    const {
        handlePostToCart,
        showConfirminProgressDialog,
        setShowConfirminProgressDialog,
        holdings,
        jointHoldings,
        minorHoldings,
    } = useCustomerHoldings()

    const navigate = useNavigate()

    const radioHandler = (event: ChangeEvent<HTMLInputElement>) => {
        setSelectedFolio(event.target.value)
    }

    let accountHolder = ''

    if (bseClientDetails?.investingFor === 'SELF') {
        accountHolder = `Self ( ${holdings?.parentCustomerName.split(' ')[0]} )`
    }
    if (bseClientDetails?.investingFor === 'JOINT') {
        accountHolder = `Joint ( ${holdings?.parentCustomerName.split(' ')[0]}, ${jointHoldings?.jointLifeHolder1?.customerName?.split(' ')[0].toLocaleUpperCase() ?? ''}${
            jointHoldings?.jointLifeHolder2?.customerName
                ? `, ${jointHoldings?.jointLifeHolder2.customerName.split(' ')[0]}`
                : ''
        })`
    }
    if (bseClientDetails?.investingFor === 'MINOR') {
        accountHolder = `Minor ( ${holdings?.parentCustomerName.split(' ')[0]}, ${minorHoldings?.minor?.customerName.split(' ')[0]} )`
    }

    const circularMenuOptions = [
        {
            text: 'Invest',
            icon: <CardMembershipIcon />,
            onClickAction: () => {
                if (!holdingDetails) return
                navigate(
                    holdingDetails?.goal
                        ? `/${customerId}/mutual-funds/${holdingDetails.goal}/${holdingDetails.mstarId}/invest`
                        : `/${customerId}/mutual-funds/${holdingDetails.mstarId}/invest`
                )
            },
            isHidden: !registeredOnBse,
        },
        {
            text: 'Redeem',
            icon: <ContentCopyOutlined />,
            onClickAction: () =>
                navigate(
                    `/mutual-funds/redemption/${customerId}/${BSEStarClientCode}/${schemeCode}/${encodeURIComponent(folioNumber ?? '')}`
                ),
            // onClickAction: () => setShowRedeemDialog(true),
            isHidden:
                !registeredOnBse || holdingDetails?.redemptionAllowed !== 'Y',
        },
        {
            text: 'Switch',
            icon: <CardMembershipIcon />,
            onClickAction: () =>
                navigate(
                    `/mutual-funds/switch/${customerId}/${BSEStarClientCode}/${schemeCode}/${encodeURIComponent(folioNumber ?? '')}`
                ),
            isHidden:
                !registeredOnBse ||
                holdingDetails?.bseschememaster?.switchflag !== 'Y',
        },
        {
            text: 'More',
            icon: <MoreHorizIcon />,
            onClickAction: () => setShowMoreOptionDialog(true),
            isHidden:
                !registeredOnBse ||
                (holdingDetails?.bseschememaster?.stpflag !== 'Y' &&
                    holdingDetails?.bseschememaster?.swpflag !== 'Y'),
        },
    ]

    const goalOptions = [
        ...goalItems.map((item) => ({
            label: item.title,
            value: item.value,
        })),
        { label: 'None (Independent Purchase)', value: 'none' },
    ]

    return (
        <Container sx={{ px: 0 }}>
            <Header
                options={{
                    text: {
                        title: 'Mutual Fund Details',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            {isAPIsLoading ? (
                <LoadingAnimation />
            ) : (
                <>
                    <MFDetailsStyled>
                        <Typography
                            variant="body2"
                            p={2}
                            bgcolor="primary.dark"
                        >
                            Holder: {accountHolder}
                        </Typography>
                        <Stack height="100%" p={2} direction="column" gap={2}>
                            <Typography fontSize={18} fontWeight={800}>
                                {holdingDetails?.bseschememaster?.schemename}
                            </Typography>
                            <Stack
                                direction="row"
                                justifyContent={
                                    circularMenuOptions.filter(
                                        ({ isHidden }) => !isHidden
                                    )?.length > 2
                                        ? 'space-between'
                                        : 'flex-start'
                                }
                                gap={2}
                            >
                                {circularMenuOptions.map((item) => {
                                    if (item.isHidden) return null
                                    return (
                                        <CircularMenuButton
                                            text={item.text}
                                            icon={item.icon}
                                            onClickAction={item.onClickAction}
                                            key={item.text}
                                        />
                                    )
                                })}
                            </Stack>
                            <Stack>
                                <Typography variant="h5" mb={1}>
                                    Holding Details
                                </Typography>
                                <Card
                                    sx={{
                                        p: 2,
                                        borderRadius: theme.spacing(3),
                                        display: 'grid',
                                        gap: theme.spacing(1),
                                    }}
                                >
                                    <Typography variant="h5" fontSize={11}>
                                        FOLIO {holdingDetails?.folioNo}
                                    </Typography>
                                    <Stack
                                        justifyContent="space-between"
                                        direction="row"
                                    >
                                        <Typography variant="body2">
                                            Total Value(as of{' '}
                                            {convertTimestamp(
                                                new Date().toString()
                                            )}
                                            )
                                        </Typography>
                                        {/* <Stack
                                bgcolor="success.light"
                                borderRadius={2}
                                p={0.5}
                                px={1}
                            >
                                <Typography fontWeight={700} variant="caption">
                                    ELSS 3Y
                                </Typography>
                            </Stack> */}
                                    </Stack>
                                    <Stack
                                        justifyContent="space-between"
                                        direction="row"
                                        gap={2}
                                    >
                                        <Stack>
                                            <Typography variant="h5">
                                                {formatCurrency(
                                                    Math.trunc(
                                                        (holdingDetails?.currentValue ??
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
                                                    lineHeight:
                                                        theme.spacing(3),
                                                    color:
                                                        (holdingDetails?.oneDayAmountChange ??
                                                            0) >= 0
                                                            ? 'common.lightGreen'
                                                            : 'error.main',
                                                }}
                                            >
                                                {formatCurrency(
                                                    Math.trunc(
                                                        (holdingDetails?.oneDayAmountChange ??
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
                                        {/* <Stack
                                        bgcolor="success.light"
                                        borderRadius={2}
                                        p={0.5}
                                        px={1}
                                        height="fit-content"
                                        alignItems="center"
                                    >
                                        <Typography
                                            fontWeight={700}
                                            variant="caption"
                                        >
                                            {holdingDetails?.orderType?.join(
                                                ', '
                                            )}
                                        </Typography>
                                    </Stack> */}
                                    </Stack>
                                    <Divider sx={{ my: theme.spacing(1) }} />
                                    <Stack
                                        justifyContent="space-between"
                                        direction="row"
                                    >
                                        <Stack>
                                            <Typography variant="body2">
                                                Invested
                                            </Typography>
                                            <Typography variant="overline">
                                                {formatCurrency(
                                                    Math.trunc(
                                                        (holdingDetails?.amountInvested ??
                                                            0) * 100
                                                    ) / 100,
                                                    {
                                                        minimumFractionDigits: 2,
                                                        maximumFractionDigits: 2,
                                                    }
                                                )}
                                            </Typography>
                                        </Stack>
                                        <Stack>
                                            <Typography variant="body2">
                                                Returns
                                            </Typography>
                                            <Typography
                                                variant="overline"
                                                color={
                                                    (holdingDetails?.returns ??
                                                        0) >= 0
                                                        ? 'common.lightGreen'
                                                        : 'error.main'
                                                }
                                            >
                                                {formatCurrency(
                                                    Math.trunc(
                                                        (holdingDetails?.returns ??
                                                            0) * 100
                                                    ) / 100,
                                                    {
                                                        minimumFractionDigits: 2,
                                                        maximumFractionDigits: 2,
                                                    }
                                                )}
                                            </Typography>
                                        </Stack>
                                        <Stack>
                                            <Typography variant="body2">
                                                XIRR
                                            </Typography>
                                            <Typography
                                                variant="overline"
                                                sx={{
                                                    color:
                                                        (holdingDetails?.xirr ??
                                                            0) >= 0
                                                            ? 'common.lightGreen'
                                                            : 'error.main',
                                                }}
                                            >
                                                {holdingDetails?.xirr?.toFixed(
                                                    2
                                                )}
                                                %
                                            </Typography>
                                        </Stack>
                                    </Stack>
                                    <Divider sx={{ my: theme.spacing(1) }} />
                                    <Stack
                                        justifyContent="space-between"
                                        direction="row"
                                    >
                                        <Typography variant="caption">
                                            NAV: {nav}
                                        </Typography>
                                        <Typography variant="caption">
                                            Units:{' '}
                                            {Number(
                                                Math.trunc(
                                                    (holdingDetails?.units ??
                                                        0) * 100
                                                ) / 100
                                            ).toFixed(2)}
                                        </Typography>
                                    </Stack>
                                </Card>
                            </Stack>

                            {(
                                holdingDetails?.systematicInvestmentResponse ??
                                []
                            ).length > 0 && (
                                <Stack>
                                    <Typography variant="h5" mb={1}>
                                        Systematic Plans
                                    </Typography>
                                    {holdingDetails?.systematicInvestmentResponse.map(
                                        (plan) => (
                                            <SystematicPlanCard
                                                key={
                                                    (plan?.startdate ?? '') +
                                                    (plan?.enddate ?? '') +
                                                    plan.folioNumber +
                                                    plan.mstarid
                                                }
                                                plan={plan}
                                                handlePostToCart={
                                                    handlePostToCart
                                                }
                                                collapsible={false}
                                                showConfirminProgressDialog={
                                                    showConfirminProgressDialog
                                                }
                                                setShowConfirminProgressDialog={
                                                    setShowConfirminProgressDialog
                                                }
                                            />
                                        )
                                    )}
                                </Stack>
                            )}

                            <FormProvider {...form}>
                                <DropDown
                                    disabled
                                    placeholder="None (Independent Purchase)"
                                    label="Goal / Financial Security Link"
                                    name="goalFinancialSecurityLink"
                                    variant="light"
                                    value={
                                        !holdingDetails?.goal ||
                                        holdingDetails?.goal?.toLowerCase() ===
                                            'independent purchase'
                                            ? 'none'
                                            : holdingDetails?.goal
                                    }
                                    options={goalOptions}
                                />
                            </FormProvider>
                            <>
                                <Typography variant="h5">
                                    Transactions
                                </Typography>
                                <Stack direction="row">
                                    <Card
                                        className="mf-card"
                                        key="mf-detail"
                                        sx={{
                                            p: 2,
                                            // mx: 2,
                                            mb: 1,
                                            borderRadius: theme.spacing(3),
                                            color: theme.palette.secondary.main,
                                            width: '100%',
                                        }}
                                    >
                                        {transactions
                                            ?.slice(0, visibleTransactions)
                                            ?.sort(
                                                (a, b) =>
                                                    new Date(
                                                        b.orderDate
                                                    ).getTime() -
                                                    new Date(
                                                        a.orderDate
                                                    ).getTime()
                                            )
                                            ?.map(
                                                (
                                                    {
                                                        allottedunit,
                                                        allotmentAmount,
                                                        orderDate,
                                                        orderType,
                                                    },
                                                    index
                                                ) => (
                                                    <Fragment
                                                        key={
                                                            allotmentAmount +
                                                            orderDate +
                                                            orderType
                                                        }
                                                    >
                                                        <Stack
                                                            justifyContent="space-between"
                                                            direction="row"
                                                            key={
                                                                allotmentAmount +
                                                                orderDate +
                                                                orderType
                                                            }
                                                        >
                                                            <Stack>
                                                                <Typography variant="overline">
                                                                    {orderType}
                                                                </Typography>
                                                                {/* <Typography
                                                                    fontSize={
                                                                        11
                                                                    }
                                                                >
                                                                    FOLIO{' '}
                                                                    {
                                                                        folioNumber
                                                                    }
                                                                </Typography> */}
                                                                <Typography
                                                                    fontSize={
                                                                        11
                                                                    }
                                                                >
                                                                    {
                                                                        allottedunit
                                                                    }{' '}
                                                                    Units
                                                                </Typography>
                                                            </Stack>
                                                            <Stack textAlign="right">
                                                                <Typography variant="overline">
                                                                    {formatCurrency(
                                                                        Math.trunc(
                                                                            (allotmentAmount ??
                                                                                0) *
                                                                                100
                                                                        ) / 100,
                                                                        {
                                                                            minimumFractionDigits: 2,
                                                                            maximumFractionDigits: 2,
                                                                        }
                                                                    )}
                                                                </Typography>
                                                                <Typography variant="caption">
                                                                    {format(
                                                                        new Date(
                                                                            orderDate
                                                                        ),
                                                                        'dd MMM, yy'
                                                                    )}
                                                                </Typography>
                                                            </Stack>
                                                        </Stack>
                                                        {index !==
                                                            transactions.length && (
                                                            <Divider
                                                                sx={{
                                                                    my: theme.spacing(
                                                                        1
                                                                    ),
                                                                }}
                                                            />
                                                        )}
                                                    </Fragment>
                                                )
                                            )}
                                        {(transactions?.length ?? 0) >
                                            visibleTransactions && (
                                            <Button
                                                onClick={handleLoadMore}
                                                variant="text"
                                                sx={{
                                                    textDecoration: 'underline',
                                                    paddingLeft: 0,
                                                }}
                                            >
                                                Load More
                                            </Button>
                                        )}
                                        {/* <Link
                                            to={`/mutual-funds/allTransactions/${customerId}/${BSEStarClientCode}`}
                                        >
                                            <Button
                                                sx={{
                                                    textDecoration: 'underline',
                                                }}
                                                variant="text"
                                                color="secondary"
                                            >
                                                VIEW ALL TRANSACTIONS
                                            </Button>
                                        </Link> */}
                                    </Card>
                                </Stack>
                            </>
                        </Stack>
                    </MFDetailsStyled>
                    <MoreActionDialog
                        open={showMoreOptionDialog}
                        onClose={() => setShowMoreOptionDialog(false)}
                        PaperProps={{
                            sx: {
                                position: 'absolute',
                                bottom: 0,
                                borderRadius: 4,
                                width: '90%',
                                backgroundColor: theme.palette.background.paper,
                            },
                        }}
                    >
                        <Stack p={2} gap={2}>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                            >
                                <Typography variant="h4">
                                    More Options
                                </Typography>
                                <IconButton
                                    onClick={() =>
                                        setShowMoreOptionDialog(false)
                                    }
                                >
                                    <Close />
                                </IconButton>
                            </Stack>
                            {holdingDetails?.bseschememaster?.stpflag ===
                                'Y' && (
                                <Button
                                    href={`/mutual-funds/stp/${customerId}/${BSEStarClientCode}/${schemeCode}/${encodeURIComponent(folioNumber ?? '')}`}
                                    variant="outlined"
                                    color="secondary"
                                >
                                    SYSTEMATIC TRANSFER PLAN
                                </Button>
                            )}
                            {holdingDetails?.bseschememaster?.swpflag ===
                                'Y' && (
                                <Button
                                    href={`/mutual-funds/swp/${customerId}/${BSEStarClientCode}/${schemeCode}/${encodeURIComponent(folioNumber ?? '')}`}
                                    variant="outlined"
                                    color="secondary"
                                    sx={{ mb: theme.spacing(2) }}
                                >
                                    SYSTEMATIC WITHDRAWAL PLAN
                                </Button>
                            )}
                        </Stack>
                    </MoreActionDialog>
                    <RedeemActionDialog
                        open={showRedeemDialog}
                        PaperProps={{
                            sx: {
                                position: 'absolute',
                                bottom: 0,
                                borderRadius: 4,
                                width: '90%',
                                minHeight: '180px',
                                backgroundColor: theme.palette.background.paper,
                            },
                        }}
                    >
                        <Stack p={2} gap={2}>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                            >
                                <Typography variant="h4">Redeem</Typography>
                                <IconButton
                                    onClick={() => setShowRedeemDialog(false)}
                                >
                                    <Close />
                                </IconButton>
                            </Stack>
                            <Stack direction="column">
                                {transactions?.map((item) => (
                                    <Fragment
                                        key={
                                            item.allotmentAmount +
                                            item.orderDate +
                                            item.orderType
                                        }
                                    >
                                        <Stack
                                            component="label"
                                            direction="row"
                                            gap={1}
                                        >
                                            <Radio
                                                sx={{ p: 0 }}
                                                onChange={(e) =>
                                                    radioHandler(e)
                                                }
                                                value={
                                                    item.orderDate +
                                                    item.orderType +
                                                    item.allotmentAmount
                                                }
                                                checked={
                                                    selectedFolio ===
                                                    item.orderDate +
                                                        item.orderType +
                                                        item.allotmentAmount
                                                }
                                            />
                                            <Stack width="100%">
                                                <Typography
                                                    variant="caption"
                                                    fontWeight={700}
                                                >
                                                    FOLIO {folioNumber}
                                                </Typography>
                                                <Stack
                                                    direction="row"
                                                    justifyContent="space-between"
                                                >
                                                    <Typography variant="h6">
                                                        {formatCurrency(
                                                            item.allotmentAmount,
                                                            {
                                                                maximumFractionDigits: 2,
                                                            }
                                                        )}
                                                    </Typography>
                                                    <Chip
                                                        size="small"
                                                        sx={{
                                                            bgcolor:
                                                                'success.light',
                                                            fontWeight: 700,
                                                        }}
                                                        label={item.orderType}
                                                    />
                                                </Stack>
                                            </Stack>
                                        </Stack>
                                        <Divider
                                            sx={{ my: theme.spacing(1) }}
                                        />
                                    </Fragment>
                                ))}
                                <Stack sx={{ mt: theme.spacing(2) }}>
                                    <Button
                                        variant="contained"
                                        disabled={selectedFolio === ''}
                                        onClick={() => {
                                            navigate(
                                                `/mutual-funds/redemption/${customerId}/${BSEStarClientCode}/${schemeCode}/${encodeURIComponent(folioNumber ?? '')}`
                                            )
                                        }}
                                    >
                                        Confirm and Proceed
                                    </Button>
                                </Stack>
                            </Stack>
                        </Stack>
                    </RedeemActionDialog>
                </>
            )}
        </Container>
    )
}

const MFDetailsStyled = styled(Stack)(({ theme }) => ({}))
const MoreActionDialog = styled(Dialog)(({ theme }) => ({}))
const RedeemActionDialog = styled(Dialog)(({ theme }) => ({}))
