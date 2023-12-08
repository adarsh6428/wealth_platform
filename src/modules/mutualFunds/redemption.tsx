import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import {
    Card,
    Divider,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { MutualFundsHeader } from './mutualFundsHeader'

export function Redemption() {
    const theme = useTheme()
    return (
        <>
            <MutualFundsHeader />
            <RedemptionStyled>
                <Stack height="100%" p={2}>
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{ mb: 1 }}
                    >
                        <Typography variant="h4">Redemption</Typography>
                        <Typography variant="caption">Min. ₹5,000</Typography>
                    </Stack>
                    <Stack direction="row">
                        <Card
                            className="mf-card"
                            key="mf-detail"
                            sx={{
                                p: 2,
                                // mx: 2,
                                mb: 1,
                                borderRadius: theme.spacing(2),
                                background: theme.palette.primary.main,
                                color: theme.palette.secondary.main,
                                width: '100%',
                            }}
                        >
                            <Stack
                                justifyContent="space-between"
                                direction="column"
                            >
                                <Stack
                                    justifyContent="space-between"
                                    direction="row"
                                >
                                    <Typography variant="caption">
                                        Units
                                    </Typography>
                                    <Typography variant="caption">
                                        Enter Value
                                    </Typography>
                                </Stack>
                                <Typography variant="caption">
                                    Enter Value Enter Value
                                </Typography>
                                <Stack
                                    justifyContent="space-between"
                                    direction="row"
                                >
                                    <Typography variant="caption">
                                        Units
                                    </Typography>
                                    <Stack
                                        justifyContent="space-between"
                                        direction="row"
                                    >
                                        <Typography variant="caption">
                                            Units
                                        </Typography>
                                        <Typography variant="caption">
                                            Enter Value
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </Stack>
                        </Card>
                    </Stack>
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{ mb: 1 }}
                    >
                        <Typography variant="h4">Units Breakdown</Typography>
                        <Typography variant="caption">ELSS 3Y</Typography>
                    </Stack>
                    <Stack direction="row">
                        <Card
                            className="mf-card"
                            key="mf-detail"
                            sx={{
                                p: 2,
                                // mx: 2,
                                mb: 1,
                                borderRadius: theme.spacing(2),
                                background: theme.palette.primary.main,
                                color: theme.palette.secondary.main,
                                width: '100%',
                            }}
                        >
                            <Stack
                                justifyContent="space-between"
                                direction="column"
                            >
                                <Stack
                                    justifyContent="space-between"
                                    direction="row"
                                >
                                    <Typography variant="caption">
                                        Applicable NAV
                                    </Typography>
                                    <Typography variant="caption">
                                        ₹54.14 (23 Aug, 23)
                                    </Typography>
                                </Stack>
                                <Divider sx={{ my: theme.spacing(1) }} />
                                <Stack justifyContent="space-between">
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography
                                            variant="caption"
                                            width="40%"
                                        >
                                            Locked Units
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            width="20%"
                                            textAlign="center"
                                        >
                                            23.4
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            width="40%"
                                            textAlign="end"
                                        >
                                            ₹40,433
                                        </Typography>
                                    </Stack>
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography
                                            variant="caption"
                                            width="40%"
                                        >
                                            For Redemption
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            width="20%"
                                            textAlign="center"
                                        >
                                            13.6
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            width="40%"
                                            textAlign="end"
                                        >
                                            ₹23,200
                                        </Typography>
                                    </Stack>
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography
                                            variant="caption"
                                            width="40%"
                                        >
                                            Total Units
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            width="20%"
                                            textAlign="center"
                                        >
                                            37
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            width="40%"
                                            textAlign="end"
                                        >
                                            ₹63,633
                                        </Typography>
                                    </Stack>
                                </Stack>
                                <Divider sx={{ my: theme.spacing(1) }} />
                                <Stack justifyContent="space-between">
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography variant="caption">
                                            Locked Units
                                        </Typography>

                                        <Typography variant="caption">
                                            <KeyboardArrowDownIcon />
                                        </Typography>
                                    </Stack>
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography
                                            variant="caption"
                                            width="40%"
                                        >
                                            For Redemption
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            width="40%"
                                            textAlign="center"
                                        >
                                            13.6
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            width="40%"
                                            textAlign="end"
                                        >
                                            ₹23,200
                                        </Typography>
                                    </Stack>
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography
                                            variant="caption"
                                            width="40%"
                                        >
                                            Total Units
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            width="40%"
                                            textAlign="center"
                                        >
                                            37
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            width="40%"
                                            textAlign="end"
                                        >
                                            ₹63,633
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </Stack>
                        </Card>
                    </Stack>
                </Stack>
            </RedemptionStyled>
        </>
    )
}

const RedemptionStyled = styled(Stack)(({ theme }) => ({}))
