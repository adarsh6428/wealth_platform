import { yupResolver } from '@hookform/resolvers/yup'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import {
    Box,
    Button,
    Card,
    Divider,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useParams } from 'react-router-dom'
import { ButtonContainer, CurrencyInput } from 'src/components'
import { CheckboxInput } from 'src/components/inputs/checkboxInput'
import { useMutualFundsContext } from 'src/providers'
import { yup } from 'src/utilities'
import { MutualFundsHeader } from './mutualFundsHeader'

export function Redemption() {
    const theme = useTheme()
    const [redeemAllChecked, setRedeemAllChecked] = useState(false)
    const { customerId, BSEStarClientCode, fundId } = useParams()
    const { sendAuthLink, addToCart } = useMutualFundsContext()
    const form = useForm({
        defaultValues: {
            allRedeem: false,
            redemptionAmount: 0,
        },
        resolver: yupResolver(
            yup.object({
                redemptionAmount: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
                allRedeem: yup.boolean(),
            })
        ),
    })
    const handleRedemptionSubmit = form.handleSubmit((data) => {
        addToCart(
            {
                fundName: 'fund?.fundName',
                fundId,
                investmentType: 'SIP',
                formValues: {
                    amount: data.redemptionAmount ?? 0,
                    date: '',
                    frequency: '',
                    installments: 0,
                    folio: '4',
                    goal: 'DH',
                    orderType: 'Redemption',
                    // mandate: sipForm.watch('mandate'),
                    mandate: '1',
                    dividendreinestmentflag: 'dividendreinestmentflag',
                    allRedeem: data?.allRedeem,
                },
            },
            () => {}
        )
        sendAuthLink()
    })

    const checkboxChangeHandler = () => {
        if (!redeemAllChecked) {
            form.reset({ redemptionAmount: 0 })
        }
        setRedeemAllChecked((prev) => !prev)
    }
    return (
        <>
            <MutualFundsHeader />
            <FormProvider {...form}>
                <StyledForm
                    component="form"
                    className="hide-scrollbars"
                    onSubmit={handleRedemptionSubmit}
                >
                    <Stack height="100%" p={2}>
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            sx={{ mb: 1 }}
                        >
                            <Typography variant="h4">Redemption</Typography>
                            <Typography variant="caption">
                                Min. ₹5,000
                            </Typography>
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
                                        <CurrencyInput
                                            formControlProps={{
                                                sx: {
                                                    flexDirection: 'row',
                                                    gap: 1,
                                                },
                                            }}
                                            disabled={redeemAllChecked}
                                            variant="light"
                                            color="info"
                                            label="Amount"
                                            name="redemptionAmount"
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
                                            onChange={checkboxChangeHandler}
                                            checked={redeemAllChecked}
                                            label="Redeem All"
                                            name="allRedeem"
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
                                </Stack>
                            </Card>
                        </Stack>
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            sx={{ mb: 1 }}
                        >
                            <Typography variant="h4">
                                Units Breakdown
                            </Typography>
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
                                            <Typography
                                                variant="body2"
                                                width="40%"
                                            >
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
                                            <Typography
                                                variant="body2"
                                                width="40%"
                                            >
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
                                            <Typography
                                                variant="body2"
                                                width="40%"
                                            >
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
                                                UNITS BY DURATION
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
                    <ButtonContainer sx={{ position: 'fixed !important' }}>
                        <Button
                            key="sendAuthLink"
                            type="submit"
                            fullWidth
                            variant="contained"
                        >
                            SEND AUTHORIZATION LINK
                        </Button>
                    </ButtonContainer>
                </StyledForm>
            </FormProvider>
        </>
    )
}

const StyledForm = styled(Box)(({ theme }) => ({}))
