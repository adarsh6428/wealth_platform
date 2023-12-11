import { ArrowBack, Close } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Dialog,
    Divider,
    IconButton,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ButtonContainer } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCustomerHoldings } from './hooks/useCustomerHoldings'
import { MutualFundsHeader } from './mutualFundsHeader'

export function Holdings() {
    const { isDesktop } = useViewPort()
    const navigate = useNavigate()
    const [showReportDialog, setShowReportDialog] = useState(false)
    const [showShareDialog, setShowShareDialog] = useState(false)
    const theme = useTheme()
    const { holdings, CustomerHoldings } = useCustomerHoldings()
    const { customerId, BSEStarClientCode } = useParams()
    const closeDialog = () => {}
    return (
        <>
            <MutualFundsHeader />
            <HoldingsStyled>
                <Stack height="100%">
                    <Stack bgcolor={theme.palette.background.paper} p={2}>
                        <Stack direction="column">
                            <Typography
                                variant="body2"
                                lineHeight={theme.spacing(3)}
                            >
                                Total Vaue (as of 23 Jul, 23)
                            </Typography>
                            <Typography
                                variant="h5"
                                lineHeight={theme.spacing(4)}
                            >
                                ₹11,17,53,300
                            </Typography>
                            <Typography
                                variant="caption"
                                sx={{
                                    lineHeight: theme.spacing(3),
                                    color: theme.palette.common.lightGreen,
                                }}
                            >
                                +₹64,213.5 | 1D
                            </Typography>
                        </Stack>
                        <Stack direction="row">
                            <Stack direction="column" width="40%">
                                <Typography
                                    variant="body2"
                                    lineHeight={theme.spacing(3)}
                                >
                                    Invested
                                </Typography>
                                <Typography
                                    variant="overline"
                                    sx={{
                                        color: theme.palette.common.lightGreen,
                                        lineHeight: theme.spacing(3),
                                    }}
                                >
                                    ₹6,32,55,200
                                </Typography>
                            </Stack>
                            <Stack direction="column" width="40%">
                                <Typography
                                    variant="body2"
                                    lineHeight={theme.spacing(3)}
                                >
                                    Returns
                                </Typography>
                                <Typography
                                    variant="overline"
                                    sx={{
                                        color: theme.palette.common.lightGreen,
                                        lineHeight: theme.spacing(3),
                                    }}
                                >
                                    +₹4,93,24,100
                                </Typography>
                            </Stack>
                            <Stack direction="column" width="20%">
                                <Typography
                                    variant="body2"
                                    lineHeight={theme.spacing(3)}
                                >
                                    XIRR
                                </Typography>
                                <Typography
                                    variant="overline"
                                    sx={{
                                        color: theme.palette.common.lightGreen,
                                        lineHeight: theme.spacing(3),
                                    }}
                                >
                                    24.4%
                                </Typography>
                            </Stack>
                        </Stack>
                    </Stack>
                    <Stack sx={{ p: 2 }}>
                        <Typography variant="h4">
                            {`Holdings (${holdings.length})`}
                        </Typography>
                    </Stack>
                    <Stack>
                        {holdings.map((holding, index) => (
                            <Card
                                onClick={() => {
                                    // window.location.href = `/mutual-funds/${fund.value}/details`
                                }}
                                className="holding-cards"
                                key="holding-cards"
                                sx={{
                                    p: 2,
                                    mx: 2,
                                    mb: 1,
                                    borderRadius: theme.spacing(2),
                                }}
                            >
                                <Stack
                                    justifyContent="space-between"
                                    direction="row"
                                >
                                    <Typography
                                        component="h3"
                                        flex={1}
                                        variant="caption"
                                    >
                                        Independent Purchase
                                        {/* {holding.holdingName} */}
                                    </Typography>
                                    <Typography
                                        component="h3"
                                        flex={1}
                                        textAlign="right"
                                        variant="caption"
                                    >
                                        SIP
                                        {/* {holding.holdingType} */}
                                    </Typography>
                                </Stack>
                                <Stack
                                    justifyContent="space-between"
                                    direction="row"
                                >
                                    <Typography
                                        component="h3"
                                        flex={1}
                                        variant="overline"
                                        lineHeight={theme.spacing(3)}
                                    >
                                        {holding.fundName}
                                    </Typography>
                                    <Stack>
                                        <Typography
                                            component="h3"
                                            flex={1}
                                            textAlign="right"
                                            variant="overline"
                                        >
                                            {holding.currentValue}
                                        </Typography>
                                        <Typography
                                            component="h3"
                                            flex={1}
                                            textAlign="right"
                                            variant="caption"
                                        >
                                            {holding.totalAmount}
                                        </Typography>
                                    </Stack>
                                </Stack>

                                <Stack
                                    justifyContent="space-between"
                                    direction="row"
                                >
                                    <Typography
                                        component="h3"
                                        flex={1}
                                        variant="caption"
                                        sx={{
                                            color: theme.palette.common
                                                .lightGreen,
                                        }}
                                    >
                                        {`XIRR ${holding.xirr}`}
                                    </Typography>
                                    <Typography
                                        component="h3"
                                        flex={1}
                                        textAlign="right"
                                        variant="caption"
                                        sx={{
                                            color: theme.palette.common
                                                .lightGreen,
                                        }}
                                    >
                                        {holding.differenceInValue}
                                    </Typography>
                                </Stack>
                            </Card>
                        ))}
                    </Stack>
                    <Button
                        // onClick={() => setSearchParam('')}
                        variant="outlined"
                        color="secondary"
                        sx={{
                            m: theme.spacing(2),
                        }}
                        href={`/mutual-funds/allTransactions/${customerId}/${BSEStarClientCode}`}
                    >
                        VIEW ALL TRANSACTIONS
                    </Button>
                    <ButtonContainer
                        noBackground={isDesktop}
                        sx={{ position: 'fixed' }}
                    >
                        <Button
                            // onClick={() => setSearchParam('')}
                            fullWidth
                            variant="text"
                            color="secondary"
                            onClick={() => setShowReportDialog(true)}
                        >
                            <Box
                                component="img"
                                src="/assets/icons/reports.svg"
                                width="24px"
                                height="24px"
                            />
                            <Typography
                                variant="overline"
                                lineHeight={theme.spacing(3)}
                                sx={{ ml: theme.spacing(1) }}
                            >
                                REPORTS
                            </Typography>
                        </Button>
                    </ButtonContainer>
                </Stack>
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
                            <Typography variant="h4">Reports</Typography>
                            <IconButton
                                onClick={() => setShowReportDialog(false)}
                            >
                                <Close />
                            </IconButton>
                        </Stack>
                        <Stack direction="row" justifyContent="space-between">
                            <Stack direction="column">
                                <Typography variant="h6">
                                    Portfolio Snapshot
                                </Typography>
                                <Typography variant="body2">PDF</Typography>
                            </Stack>
                            <IconButton>
                                <Box
                                    component="img"
                                    src="/assets/icons/share.svg"
                                    width="24px"
                                    height="24px"
                                    onClick={() => {
                                        setShowShareDialog(true)
                                    }}
                                />
                            </IconButton>
                        </Stack>
                        <Divider />
                        <Stack direction="row" justifyContent="space-between">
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
                                    src="/assets/icons/share.svg"
                                    width="24px"
                                    height="24px"
                                    onClick={() => {
                                        setShowShareDialog(true)
                                    }}
                                />
                            </IconButton>
                        </Stack>
                        <Divider />
                        <Stack direction="row" justifyContent="space-between">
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
                                    src="/assets/icons/share.svg"
                                    width="24px"
                                    height="24px"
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
                                onClick={() => setShowShareDialog(false)}
                            >
                                <ArrowBack />
                            </IconButton>
                            <Typography variant="h4">Share Document</Typography>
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
        </>
    )
}

const HoldingsStyled = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(2),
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
