import { InfoOutlined } from '@mui/icons-material'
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
import { useCallback, useMemo, useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import {
    ButtonContainer,
    CurrencyInput,
    Header,
    TextInput,
} from 'src/components'
import { CheckboxInput } from 'src/components/inputs/checkboxInput'
import { useOverrideFlutterBack } from 'src/hooks/useOverrideFlutterBack'
import { useCountryContext } from 'src/providers'
import { CutOffTimings } from '..'
import { SelectSwitchFund } from './SelectSwitchFund'
import { SwitchInitiate } from './SwitchInitiate'
import { useSwitch } from './hooks'

const unitsByDurationData: {
    label: string
    unitVal: string
    amount: number
}[] = []

export const Switch = () => {
    const navigate = useNavigate()
    const theme = useTheme()
    const { formatCurrency } = useCountryContext()

    const [isDurationExpanded, setIsDurationExpanded] = useState(false)
    const {
        form,
        handleSwitchSubmit,
        exitLoadData,
        holdingDetails,
        isUnitSelected,
        setIsUnitSelected,
        postToCart,
        exitLoad,
        amount,
        units,
        switchState,
        setSwitchState,
        selectedFundId,
        switchFund,
        currentFund,
        handleSelectFund,
        fundsToDisplay,
        loadMore,
        hasMore,
        onSearchChange,
        search,
    } = useSwitch()

    const handleNext = useCallback(() => {
        switch (switchState) {
            case 'initial': {
                form.handleSubmit(() => setSwitchState('selection'))()
                break
            }
            case 'selection': {
                if (selectedFundId) {
                    setSwitchState('switch')
                }
                break
            }
            case 'switch': {
                if (selectedFundId && switchFund && currentFund) {
                    handleSwitchSubmit()
                }
                break
            }
            default:
                setSwitchState('initial')
        }
    }, [
        currentFund,
        form,
        handleSwitchSubmit,
        selectedFundId,
        setSwitchState,
        switchFund,
        switchState,
    ])

    const unitsBreakdownData = useMemo(
        () => [
            // {
            //     id: 'locked',
            //     label: 'Locked Units',
            //     unitVal: exitLoadData?.totalLockedUnits ?? 0,
            //     amount:
            //         (exitLoadData?.totalLockedUnits ?? 0) *
            //         (holdingDetails?.nav ?? 0),
            // },
            // {
            //     id: 'redemption',
            //     label: 'For Redemption',
            //     unitVal: exitLoadData?.totalAvailableUnits ?? 0,
            //     amount:
            //         (exitLoadData?.totalAvailableUnits ?? 0) *
            //         (holdingDetails?.nav ?? 0),
            // },
            {
                id: 'total',
                label: 'Total',
                unitVal: exitLoadData?.totalRemainingUnits ?? 0,
                amount:
                    (exitLoadData?.totalRemainingUnits ?? 0) *
                    (holdingDetails?.nav ?? 0),
            },
        ],
        [exitLoadData?.totalRemainingUnits, holdingDetails?.nav]
    )

    const onBack = useCallback(() => {
        switch (switchState) {
            case 'initial':
                navigate(-1)
                break
            case 'selection':
                setSwitchState('initial')
                break
            case 'switch':
                setSwitchState('selection')
                break
            default:
                navigate(-1)
                break
        }
    }, [navigate, setSwitchState, switchState])

    useOverrideFlutterBack({
        onBack,
        shouldOverride: true,
    })

    const checkboxChangeHandler = () => {
        const allRedeem = form.getValues('allRedeem')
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

    return (
        <Stack minHeight="100dvh">
            <Header
                options={{
                    text: {
                        title: 'Switch Fund',
                        subtitle:
                            holdingDetails?.bseschememaster?.schemename ?? '',
                    },
                    icon: {
                        secondary: <InfoOutlined />,
                    },
                    iconAction: {
                        primary: onBack,
                    },
                }}
            />
            <FormProvider {...form}>
                <StyledForm component="form" className="hide-scrollbars">
                    {switchState === 'switch' && currentFund && switchFund && (
                        <Stack flex={1}>
                            <SwitchInitiate
                                amount={amount ?? 0}
                                units={units ?? 0}
                                toFund={switchFund}
                                fromFund={currentFund}
                                exitLoad={exitLoad}
                                onChange={() => setSwitchState('initial')}
                            />
                            <ButtonContainer>
                                <Stack direction="column" gap={1} width="100%">
                                    <LoadingButton
                                        key="sendAuthLink"
                                        loading={postToCart.isLoading}
                                        onClick={handleNext}
                                        fullWidth
                                        variant="outlined"
                                    >
                                        Send Authorization Link
                                    </LoadingButton>
                                </Stack>
                            </ButtonContainer>
                        </Stack>
                    )}
                    {switchState === 'selection' && (
                        <SelectSwitchFund
                            selectedFund={selectedFundId}
                            currentFund={currentFund}
                            funds={fundsToDisplay}
                            hasMore={hasMore}
                            loadMore={loadMore}
                            onCardClick={handleSelectFund}
                            onSearchChange={onSearchChange}
                            search={search}
                            handleNext={handleNext}
                        />
                    )}
                    {switchState === 'initial' && (
                        <>
                            <Stack height="100%" gap={2} p={2}>
                                <Stack>
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                        sx={{ mb: 1 }}
                                    >
                                        <Typography variant="h4">
                                            Switch
                                        </Typography>
                                        {/* <Typography variant="caption">
                                            Min.{' '}
                                            {isUnitSelected
                                                ? MIN_VALUES.minUnits
                                                : formatCurrency(
                                                      MIN_VALUES.minAmount
                                                  )}
                                        </Typography> */}
                                    </Stack>
                                    <Stack direction="row">
                                        <Card
                                            key="mf-detail"
                                            sx={{
                                                p: 2,
                                                // mx: 2,
                                                mb: 1,
                                                borderRadius: theme.spacing(2),

                                                color: theme.palette.secondary
                                                    .main,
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
                                                            setIsUnitSelected(
                                                                (p) => !p
                                                            )
                                                        }
                                                        variant="text"
                                                        sx={{
                                                            color: 'common.white',
                                                            flex: 1,
                                                            justifyContent:
                                                                'flex-start',
                                                            alignSelf:
                                                                'flex-start',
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
                                                            onChangeAction={(
                                                                value
                                                            ) => {
                                                                form.setValue(
                                                                    'amount',
                                                                    Math.trunc(
                                                                        Number(
                                                                            value
                                                                        ) *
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
                                                            onChangeAction={(
                                                                value
                                                            ) => {
                                                                form.setValue(
                                                                    'units',
                                                                    Math.round(
                                                                        (Number(
                                                                            value
                                                                        ) /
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
                                                            theme.palette
                                                                .background
                                                                .default,
                                                        borderRadius:
                                                            theme.spacing(1),
                                                        px: '8px',
                                                    }}
                                                >
                                                    <CheckboxInput
                                                        color="info"
                                                        onChange={
                                                            checkboxChangeHandler
                                                        }
                                                        label="Switch All"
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
                                                        To be switched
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
                                                            {formatCurrency(
                                                                exitLoad,
                                                                {
                                                                    maximumFractionDigits: 2,
                                                                }
                                                            )}
                                                        </Typography>
                                                    </Stack>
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
                                                color: theme.palette.secondary
                                                    .main,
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
                                                            holdingDetails?.nav ??
                                                                0,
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
                                                    sx={{
                                                        my: theme.spacing(1),
                                                    }}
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
                                                                    '.unit-text':
                                                                        {
                                                                            fontWeight:
                                                                                id ===
                                                                                'total'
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
                                                                my: theme.spacing(
                                                                    1
                                                                ),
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
                                                                    fontWeight={
                                                                        700
                                                                    }
                                                                >
                                                                    UNITS BY
                                                                    DURATION
                                                                </Typography>

                                                                <IconButton
                                                                    onClick={() =>
                                                                        setIsDurationExpanded(
                                                                            (
                                                                                p
                                                                            ) =>
                                                                                !p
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
                                                                in={
                                                                    isDurationExpanded
                                                                }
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
                            <CutOffTimings mb={10} px={2} />
                            <ButtonContainer
                                sx={{ position: 'fixed !important' }}
                            >
                                <Stack direction="column" gap={1} width="100%">
                                    <LoadingButton
                                        key="sendAuthLink"
                                        loading={postToCart.isLoading}
                                        onClick={handleNext}
                                        fullWidth
                                        variant="outlined"
                                    >
                                        Next Step
                                    </LoadingButton>
                                </Stack>
                            </ButtonContainer>
                        </>
                    )}
                </StyledForm>
            </FormProvider>
        </Stack>
    )
}

const StyledForm = styled(Box)(({ theme }) => ({
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
}))
