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
    Dialog,
    IconButton,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import React from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { DarkPaper, Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCountryContext } from 'src/providers'
import { Goal } from 'src/utilities'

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
interface IGoalFulfillmentProps {
    showGoalFulfillmentOptions: boolean
    setShowGoalFulfillmentOptions: React.Dispatch<React.SetStateAction<boolean>>
    selectedGoal?: Goal
}
export function GoalFulfillment({
    showGoalFulfillmentOptions,
    setShowGoalFulfillmentOptions,
    selectedGoal,
}: IGoalFulfillmentProps) {
    const theme = useTheme()
    const { isDesktop } = useViewPort()
    const navigate = useNavigate()
    const { customerId } = useParams()
    const { symbol } = useCountryContext()
    return (
        <Dialog
            PaperComponent={DarkPaper}
            open={showGoalFulfillmentOptions}
            fullScreen
        >
            <Header
                options={{
                    icon: {
                        secondary: <InfoOutlined />,
                    },
                    iconAction: {
                        primary: () => setShowGoalFulfillmentOptions(false),
                    },
                    text: {
                        title: 'Goal Fulfillment Options',
                    },
                }}
            />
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
                                            ? theme.palette.common.lightGreen
                                            : theme.palette.common.spend
                                        : 'common.white',
                                }}
                                size={100}
                            />

                            <Typography
                                position="absolute"
                                zIndex={100}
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
                        <Stack direction="row" justifyContent="space-between">
                            <Typography variant="body2">Current Gap</Typography>
                            <Typography variant="h6">
                                {symbol} {selectedGoal?.pendingGap}
                            </Typography>
                        </Stack>
                        <Stack direction="row" justifyContent="space-between">
                            <Typography variant="body2">
                                Suggested Investment
                            </Typography>
                            <Typography variant="h6">
                                {symbol}{' '}
                                {(
                                    Number(
                                        selectedGoal?.newInvestmentValue ?? 0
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
                    <Stack
                        display="flex"
                        flexDirection={isDesktop ? 'row' : 'column'}
                        gap={2}
                    >
                        <Link
                            style={{ textDecoration: 'none' }}
                            to={`/${customerId}/mutual-funds/${selectedGoal?.goalId}?recommended=true`}
                        >
                            <Card className="goalInfo-card">
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                >
                                    <Typography variant="h4" fontWeight={800}>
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
                                        backgroundColor: 'common.incomeLeft',
                                    }}
                                />
                                <Stack direction="column" gap={0.6}>
                                    {mutualFundOptions.map((option) => (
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
                                    ))}
                                </Stack>
                            </Card>
                        </Link>
                        <Card
                            sx={{
                                p: 2,
                                display: 'grid',
                                gap: 2,
                                border: `1px solid ${theme.palette.info.main}`,
                                borderRadius: theme.spacing(3),
                            }}
                        >
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography variant="h4" fontWeight={800}>
                                    Unit Linked Plans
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
                                    backgroundColor: 'common.incomeLeft',
                                }}
                                // color='success'
                            />
                            <Stack direction="column" gap={0.6}>
                                {unitLinkPlanOptions.map((option) => (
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
                                ))}
                            </Stack>
                        </Card>
                    </Stack>
                </Stack>
            </DialogContentStyled>
        </Dialog>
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
        flex: 0.5,
        border: `1px solid ${theme.palette.info.main}`,
        '.goalInfo-header': {
            display: 'flex',
            flexDirection: 'row',
            gap: theme.spacing(2),
            // position: 'relative',
        },
    },
}))
