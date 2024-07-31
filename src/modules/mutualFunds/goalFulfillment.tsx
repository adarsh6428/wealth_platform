import {
    ArrowCircleRight,
    Check,
    Close,
    InfoOutlined,
} from '@mui/icons-material'
import {
    Box,
    Card,
    Chip,
    CircularProgress,
    Container,
    Grid,
    IconButton,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Header, LoadingAnimation } from 'src/components'
import { useKYCStatus, useViewPort } from 'src/hooks'
import { useCountryContext } from 'src/providers'
import { Goal, Nullable } from 'src/utilities'
import { useDirectSale } from '../clientProfile'

const mutualFundOptions = [
    { label: 'More Flexible', value: true },
    { label: 'Lower Charges', value: true },
    { label: 'No Life Insurance Component', value: false },
    { label: 'No Tax Benefits', value: false },
]
const unitLinkPlanOptions = [
    { label: 'Life Insurance Component', value: true },
    { label: 'Tax Benefits', value: false },
    { label: 'Less Flexible', value: false },
    { label: 'Higher Charges', value: false },
]
const lifeInsurancePlanOptions = [
    { label: 'Life Insurance', value: true },
    { label: 'Tax Benefits', value: false },
    { label: 'Less Flexible', value: false },
    { label: 'Higher Charges', value: false },
]
const healthInsurancePlanOptions = [
    { label: 'Health Insurance', value: true },
    { label: 'Tax Benefits', value: false },
    { label: 'Less Flexible', value: false },
    { label: 'Higher Charges', value: false },
]
const motorInsurancePlanOptions = [
    { label: 'Motor Insurance', value: true },
    { label: 'Tax Benefits', value: false },
    { label: 'Less Flexible', value: false },
    { label: 'Higher Charges', value: false },
]
interface IGoalFulfillmentProps {
    onClose: () => void
    selectedGoal: Nullable<Goal>
}
export function GoalFulfillment({
    onClose,
    selectedGoal,
}: IGoalFulfillmentProps) {
    const theme = useTheme()
    const navigate = useNavigate()
    const { isDesktop } = useViewPort()
    const { customerId } = useParams()
    const { symbol } = useCountryContext()
    const { handleVerifyKYCStatus, isApiFetching } = useKYCStatus()
    const [showLoader, setShowLoader] = useState<boolean>(false)
    const { getLifeRedirectUrl } = useDirectSale(setShowLoader)
    return (
        // <Dialog PaperComponent={DarkPaper} open={!!selectedGoal} fullScreen>
        <Container sx={{ px: 0 }}>
            <Header
                options={{
                    icon: {
                        secondary: <InfoOutlined />,
                    },
                    iconAction: {
                        primary: () => {
                            navigate(-1)
                            onClose()
                        },
                    },
                    text: {
                        title: 'Goal Fulfillment Options',
                    },
                }}
            />
            {isApiFetching || showLoader ? (
                <LoadingAnimation sx={{ zIndex: 999999 }} />
            ) : (
                <DialogContentStyled>
                    <Card className="goalInfo-card">
                        <Stack className="goalInfo-header">
                            <Box position="relative" display="inline-flex">
                                <CircularProgress
                                    thickness={4}
                                    variant="determinate"
                                    value={100}
                                    sx={{
                                        color: 'primary',
                                        position: 'absolute',
                                        left: 0,
                                    }}
                                    size={100}
                                />
                                <CircularProgress
                                    thickness={4}
                                    variant="determinate"
                                    value={selectedGoal?.percentCompletion}
                                    sx={{
                                        color: selectedGoal
                                            ? selectedGoal?.pendingGap > 50
                                                ? theme.palette.common
                                                      .lightGreen
                                                : theme.palette.common.spend
                                            : 'common.white',
                                    }}
                                    size={100}
                                />

                                <Typography
                                    position="absolute"
                                    top="35%"
                                    left="35%"
                                    variant="h6"
                                >
                                    {selectedGoal?.percentCompletion}%
                                </Typography>
                            </Box>
                            <Stack alignSelf="center">
                                <Typography variant="h6" fontSize={11}>
                                    GOAL
                                </Typography>
                                <Typography fontSize={18} fontWeight={800}>
                                    {selectedGoal?.goalName}
                                </Typography>
                            </Stack>
                        </Stack>

                        <Stack direction="column" gap={0.5}>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography variant="body2">
                                    Current Gap
                                </Typography>
                                <Typography variant="h6">
                                    {symbol} {selectedGoal?.pendingGap}
                                </Typography>
                            </Stack>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography variant="body2">
                                    Suggested Investment
                                </Typography>
                                <Typography variant="h6">
                                    {symbol}{' '}
                                    {(
                                        Number(
                                            selectedGoal?.newInvestmentValue ??
                                                0
                                        ) / 12
                                    ).toFixed(2)}{' '}
                                    /M
                                </Typography>
                            </Stack>
                        </Stack>
                    </Card>
                    <Stack flex={1} gap={2}>
                        <Typography fontSize={18} fontWeight={800}>
                            Choose An Instrument
                        </Typography>
                        <Grid container spacing={2}>
                            <Grid item md={6} sm={12} width="100%">
                                <Card
                                    className="goalInfo-card"
                                    onClick={(e) =>
                                        handleVerifyKYCStatus(
                                            `/${customerId}/mutual-funds/${selectedGoal?.goalId}?recommended=true`
                                        )
                                    }
                                >
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography
                                            variant="h4"
                                            fontWeight={800}
                                        >
                                            Mutual Funds
                                        </Typography>
                                        <IconButton sx={{ padding: 0 }}>
                                            <ArrowCircleRight fontSize="medium" />
                                        </IconButton>
                                    </Stack>
                                    <Chip
                                        label={
                                            <Typography
                                                variant="overline"
                                                fontSize={11}
                                            >
                                                Recommended (LONG HORIZON)
                                            </Typography>
                                        }
                                        sx={{
                                            width: 220,
                                            backgroundColor:
                                                'common.incomeLeft',
                                        }}
                                    />
                                    <Stack direction="column" gap={0.6}>
                                        {mutualFundOptions.map((option) => (
                                            <Stack
                                                key={option.label}
                                                direction="row"
                                                gap={2}
                                            >
                                                {option.value ? (
                                                    <Check
                                                        sx={{
                                                            color: 'common.incomeLeft',
                                                        }}
                                                    />
                                                ) : (
                                                    <Close color="error" />
                                                )}
                                                <Typography variant="body2">
                                                    {option.label}
                                                </Typography>
                                            </Stack>
                                        ))}
                                    </Stack>
                                </Card>
                            </Grid>
                            <Grid item md={6} sm={12} width="100%">
                                <Card
                                    sx={{
                                        p: 2,
                                        display: 'grid',
                                        gap: 2,
                                        border: `1px solid ${theme.palette.info.main}`,
                                        borderRadius: theme.spacing(3),
                                    }}
                                    onClick={() => {
                                        navigate(
                                            `/${customerId}/health-insurance/INDM`
                                        )
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography
                                            variant="h4"
                                            fontWeight={800}
                                        >
                                            Health Insurance
                                        </Typography>
                                        <IconButton sx={{ padding: 0 }}>
                                            <ArrowCircleRight fontSize="medium" />
                                        </IconButton>
                                    </Stack>
                                    <Chip
                                        label={
                                            <Typography
                                                variant="overline"
                                                fontSize={11}
                                            >
                                                Recommended (LONG HORIZON)
                                            </Typography>
                                        }
                                        sx={{
                                            width: 220,
                                            backgroundColor:
                                                'common.incomeLeft',
                                        }}
                                        // color='success'
                                    />
                                    <Stack direction="column" gap={0.6}>
                                        {healthInsurancePlanOptions.map(
                                            (option) => (
                                                <Stack
                                                    key={option.label}
                                                    direction="row"
                                                    gap={2}
                                                >
                                                    {option.value === true ? (
                                                        <Check
                                                            sx={{
                                                                color: 'common.incomeLeft',
                                                            }}
                                                        />
                                                    ) : (
                                                        <Close color="error" />
                                                    )}
                                                    <Typography variant="body2">
                                                        {option.label}
                                                    </Typography>
                                                </Stack>
                                            )
                                        )}
                                    </Stack>
                                </Card>
                            </Grid>
                            <Grid item md={6} sm={12} width="100%">
                                <Card
                                    sx={{
                                        p: 2,
                                        display: 'grid',
                                        gap: 2,
                                        border: `1px solid ${theme.palette.info.main}`,
                                        borderRadius: theme.spacing(3),
                                    }}
                                    onClick={() => {
                                        navigate(
                                            `/${customerId}/life-insurance`
                                        )
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography
                                            variant="h4"
                                            fontWeight={800}
                                        >
                                            Life Insurance Plans
                                        </Typography>
                                        <IconButton sx={{ padding: 0 }}>
                                            <ArrowCircleRight fontSize="medium" />
                                        </IconButton>
                                    </Stack>
                                    <Chip
                                        label={
                                            <Typography
                                                variant="overline"
                                                fontSize={11}
                                            >
                                                Recommended (LONG HORIZON)
                                            </Typography>
                                        }
                                        sx={{
                                            width: 220,
                                            backgroundColor:
                                                'common.incomeLeft',
                                        }}
                                        // color='success'
                                    />
                                    <Stack direction="column" gap={0.6}>
                                        {lifeInsurancePlanOptions.map(
                                            (option) => (
                                                <Stack
                                                    key={option.label}
                                                    direction="row"
                                                    gap={2}
                                                >
                                                    {option.value === true ? (
                                                        <Check
                                                            sx={{
                                                                color: 'common.incomeLeft',
                                                            }}
                                                        />
                                                    ) : (
                                                        <Close color="error" />
                                                    )}
                                                    <Typography variant="body2">
                                                        {option.label}
                                                    </Typography>
                                                </Stack>
                                            )
                                        )}
                                    </Stack>
                                </Card>
                            </Grid>
                            <Grid item md={6} sm={12} width="100%">
                                <Card
                                    sx={{
                                        p: 2,
                                        display: 'grid',
                                        gap: 2,
                                        border: `1px solid ${theme.palette.info.main}`,
                                        borderRadius: theme.spacing(3),
                                    }}
                                    onClick={() => {
                                        navigate(
                                            `/${customerId}/Car/motor-insurance`
                                        )
                                        // getLifeRedirectUrl.mutate('MOTOR')
                                        // setShowLoader(true)
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography
                                            variant="h4"
                                            fontWeight={800}
                                        >
                                            Motor Insurance Plans
                                        </Typography>
                                        <IconButton sx={{ padding: 0 }}>
                                            <ArrowCircleRight fontSize="medium" />
                                        </IconButton>
                                    </Stack>
                                    <Chip
                                        label={
                                            <Typography
                                                variant="overline"
                                                fontSize={11}
                                            >
                                                Recommended (LONG HORIZON)
                                            </Typography>
                                        }
                                        sx={{
                                            width: 220,
                                            backgroundColor:
                                                'common.incomeLeft',
                                        }}
                                        // color='success'
                                    />
                                    <Stack direction="column" gap={0.6}>
                                        {motorInsurancePlanOptions.map(
                                            (option) => (
                                                <Stack
                                                    key={option.label}
                                                    direction="row"
                                                    gap={2}
                                                >
                                                    {option.value === true ? (
                                                        <Check
                                                            sx={{
                                                                color: 'common.incomeLeft',
                                                            }}
                                                        />
                                                    ) : (
                                                        <Close color="error" />
                                                    )}
                                                    <Typography variant="body2">
                                                        {option.label}
                                                    </Typography>
                                                </Stack>
                                            )
                                        )}
                                    </Stack>
                                </Card>
                            </Grid>
                        </Grid>
                    </Stack>
                </DialogContentStyled>
            )}
        </Container>
        // </Dialog>
    )
}

const DialogContentStyled = styled(Stack)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(5),
    padding: theme.spacing(2),
    [theme.breakpoints.up('sm')]: {
        flexDirection: 'row',
    },
    '.goalInfo-card': {
        borderRadius: theme.spacing(3),
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(2),
        padding: theme.spacing(2),
        // flex: 0.5,
        border: `1px solid ${theme.palette.info.main}`,
        '.goalInfo-header': {
            display: 'flex',
            flexDirection: 'row',
            gap: theme.spacing(2),
            // position: 'relative',
        },
    },
}))
