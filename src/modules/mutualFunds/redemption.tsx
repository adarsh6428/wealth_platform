import { yupResolver } from '@hookform/resolvers/yup'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import {
    Card,
    Divider,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { FormProvider, useForm } from 'react-hook-form'
import { CurrencyInput } from 'src/components'
import { CheckboxInput } from 'src/components/inputs/checkboxInput'
import { yup } from 'src/utilities'
import { MutualFundsHeader } from './mutualFundsHeader'

export function Redemption() {
    const theme = useTheme()
    const form = useForm({
        defaultValues: {
            financialDependents: 0,
            incomeStability: 0,
        },
        resolver: yupResolver(
            yup.object({
                financialDependents: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
                incomeStability: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
            })
        ),
    })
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
                                <FormProvider {...form}>
                                    <Stack
                                        justifyContent="space-between"
                                        direction="row"
                                    >
                                        <CurrencyInput
                                            // sx={{ display: 'f }}
                                            variant="light"
                                            color="info"
                                            label="Amount"
                                            name="redemptionAmout"
                                        />
                                    </Stack>
                                    <Stack
                                        direction="row"
                                        gap={1}
                                        alignItems="center"
                                        sx={{
                                            backgroundColor:
                                                theme.palette.background.paper,
                                            borderRadius: theme.spacing(1),
                                            px: '8px',
                                        }}
                                    >
                                        <CheckboxInput
                                            // disabled={disabled}
                                            label="Redeem All"
                                            name="RedeemAll"
                                        />
                                    </Stack>
                                    <Stack
                                        justifyContent="space-between"
                                        direction="row"
                                        sx={{ mt: 1 }}
                                    >
                                        <Typography variant="body1">
                                            To be Redeemed
                                        </Typography>
                                        <Stack justifyContent="space-between">
                                            <Typography
                                                variant="caption"
                                                textAlign="end"
                                            >
                                                amount
                                            </Typography>
                                            <Typography
                                                variant="caption"
                                                textAlign="end"
                                            >
                                                Exit Load: ₹234
                                            </Typography>
                                        </Stack>
                                    </Stack>
                                </FormProvider>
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
                                    <Typography variant="body2">
                                        Applicable NAV
                                    </Typography>
                                    <Typography variant="body2">
                                        ₹54.14 (23 Aug, 23)
                                    </Typography>
                                </Stack>
                                <Divider sx={{ my: theme.spacing(1) }} />
                                <Stack justifyContent="space-between">
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography variant="body2" width="40%">
                                            Locked Units
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            width="20%"
                                            textAlign="center"
                                        >
                                            23.4
                                        </Typography>
                                        <Typography
                                            variant="body2"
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
                                        <Typography variant="body2" width="40%">
                                            For Redemption
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            width="20%"
                                            textAlign="center"
                                        >
                                            13.6
                                        </Typography>
                                        <Typography
                                            variant="body2"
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
                                        <Typography variant="body2" width="40%">
                                            Total Units
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            width="20%"
                                            textAlign="center"
                                        >
                                            37
                                        </Typography>
                                        <Typography
                                            variant="body2"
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
                                            UNITS BY DURATIOn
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
                                            Short Term
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            width="40%"
                                            textAlign="center"
                                        >
                                            12.2
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            width="40%"
                                            textAlign="end"
                                        >
                                            ₹20,200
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
                                            Long Term
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            width="40%"
                                            textAlign="center"
                                        >
                                            22.5
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            width="40%"
                                            textAlign="end"
                                        >
                                            ₹34,633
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
