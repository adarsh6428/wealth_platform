import { Add, InfoOutlined } from '@mui/icons-material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Button,
    Container,
    Divider,
    Fab,
    Stack,
    Tab,
    Typography,
    useTheme,
} from '@mui/material'
import { useMemo } from 'react'
import { FormProvider, useFormContext, useWatch } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import {
    ButtonContainer,
    CurrencyInput,
    DropDown,
    Header,
    TextInput,
} from 'src/components'
import { useCountryContext, useGlobalContext } from 'src/providers'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import { LabelWithValue } from 'src/utilities'
import { FREQUENCIES_WITHOUT_DATE } from '.'
import { CutOffTimings } from './CutOffTimings'
import {
    IFolioDetails,
    useInvestmentOptions,
    useMinimumSipLumpsum,
    useSIPInstallmentRange,
} from './hooks'

interface IFormProps {
    selectedTab: 'SIP' | 'Lumpsum'
    dropdownOptions?: {
        sipFrequencyOptions?: LabelWithValue<string | number>[]
        sipDateOptions?: LabelWithValue<string | number>[]
        mandateOptions?: LabelWithValue<string | number>[]
        folioOptions?: LabelWithValue<string | number>[]
        goalOptions: LabelWithValue<string>[]
    }
    folios: IFolioDetails[] | undefined
    filteredMandateAmount: number
}
const InvestmentForm = ({
    selectedTab,
    dropdownOptions,
    folios,
    filteredMandateAmount,
}: IFormProps) => {
    const { currencyToWords, symbol } = useCountryContext()
    const formData = useFormContext()
    const numberToWords = currencyToWords.convert(
        formData?.watch('amount') ? Number(formData?.watch('amount')) : 0
    )
    const {
        minimumLumpsumAmount,
        minimumSipAmount,
        maximumLumpsumAmount,
        maximumSipAmount,
    } = useMinimumSipLumpsum()

    const amount = useWatch({ name: 'amount' })
    const { maximumInstallmentNo, minimumInstallmentNo } =
        useSIPInstallmentRange({
            amount,
            frequency: formData?.watch('frequency'),
        })
    const { confirmBeforeAction } = useGlobalContext()
    const { goalId: urlGoalId } = useParams()
    const goalId =
        urlGoalId === 'undefined' || !urlGoalId ? undefined : urlGoalId
    const { fundDetails } = useMutualFundsContext()

    const minimumAmount =
        selectedTab === 'SIP' ? minimumSipAmount : minimumLumpsumAmount
    const maximumAmount =
        selectedTab === 'SIP' ? maximumSipAmount : maximumLumpsumAmount

    const selectedFolio = useWatch({ control: formData.control, name: 'folio' })

    const isGoalsDropdownDisabled = useMemo(
        () =>
            goalId !== undefined ||
            !!folios?.find((folio) => folio.id === selectedFolio)?.goal,
        [folios, goalId, selectedFolio]
    )
    return (
        <Stack>
            <Stack direction="column" gap={1}>
                <Typography variant="body1" fontSize={14}>
                    Minimum {selectedTab} Amount: {symbol}{' '}
                    {minimumAmount?.toLocaleString()}
                </Typography>
                <CurrencyInput
                    type="number"
                    name="amount"
                    label="Amount"
                    variant="light"
                    fullWidth
                    placeholder="Enter Amount"
                    autoComplete="off"
                />
                {maximumAmount !== 0
                    ? // SIP
                      (amount > maximumAmount ||
                          amount < minimumAmount ||
                          (filteredMandateAmount > 0 &&
                              amount > filteredMandateAmount)) && (
                          <Typography color="error" variant="caption">
                              Amount must be between {minimumAmount} and{' '}
                              {filteredMandateAmount || maximumAmount}
                          </Typography>
                      )
                    : // Lumpsum
                      (amount < minimumAmount ||
                          (filteredMandateAmount > 0 &&
                              amount > filteredMandateAmount)) && (
                          <Typography color="error" variant="caption">
                              {!!filteredMandateAmount &&
                                  amount > filteredMandateAmount &&
                                  ` Amount must be between ${minimumAmount} and 
                                ${filteredMandateAmount}`}
                              {((!!filteredMandateAmount &&
                                  amount < filteredMandateAmount) ||
                                  amount < minimumAmount) &&
                                  `Amount must be greater than ${minimumAmount}`}
                          </Typography>
                      )}
                {!!formData.watch('amount') && (
                    <Typography variant="h6" fontSize={11}>
                        {numberToWords}
                    </Typography>
                )}
                {selectedTab === 'SIP' && (
                    <>
                        <Stack direction="row" width="100%" gap={2}>
                            <Stack flex={1}>
                                <DropDown
                                    disabled={
                                        formData?.watch('amount') === 0 ||
                                        dropdownOptions?.sipFrequencyOptions
                                            ?.length === 0
                                    }
                                    name="frequency"
                                    options={
                                        dropdownOptions?.sipFrequencyOptions
                                    }
                                    label="SIP Frequency"
                                    placeholder="Frequency"
                                    onChange={(e) => {
                                        formData.register('date').onChange(e)
                                        if (
                                            FREQUENCIES_WITHOUT_DATE.includes(
                                                formData
                                                    ?.watch('frequency')
                                                    ?.toUpperCase()
                                            )
                                        ) {
                                            formData.setValue('date', null)
                                        }
                                    }}
                                />
                            </Stack>

                            {!FREQUENCIES_WITHOUT_DATE.includes(
                                formData?.watch('frequency')?.toUpperCase()
                            ) && (
                                <Stack flex={1}>
                                    <DropDown
                                        disabled={
                                            formData.watch('frequency') ===
                                                '' ||
                                            !dropdownOptions?.sipDateOptions
                                                ?.length
                                        }
                                        name="date"
                                        options={
                                            dropdownOptions?.sipDateOptions
                                        }
                                        label="SIP Date"
                                        placeholder=" Date"
                                    />
                                </Stack>
                            )}
                        </Stack>

                        <TextInput
                            name="installments"
                            label="Number of Installments"
                            type="number"
                            variant="light"
                            placeholder="Enter Number of installments"
                            onChangeAction={(value) =>
                                formData.setValue(
                                    'installments',
                                    !value ? '' : Number(value)
                                )
                            }
                        />
                        <Typography variant="caption">
                            ( Min {minimumInstallmentNo} , Max{' '}
                            {maximumInstallmentNo} )
                        </Typography>
                    </>
                )}
                {/* <DropDown
                    label="Dividend"
                    placeholder="Select dividend option"
                    options={dividendReinvestmentOptions}
                    name="dividendreinestmentflag"
                /> */}

                <Stack direction="row" alignItems="center" width="100%" gap={2}>
                    <Stack width="80%">
                        <DropDown
                            variant="light"
                            placeholder="Select Folio"
                            name="folio"
                            options={dropdownOptions?.folioOptions ?? []}
                            label="Folio"
                            disabled={
                                (dropdownOptions?.folioOptions?.length ?? 0) <=
                                1
                            }
                            hiddenOptions={[
                                {
                                    label: 'New Folio Requested',
                                    value: 0,
                                },
                            ]}
                            onChange={(e) => {
                                formData.register('folio').onChange(e)
                                const selectedFolio = e.target.value
                                if (goalId) return
                                const goalForSelectedFolio = folios?.find(
                                    (folio) =>
                                        folio.folionumber === selectedFolio
                                )?.goal
                                formData.setValue(
                                    'goal',
                                    dropdownOptions?.goalOptions?.find(
                                        (goal) =>
                                            goalForSelectedFolio === goal.value
                                    )?.value
                                )
                            }}
                        />
                    </Stack>
                    <Stack direction="row" gap={3} alignSelf="end">
                        <Divider
                            sx={{ height: 50, alignSelf: 'end' }}
                            orientation="vertical"
                        />
                        <Stack
                            sx={{ p: 0 }}
                            onClick={() => {
                                confirmBeforeAction(
                                    () => formData?.setValue('folio', '0'),
                                    {
                                        title: 'Are you sure you want to register this purchase in a new folio?',
                                        description: `${fundDetails?.fundName} SIP of ${formData?.watch(
                                            'amount'
                                        )} / month`,
                                        confirmText: 'Create New Folio',
                                        cancelText: 'Cancel',
                                        buttonProps: {
                                            confirmation: {
                                                variant: 'contained',
                                            },
                                            cancel: {
                                                variant: 'text',
                                            },
                                        },
                                        typographyProps: {
                                            title: {
                                                variant: 'h4',
                                            },
                                            description: {
                                                variant: 'body1',
                                            },
                                        },
                                    }
                                )
                            }}
                        >
                            <Fab
                                color="primary"
                                sx={{
                                    alignSelf: 'end',
                                    zIndex: -1,
                                }}
                            >
                                <Add />
                            </Fab>
                        </Stack>
                    </Stack>
                </Stack>
                <Stack direction="row" alignItems="center" width="100%" gap={2}>
                    <Stack flex={1}>
                        <DropDown
                            placeholder="Select Mandate"
                            name="mandate"
                            options={dropdownOptions?.mandateOptions}
                            label="Mandate"
                            hiddenOptions={[
                                {
                                    label: 'New Mandate Requested',
                                    value: 0,
                                },
                            ]}
                        />
                    </Stack>
                    {/* <Stack direction="row" gap={3} alignSelf="end">
                        <Divider
                            sx={{ height: 50, alignSelf: 'end' }}
                            orientation="vertical"
                        />
                        <Stack
                            p={0}
                            onClick={() => {
                                confirmBeforeAction(
                                    () => formData?.setValue('mandate', 0),
                                    {
                                        title: 'Are you sure you want to register this purchase in a new mandate?',
                                        description: `${fundDetails?.fundName} SIP of ${formData?.watch(
                                            'amount'
                                        )} / month`,
                                        confirmText: 'Create New Mandate',
                                        cancelText: 'Cancel',
                                        buttonProps: {
                                            confirmation: {
                                                variant: 'contained',
                                            },
                                            cancel: {
                                                variant: 'text',
                                            },
                                        },
                                        typographyProps: {
                                            title: {
                                                variant: 'h4',
                                            },
                                            description: {
                                                variant: 'body1',
                                            },
                                        },
                                    }
                                )
                            }}
                        >
                            <Fab
                                color="primary"
                                sx={{ alignSelf: 'end', zIndex: -1 }}
                            >
                                <Add />
                            </Fab>
                        </Stack>
                    </Stack> */}
                </Stack>
                <DropDown
                    variant="light"
                    name="goal"
                    placeholder="Enter Goal"
                    options={dropdownOptions?.goalOptions}
                    label="Goal / Financial Security Link"
                    disabled={isGoalsDropdownDisabled}
                />
            </Stack>
            <CutOffTimings />
            {/* <Stack direction="row" justifyContent="space-between" pt={5}>
                <Typography variant="overline" textTransform="inherit">
                    Check NAV Disclaimer
                </Typography>
                <IconButton>
                    <OpenInNewOutlined />
                </IconButton>
            </Stack> */}
        </Stack>
    )
}

export function InvestmentOptions() {
    const theme = useTheme()
    const { fundDetails, investmentOptionsDetails } = useMutualFundsContext()

    const {
        sipForm,
        lumpsumForm,
        sipFrequencyOptions,
        sipDateOptions,
        mandates,
        selectedTab,
        setSelectedTab,
        addToMutualFundCart,
        // handleSubmit,
        goalOptions,
        folioOptions,
        folios,
        filteredMandateAmount,
        investingAmount,
        customerId,
        bseId,
    } = useInvestmentOptions()
    const navigate = useNavigate()

    const form = useMemo(
        () => (selectedTab === 'SIP' ? sipForm : lumpsumForm),
        [lumpsumForm, selectedTab, sipForm]
    )
    return (
        <Container
            disableGutters
            sx={{
                minHeight: '100dvh',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <Header
                options={{
                    text: {
                        title: 'Investing Options',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                    icon: {
                        secondary: <InfoOutlined />,
                    },
                }}
            />
            <Stack height="100%">
                <TabContext value={selectedTab}>
                    <Stack
                        borderBottom="2px solid"
                        bgcolor={theme.palette.background.paper}
                    >
                        <Typography p={2} variant="h6">
                            {fundDetails?.fundName}
                        </Typography>
                        <TabList
                            variant="fullWidth"
                            textColor="secondary"
                            indicatorColor="secondary"
                            onChange={(_, newValue: 'SIP' | 'Lumpsum') =>
                                setSelectedTab(newValue)
                            }
                            sx={{
                                '.MuiTabs-flexContainer': {
                                    justifyContent: 'space-between  ',
                                },
                                ' .MuiTab-root': {
                                    color: theme.palette.common.white,
                                    textTransform: 'inherit',
                                    flex: 1,
                                    fontSize: 16,
                                    padding: 0,
                                    fontWeight: 400,
                                },
                            }}
                        >
                            {!!investmentOptionsDetails?.sips.length && (
                                <Tab value="SIP" label="Start SIP" />
                            )}
                            {!!investmentOptionsDetails?.lumpsums.length && (
                                <Tab
                                    value="Lumpsum"
                                    label="Invest in Lumpsum "
                                />
                            )}
                        </TabList>
                    </Stack>
                    {!!investmentOptionsDetails?.sips.length && (
                        <FormProvider {...sipForm}>
                            <TabPanel
                                sx={{ padding: 2, height: '100%' }}
                                value="SIP"
                            >
                                <InvestmentForm
                                    selectedTab={selectedTab}
                                    folios={folios}
                                    dropdownOptions={{
                                        sipFrequencyOptions,
                                        sipDateOptions,
                                        mandateOptions: mandates,
                                        folioOptions: folioOptions ?? [],
                                        goalOptions,
                                    }}
                                    filteredMandateAmount={
                                        filteredMandateAmount?.amount ?? 0
                                    }
                                />
                            </TabPanel>
                        </FormProvider>
                    )}
                    {!!investmentOptionsDetails?.lumpsums?.length && (
                        <FormProvider {...lumpsumForm}>
                            <TabPanel
                                sx={{ padding: 2, height: '100%' }}
                                value="Lumpsum"
                            >
                                <InvestmentForm
                                    selectedTab={selectedTab}
                                    folios={folios}
                                    dropdownOptions={{
                                        sipFrequencyOptions,
                                        sipDateOptions,
                                        mandateOptions: mandates,
                                        folioOptions: folioOptions ?? [],
                                        goalOptions,
                                    }}
                                    filteredMandateAmount={
                                        filteredMandateAmount?.amount ?? 0
                                    }
                                />
                            </TabPanel>
                        </FormProvider>
                    )}
                </TabContext>
            </Stack>
            {(!!investmentOptionsDetails?.lumpsums.length ||
                !!investmentOptionsDetails?.sips.length) && (
                <ButtonContainer>
                    <Button
                        onClick={form?.handleSubmit(() =>
                            addToMutualFundCart()
                        )}
                        variant="outlined"
                        color="secondary"
                        fullWidth
                        disabled={
                            filteredMandateAmount &&
                            filteredMandateAmount.amount !== undefined &&
                            filteredMandateAmount.amount < investingAmount
                        }
                    >
                        Add to Cart
                    </Button>
                    <Button
                        href={`/${customerId}/mutual-funds/cart/${bseId}`}
                        // onClick={form?.handleSubmit(handleSubmit)}
                        variant="contained"
                        fullWidth
                    >
                        Go to Cart
                    </Button>
                </ButtonContainer>
            )}
        </Container>
    )
}
