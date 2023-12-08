import { yupResolver } from '@hookform/resolvers/yup'
import { Close } from '@mui/icons-material'
import CardMembershipIcon from '@mui/icons-material/CardMembership'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'
import {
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
import { FormProvider, useForm } from 'react-hook-form'
import { DropDown, RadioButtons } from 'src/components'
import { yup } from 'src/utilities'
import { MutualFundsHeader } from './mutualFundsHeader'

export function MFDetails() {
    const theme = useTheme()
    const [showMoreOptionDialog, setShowMoreOptionDialog] = useState(false)
    const [showRedeemDialog, setShowRedeemDialog] = useState(false)
    const form = useForm({
        defaultValues: {
            goalFinancialSecurityLink: 0,
        },
        resolver: yupResolver(
            yup.object({
                goalFinancialSecurityLink: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(0, 'Required Field'),
            })
        ),
    })
    const redeemForm = useForm({
        defaultValues: {
            goalFinancialSecurityLink: 0,
        },
        resolver: yupResolver(
            yup.object({
                goalFinancialSecurityLink: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(0, 'Required Field'),
            })
        ),
    })
    return (
        <>
            <MutualFundsHeader pageName="mfDetails" />
            <MFDetailsStyled>
                <Stack height="100%" p={2}>
                    <Typography variant="h6" sx={{ mb: theme.spacing(2) }}>
                        Tata Digital India Fund Direct Growth
                    </Typography>
                    <Stack direction="row" justifyContent="space-between">
                        <Stack direction="column" alignItems="center">
                            <Button
                                variant="contained"
                                sx={{
                                    p: theme.spacing(3),
                                    height: '72px',
                                    width: '72px',
                                }}
                            >
                                <CardMembershipIcon sx={{ height: '20px' }} />
                            </Button>
                            <Typography
                                variant="overline"
                                sx={{ mb: theme.spacing(2) }}
                            >
                                INVEST
                            </Typography>
                        </Stack>
                        <Stack direction="column" alignItems="center">
                            <Button
                                variant="contained"
                                sx={{
                                    p: theme.spacing(3),
                                    height: '72px',
                                    width: '72px',
                                }}
                                onClick={() => {
                                    setShowRedeemDialog(true)
                                }}
                            >
                                <CardMembershipIcon sx={{ height: '20px' }} />
                            </Button>
                            <Typography
                                variant="overline"
                                sx={{ mb: theme.spacing(2) }}
                            >
                                REDEEM
                            </Typography>
                        </Stack>
                        <Stack direction="column" alignItems="center">
                            <Button
                                variant="contained"
                                sx={{
                                    p: theme.spacing(3),
                                    height: '72px',
                                    width: '72px',
                                }}
                            >
                                <CardMembershipIcon sx={{ height: '20px' }} />
                            </Button>
                            <Typography
                                variant="overline"
                                sx={{ mb: theme.spacing(2) }}
                            >
                                SWITCH
                            </Typography>
                        </Stack>
                        <Stack direction="column" alignItems="center">
                            <Button
                                variant="contained"
                                sx={{
                                    p: theme.spacing(3),
                                    height: '72px',
                                    width: '72px',
                                }}
                                onClick={() => {
                                    setShowMoreOptionDialog(true)
                                }}
                            >
                                <MoreHorizIcon sx={{ height: '20px' }} />
                            </Button>
                            <Typography
                                variant="overline"
                                sx={{ mb: theme.spacing(2) }}
                            >
                                MORE
                            </Typography>
                        </Stack>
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
                                <Typography component="h3" variant="caption">
                                    FOLIO 4289240240240
                                </Typography>
                                <Stack
                                    justifyContent="space-between"
                                    direction="row"
                                >
                                    <Typography variant="caption">
                                        Total Vaue (as of 23 Jul, 23)
                                    </Typography>
                                    <Typography variant="caption">
                                        ELSS 3Y
                                    </Typography>
                                </Stack>
                                <Stack
                                    justifyContent="space-between"
                                    direction="row"
                                >
                                    <Stack>
                                        <Typography variant="caption">
                                            ₹13,53,300
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            sx={{
                                                lineHeight: theme.spacing(3),
                                                color: theme.palette.common
                                                    .lightGreen,
                                            }}
                                        >
                                            +₹64,213.5 | 1D
                                        </Typography>
                                    </Stack>
                                    <Typography variant="caption">
                                        SIP
                                    </Typography>
                                </Stack>
                                <Divider sx={{ my: theme.spacing(1) }} />
                                <Stack
                                    justifyContent="space-between"
                                    direction="row"
                                >
                                    <Stack>
                                        <Typography variant="caption">
                                            Invested
                                        </Typography>
                                        <Typography variant="caption">
                                            ₹11,25,200
                                        </Typography>
                                    </Stack>
                                    <Stack>
                                        <Typography variant="caption">
                                            Returns
                                        </Typography>
                                        <Typography variant="caption">
                                            +₹2,24,100
                                        </Typography>
                                    </Stack>
                                    <Stack>
                                        <Typography variant="caption">
                                            XIRR
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            sx={{
                                                color: theme.palette.common
                                                    .lightGreen,
                                                lineHeight: theme.spacing(3),
                                            }}
                                        >
                                            14.4%
                                        </Typography>
                                    </Stack>
                                </Stack>
                                <Divider sx={{ my: theme.spacing(1) }} />
                                <Stack
                                    justifyContent="space-between"
                                    direction="row"
                                >
                                    <Typography variant="caption">
                                        NAV: 334.4
                                    </Typography>
                                    <Typography variant="caption">
                                        Units: 120.23
                                    </Typography>
                                </Stack>
                            </Stack>
                        </Card>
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
                                <Typography component="h3" variant="caption">
                                    FOLIO 4289240240240
                                </Typography>
                                <Stack
                                    justifyContent="space-between"
                                    direction="row"
                                >
                                    <Typography variant="caption">
                                        Total Vaue (as of 23 Jul, 23)
                                    </Typography>
                                    <Typography variant="caption">
                                        ELSS 3Y
                                    </Typography>
                                </Stack>
                                <Stack
                                    justifyContent="space-between"
                                    direction="row"
                                >
                                    <Stack>
                                        <Typography variant="caption">
                                            ₹13,53,300
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            sx={{
                                                lineHeight: theme.spacing(3),
                                                color: theme.palette.common
                                                    .lightGreen,
                                            }}
                                        >
                                            +₹64,213.5 | 1D
                                        </Typography>
                                    </Stack>
                                    <Typography variant="caption">
                                        SIP
                                    </Typography>
                                </Stack>
                                <Divider sx={{ my: theme.spacing(1) }} />
                                <Stack
                                    justifyContent="space-between"
                                    direction="row"
                                >
                                    <Stack>
                                        <Typography variant="caption">
                                            Invested
                                        </Typography>
                                        <Typography variant="caption">
                                            ₹1,94,200
                                        </Typography>
                                    </Stack>
                                    <Stack>
                                        <Typography variant="caption">
                                            Returns
                                        </Typography>
                                        <Typography variant="caption">
                                            +₹24,100
                                        </Typography>
                                    </Stack>
                                    <Stack>
                                        <Typography variant="caption">
                                            XIRR
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            sx={{
                                                color: theme.palette.common
                                                    .lightGreen,
                                                lineHeight: theme.spacing(3),
                                            }}
                                        >
                                            9.4%
                                        </Typography>
                                    </Stack>
                                </Stack>
                                <Divider sx={{ my: theme.spacing(1) }} />
                                <Stack
                                    justifyContent="space-between"
                                    direction="row"
                                >
                                    <Typography variant="caption">
                                        NAV: 334.4
                                    </Typography>
                                    <Typography variant="caption">
                                        Units: 120.23
                                    </Typography>
                                </Stack>
                            </Stack>
                        </Card>
                    </Stack>
                    <FormProvider {...form}>
                        <DropDown
                            label="Goal / Financial Security Link"
                            name="goalFinancialSecurityLink"
                            sx={{ backgroundColor: 'background.paper' }}
                            options={[
                                {
                                    label: 'None (Independent Purchase)',
                                    value: 'None',
                                },
                                {
                                    label: 'opt1',
                                    value: 'opt1',
                                },
                            ]}
                        />
                    </FormProvider>
                    <Typography variant="h6" sx={{ my: theme.spacing(2) }}>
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
                                    <Stack>
                                        <Typography variant="caption">
                                            SIP
                                        </Typography>
                                    </Stack>
                                    <Stack textAlign="right">
                                        <Typography variant="caption">
                                            23rd Jul, 23
                                        </Typography>
                                        <Typography variant="caption">
                                            + ₹49,000
                                        </Typography>
                                    </Stack>
                                </Stack>
                                <Divider sx={{ my: theme.spacing(1) }} />
                                <Stack
                                    justifyContent="space-between"
                                    direction="row"
                                >
                                    <Stack>
                                        <Typography variant="caption">
                                            Lumpsum (Switch)
                                        </Typography>
                                    </Stack>
                                    <Stack textAlign="right">
                                        <Typography variant="caption">
                                            23rd Jul, 23
                                        </Typography>
                                        <Typography variant="caption">
                                            + ₹54,000
                                        </Typography>
                                    </Stack>
                                </Stack>
                                <Divider sx={{ my: theme.spacing(1) }} />
                                <Stack
                                    justifyContent="space-between"
                                    direction="row"
                                >
                                    <Stack>
                                        <Typography variant="caption">
                                            Redemption
                                        </Typography>
                                    </Stack>
                                    <Stack textAlign="right">
                                        <Typography variant="caption">
                                            23rd Jul, 23
                                        </Typography>
                                        <Typography variant="caption">
                                            - ₹17,000
                                        </Typography>
                                    </Stack>
                                </Stack>
                                <Divider sx={{ my: theme.spacing(1) }} />
                                <Button variant="text" color="secondary">
                                    VIEW ALL TRANSACTIONS
                                </Button>
                            </Stack>
                        </Card>
                    </Stack>
                </Stack>
            </MFDetailsStyled>
            <MoreActionDialog
                open={showMoreOptionDialog}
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
                        <Typography variant="h4">More Options</Typography>
                        <IconButton
                            onClick={() => setShowMoreOptionDialog(false)}
                        >
                            <Close />
                        </IconButton>
                    </Stack>
                    <Button variant="outlined" color="secondary">
                        SYSTEMATIC TRANSFER PLAN
                    </Button>
                    <Button
                        variant="outlined"
                        color="secondary"
                        sx={{ mb: theme.spacing(2) }}
                    >
                        SYSTEMATIC WITHDRAWAL PLAN
                    </Button>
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
                        <IconButton onClick={() => setShowRedeemDialog(false)}>
                            <Close />
                        </IconButton>
                    </Stack>
                    <Stack direction="row">
                        <FormProvider {...form}>
                            <RadioButtons
                                sx={{
                                    p: 2,
                                    gap: 0.5,
                                }}
                                divider
                                variant="light"
                                label="Choose Folio"
                                name="folio"
                                // options={[
                                //     {
                                //         folioNumber: 'FOLIO 4289240240240',
                                //         folioAmount: '₹13,53,300',
                                //         folioType: 'SIP',
                                //     },
                                //     {
                                //         folioNumber: 'FOLIO 4289240240240',
                                //         folioAmount: '₹23,53,300',
                                //         folioType: 'SIP',
                                //     },
                                // ]}
                                customLabelForRedeem
                            />
                        </FormProvider>
                    </Stack>
                </Stack>
            </RedeemActionDialog>
        </>
    )
}

const MFDetailsStyled = styled(Stack)(({ theme }) => ({}))
const MoreActionDialog = styled(Dialog)(({ theme }) => ({}))
const RedeemActionDialog = styled(Dialog)(({ theme }) => ({}))
