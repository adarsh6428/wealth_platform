import { InfoOutlined, OpenInNew } from '@mui/icons-material'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import { LoadingButton } from '@mui/lab'
import {
    Box,
    Button,
    Card,
    Chip,
    Collapse,
    Divider,
    IconButton,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { format } from 'date-fns'
import { useMemo, useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import {
    ButtonContainer,
    CurrencyInput,
    DropDown,
    Header,
    TextInput,
} from 'src/components'
import { CheckboxInput } from 'src/components/inputs/checkboxInput'
import { useCountryContext } from 'src/providers'
import { useRedemption } from '.'

export interface IExitLoadDetail {
    schemeCode: string
    folioNo: string
    orderdate: string
    ordertype: string
    transactionType: string
    units: number
    exitPercentage: number
    redeemedUnits: number
    remainingUnits: number
    lockedUnits: number
    avaialableUnits: number
}
const unitsByDurationData: {
    label: string
    unitVal: string
    amount: number
}[] = []

export function Redemption() {
    const navigate = useNavigate()
    const theme = useTheme()
    const { formatCurrency } = useCountryContext()

    const [isDurationExpanded, setIsDurationExpanded] = useState(false)
    const {
        form,
        handleRedemptionSubmit,
        bankAccountOptions,
        exitLoadData,
        holdingDetails,
        exitLoadDetails,
        isUnitSelected,
        setIsUnitSelected,
        postToCart,
        units,
    } = useRedemption()

    const checkboxChangeHandler = () => {
        const allRedeem = form.watch('allRedeem')
        if (!allRedeem) {
            form.setValue('allRedeem', true)
            form.setValue('units', exitLoadData?.totalAvailableUnits ?? 0)
            form.setValue(
                'amount',
                Math.trunc(
                    (exitLoadData?.totalAvailableUnits ?? 0) *
                        (holdingDetails?.nav ?? 0)
                )
            )
            form.clearErrors()
            return
        }
        form.setValue('allRedeem', false)
        form.setValue('units', 0)
        form.setValue('amount', 0)
    }

    const unitsBreakdownData = useMemo(
        () => [
            {
                id: 'locked',
                label: 'Locked Units',
                unitVal: exitLoadData?.totalLockedUnits ?? 0,
                amount:
                    (exitLoadData?.totalLockedUnits ?? 0) *
                    (holdingDetails?.nav ?? 0),
            },
            {
                id: 'redemption',
                label: 'For Redemption',
                unitVal: exitLoadData?.totalAvailableUnits ?? 0,
                amount:
                    (exitLoadData?.totalAvailableUnits ?? 0) *
                    (holdingDetails?.nav ?? 0),
            },
            {
                id: 'total',
                label: 'Total Units',
                unitVal: exitLoadData?.totalRemainingUnits ?? 0,
                amount:
                    (exitLoadData?.totalRemainingUnits ?? 0) *
                    (holdingDetails?.nav ?? 0),
            },
        ],
        [
            exitLoadData?.totalAvailableUnits,
            exitLoadData?.totalLockedUnits,
            exitLoadData?.totalRemainingUnits,
            holdingDetails?.nav,
        ]
    )

    const exitLoad = useMemo(() => {
        const friendlyUnits = units ?? 0
        let localUnits = 0
        let exitLoad = 0
        exitLoadDetails?.forEach(({ remainingUnits, exitPercentage }) => {
            if (localUnits >= friendlyUnits) return
            if (localUnits < friendlyUnits) {
                if (localUnits + remainingUnits > friendlyUnits) {
                    exitLoad +=
                        ((friendlyUnits - localUnits) * exitPercentage) / 100
                    localUnits += friendlyUnits - localUnits
                } else {
                    exitLoad += (remainingUnits * exitPercentage) / 100
                    localUnits += remainingUnits
                }
            }
        })
        return exitLoad * (holdingDetails?.nav ?? 1)
    }, [exitLoadDetails, holdingDetails?.nav, units])

    return (
        <>
            <Header
                options={{
                    text: {
                        title: 'Redeem From Fund',
                        subtitle: 'Holding name',
                    },
                    icon: {
                        secondary: <InfoOutlined />,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            <FormProvider {...form}>
                <StyledForm
                    component="form"
                    className="hide-scrollbars"
                    onSubmit={handleRedemptionSubmit}
                >
                    <Stack height="100%" gap={2} p={2}>
                        <Stack>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                sx={{ mb: 1 }}
                            >
                                <Typography variant="h4">Redemption</Typography>
                                <Typography variant="caption">
                                    Min.{' '}
                                    {isUnitSelected
                                        ? holdingDetails?.minimumredemptionquantity
                                        : formatCurrency(
                                              holdingDetails?.redemptionamountminimum ??
                                                  0
                                          )}
                                </Typography>
                            </Stack>
                            <Stack direction="row">
                                <Card
                                    key="mf-detail"
                                    sx={{
                                        p: 2,
                                        // mx: 2,
                                        mb: 1,
                                        borderRadius: theme.spacing(2),

                                        color: theme.palette.secondary.main,
                                        width: '100%',
                                    }}
                                >
                                    <Stack
                                        justifyContent="space-between"
                                        direction="column"
                                        gap={1}
                                    >
                                        <Stack
                                            justifyContent="space-between"
                                            direction="row"
                                            alignItems="center"
                                        >
                                            <Button
                                                fullWidth
                                                onClick={() =>
                                                    setIsUnitSelected((p) => !p)
                                                }
                                                variant="text"
                                                sx={{
                                                    color: 'common.white',
                                                    flex: 1,
                                                    justifyContent:
                                                        'flex-start',
                                                    alignSelf: 'flex-start',
                                                }}
                                                endIcon={
                                                    <Box
                                                        component="img"
                                                        src="/assets/icons/switch_left.svg"
                                                        sx={{
                                                            transform:
                                                                isUnitSelected
                                                                    ? 'scale(1,-1)'
                                                                    : '',
                                                        }}
                                                    />
                                                }
                                            >
                                                {isUnitSelected
                                                    ? 'Unit'
                                                    : 'Amount'}
                                            </Button>
                                            {isUnitSelected ? (
                                                <TextInput
                                                    formControlProps={{
                                                        sx: {
                                                            flex: 1,
                                                        },
                                                    }}
                                                    name="units"
                                                    disabled={form.watch(
                                                        'allRedeem'
                                                    )}
                                                    sx={{
                                                        heigh: 'unset',
                                                    }}
                                                    size="small"
                                                    label=""
                                                    onChangeAction={(value) => {
                                                        form.setValue(
                                                            'amount',
                                                            Math.trunc(
                                                                Number(value) *
                                                                    (holdingDetails?.nav ??
                                                                        0)
                                                            )
                                                        )
                                                    }}
                                                />
                                            ) : (
                                                <CurrencyInput
                                                    formControlProps={{
                                                        sx: {
                                                            flex: 1,
                                                        },
                                                    }}
                                                    size="small"
                                                    disabled={form.watch(
                                                        'allRedeem'
                                                    )}
                                                    label=""
                                                    name="amount"
                                                    onChangeAction={(value) => {
                                                        form.setValue(
                                                            'units',
                                                            Math.round(
                                                                (Number(value) /
                                                                    (holdingDetails?.nav ??
                                                                        0)) *
                                                                    100
                                                            ) / 100
                                                        )
                                                    }}
                                                />
                                            )}
                                        </Stack>
                                        <Stack
                                            direction="row"
                                            gap={1}
                                            alignItems="center"
                                            sx={{
                                                backgroundColor:
                                                    theme.palette.background
                                                        .default,
                                                borderRadius: theme.spacing(1),
                                                px: '8px',
                                            }}
                                        >
                                            <CheckboxInput
                                                color="info"
                                                onChange={checkboxChangeHandler}
                                                label="Redeem All"
                                                name="allRedeem"
                                            />
                                        </Stack>
                                        <Stack
                                            justifyContent="space-between"
                                            direction="row"
                                            sx={{ mt: 1 }}
                                        >
                                            <Typography
                                                variant="body1"
                                                letterSpacing={0}
                                            >
                                                To be redeemed
                                            </Typography>
                                            <Stack>
                                                <Typography
                                                    variant="h6"
                                                    textAlign="end"
                                                >
                                                    {isUnitSelected
                                                        ? `${
                                                              form.watch(
                                                                  'units'
                                                              ) ?? 0
                                                          } U`
                                                        : formatCurrency(
                                                              form.watch(
                                                                  'amount'
                                                              ) ?? 0
                                                          )}
                                                </Typography>
                                                <Typography
                                                    variant="caption"
                                                    textAlign="end"
                                                >
                                                    Exit Load:{' '}
                                                    {formatCurrency(exitLoad, {
                                                        maximumFractionDigits: 2,
                                                    })}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                        >
                                            <Typography
                                                variant="body2"
                                                fontWeight={700}
                                            >
                                                Check NAV Disclaimer
                                            </Typography>
                                            <IconButton sx={{ p: 0 }}>
                                                <OpenInNew
                                                    sx={{
                                                        color: 'info.light',
                                                    }}
                                                />
                                            </IconButton>
                                        </Stack>
                                    </Stack>
                                </Card>
                            </Stack>
                        </Stack>
                        <Stack>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                sx={{ mb: 1 }}
                            >
                                <Typography variant="h4">
                                    Units Breakdown
                                </Typography>
                                <Chip
                                    color="success"
                                    size="small"
                                    sx={{
                                        borderRadius: 2,
                                        py: 1,
                                        bgcolor: 'success.light',
                                    }}
                                    label={
                                        <Typography
                                            variant="caption"
                                            fontWeight={700}
                                        >
                                            ELSS 3Y
                                        </Typography>
                                    }
                                />
                            </Stack>
                            <Stack direction="row">
                                <Card
                                    key="mf-detail"
                                    sx={{
                                        p: 2,
                                        // mx: 2,

                                        borderRadius: theme.spacing(2),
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
                                                {formatCurrency(
                                                    holdingDetails?.nav ?? 0,
                                                    {
                                                        maximumFractionDigits: 2,
                                                    }
                                                )}{' '}
                                                (
                                                {format(
                                                    new Date(),
                                                    'dd MMM, yy'
                                                )}
                                                )
                                            </Typography>
                                        </Stack>
                                        <Divider
                                            sx={{ my: theme.spacing(1) }}
                                        />
                                        <Stack gap={1}>
                                            {unitsBreakdownData.map(
                                                ({
                                                    amount,
                                                    label,
                                                    unitVal,
                                                    id,
                                                }) => (
                                                    <Stack
                                                        key={id}
                                                        direction="row"
                                                        justifyContent="space-between"
                                                        sx={{
                                                            '.unit-text': {
                                                                fontWeight:
                                                                    id ===
                                                                    'redemption'
                                                                        ? 700
                                                                        : 400,
                                                            },
                                                        }}
                                                    >
                                                        <Typography
                                                            className="unit-text"
                                                            variant="body2"
                                                            width="40%"
                                                        >
                                                            {label}
                                                        </Typography>
                                                        <Typography
                                                            className="unit-text"
                                                            variant="body2"
                                                            width="20%"
                                                            textAlign="center"
                                                        >
                                                            {unitVal}
                                                        </Typography>
                                                        <Typography
                                                            className="unit-text"
                                                            variant="body2"
                                                            width="40%"
                                                            textAlign="end"
                                                        >
                                                            {formatCurrency(
                                                                amount
                                                            )}
                                                        </Typography>
                                                    </Stack>
                                                )
                                            )}
                                        </Stack>
                                        {!!unitsByDurationData.length && (
                                            <>
                                                <Divider
                                                    sx={{
                                                        my: theme.spacing(1),
                                                    }}
                                                />
                                                <Stack justifyContent="space-between">
                                                    <Stack
                                                        direction="row"
                                                        justifyContent="space-between"
                                                        alignItems="center"
                                                    >
                                                        <Typography
                                                            variant="body2"
                                                            fontWeight={700}
                                                        >
                                                            UNITS BY DURATION
                                                        </Typography>

                                                        <IconButton
                                                            onClick={() =>
                                                                setIsDurationExpanded(
                                                                    (p) => !p
                                                                )
                                                            }
                                                        >
                                                            <KeyboardArrowDownIcon
                                                                sx={{
                                                                    color: 'info.light',
                                                                    transform:
                                                                        isDurationExpanded
                                                                            ? 'scale(1,-1)'
                                                                            : '',
                                                                }}
                                                            />
                                                        </IconButton>
                                                    </Stack>
                                                    <Collapse
                                                        in={isDurationExpanded}
                                                    >
                                                        <Stack gap={1}>
                                                            {unitsByDurationData.map(
                                                                ({
                                                                    amount,
                                                                    label,
                                                                    unitVal,
                                                                }) => (
                                                                    <Stack
                                                                        key={
                                                                            label
                                                                        }
                                                                        direction="row"
                                                                        justifyContent="space-between"
                                                                    >
                                                                        <Typography
                                                                            variant="body2"
                                                                            width="40%"
                                                                        >
                                                                            {
                                                                                label
                                                                            }
                                                                        </Typography>
                                                                        <Typography
                                                                            variant="body2"
                                                                            width="20%"
                                                                            textAlign="center"
                                                                        >
                                                                            {
                                                                                unitVal
                                                                            }
                                                                        </Typography>
                                                                        <Typography
                                                                            variant="body2"
                                                                            width="40%"
                                                                            textAlign="end"
                                                                        >
                                                                            {formatCurrency(
                                                                                amount
                                                                            )}
                                                                        </Typography>
                                                                    </Stack>
                                                                )
                                                            )}
                                                        </Stack>
                                                    </Collapse>
                                                </Stack>
                                            </>
                                        )}
                                    </Stack>
                                </Card>
                            </Stack>
                        </Stack>
                    </Stack>
                    <ButtonContainer sx={{ position: 'fixed !important' }}>
                        <Stack direction="column" gap={1} width="100%">
                            <DropDown
                                name="bankAccount"
                                options={bankAccountOptions}
                                label=""
                                sx={{
                                    backgroundColor: 'transparent',
                                    fontWeight: 700,
                                }}
                                variant="dark"
                                placeholder="Select Bank Account"
                            />

                            <LoadingButton
                                key="sendAuthLink"
                                loading={postToCart.isLoading}
                                type="submit"
                                fullWidth
                                variant="outlined"
                            >
                                SEND AUTHORIZATION LINK
                            </LoadingButton>
                        </Stack>
                    </ButtonContainer>
                </StyledForm>
            </FormProvider>
        </>
    )
}

const StyledForm = styled(Box)(({ theme }) => ({}))
