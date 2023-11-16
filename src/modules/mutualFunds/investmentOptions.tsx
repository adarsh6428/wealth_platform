import { Add, InfoOutlined, OpenInNewOutlined } from '@mui/icons-material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Button,
    Container,
    Divider,
    Fab,
    IconButton,
    Stack,
    Tab,
    Typography,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider, useFormContext } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import { ButtonContainer, DropDown, Header, TextInput } from 'src/components'
import { useCountryContext, useGlobalContext } from 'src/providers'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import { LabelWithValue, numberInWords } from 'src/utilities'
import { goalData, sipTenureData } from '.'
import { useInvestmentOptions } from './useInvestmentOptions'

interface IFormProps {
    selectedTab: 'SIP' | 'Lumpsum'
    dropdownOptions?: {
        sipFrequencyOptions?: LabelWithValue<string | number>[]
        sipDateOptions?: LabelWithValue<string | number>[]
        mandateOptions?: LabelWithValue<string | number>[]
        folioOptions?: LabelWithValue<string | number>[]
    }
}
const InvestmentForm = ({ selectedTab, dropdownOptions }: IFormProps) => {
    const formData = useFormContext()
    const convertedNumber = numberInWords(formData.watch('amount') || 0)
    const { confirmBeforeAction } = useGlobalContext()
    const { symbol } = useCountryContext()
    const { fundId } = useParams()
    const { funds } = useMutualFundsContext()

    const fund = funds?.find((fund) => fund.mStarID === fundId)

    return (
        <Stack>
            <Stack direction="column" gap={1}>
                <Typography variant="body1" fontSize={14}>
                    Minimum {selectedTab} Amount: ₹1000
                </Typography>
                <TextInput
                    type="number"
                    name="amount"
                    label="Amount"
                    variant="light"
                    fullWidth
                    startAdornment={<Typography>{symbol}</Typography>}
                />
                {convertedNumber && (
                    <Typography variant="h6" fontSize={11}>
                        {symbol}
                        {convertedNumber}
                    </Typography>
                )}
                {selectedTab === 'SIP' && (
                    <>
                        <Stack direction="row" width="100%" gap={2}>
                            <Stack flex={1}>
                                <DropDown
                                    disabled={
                                        formData.watch('frequency') === ''
                                    }
                                    sx={{ backgroundColor: 'background.paper' }}
                                    name="date"
                                    options={dropdownOptions?.sipDateOptions}
                                    label="SIP Date"
                                />
                            </Stack>
                            <Stack flex={1}>
                                <DropDown
                                    disabled={formData?.watch('amount') === 0}
                                    sx={{ backgroundColor: 'background.paper' }}
                                    name="frequency"
                                    options={
                                        dropdownOptions?.sipFrequencyOptions
                                    }
                                    label="SIP Frequency"
                                />
                            </Stack>
                        </Stack>

                        <DropDown
                            sx={{ backgroundColor: 'background.paper' }}
                            name="tenure"
                            options={sipTenureData}
                            label="SIP Tenure"
                        />
                    </>
                )}

                <Stack direction="row" alignItems="center" width="100%" gap={2}>
                    <Stack width="80%">
                        <DropDown
                            sx={{ backgroundColor: 'background.paper' }}
                            name="folio"
                            options={dropdownOptions?.folioOptions ?? []}
                            label="Folio"
                            hiddenOptions={[
                                {
                                    label: 'New Folio Requested',
                                    value: 0,
                                },
                            ]}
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
                                    () => formData?.setValue('folio', 0),
                                    {
                                        title: 'Are you sure you want to register this purchase in a new folio?',
                                        description: `${fund?.fundName} SIP of ${formData?.watch(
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
                                // onClick={() => console.log('here')}
                            >
                                <Add />
                            </Fab>
                        </Stack>
                    </Stack>
                </Stack>
                <Stack direction="row" alignItems="center" width="100%" gap={2}>
                    <Stack width="80%">
                        <DropDown
                            sx={{ backgroundColor: 'background.paper' }}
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
                    <Stack direction="row" gap={3} alignSelf="end">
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
                                        description: `${fund?.fundName} SIP of ${formData?.watch(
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
                    </Stack>
                </Stack>
                <DropDown
                    sx={{ backgroundColor: 'background.paper' }}
                    name="goal"
                    options={goalData}
                    label="Goal / Financial Security Link"
                />
            </Stack>
            <Stack direction="row" justifyContent="space-between" pt={5}>
                <Typography variant="overline" textTransform="inherit">
                    Check NAV Disclaimer
                </Typography>
                <IconButton>
                    <OpenInNewOutlined />
                </IconButton>
            </Stack>
        </Stack>
    )
}

export function InvestmentOptions() {
    const { fundId } = useParams()
    const [selectedTab, setSelectedTab] = useState<'SIP' | 'Lumpsum'>('SIP')
    const theme = useTheme()
    const { funds } = useMutualFundsContext()
    const fund = funds?.find((fund) => fund.mStarID === fundId)
    const {
        sipForm,
        lumpsumForm,
        handleLumpsumFormSubmit,
        handleSipFormSubmit,
        sipFrequencyOptions,
        sipDateOptions,
        mandates,
        folios,
    } = useInvestmentOptions()
    const { addToCart } = useMutualFundsContext()
    const navigate = useNavigate()
    const { customerId } = useParams()
    return (
        <Container disableGutters>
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
                            {fund?.fundName}
                        </Typography>
                        <TabList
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
                            <Tab value="SIP" label="Start SIP " />
                            <Tab value="Lumpsum" label="Invest in Lumpsum " />
                        </TabList>
                    </Stack>
                    <FormProvider {...sipForm}>
                        <TabPanel
                            sx={{ padding: 2, height: '100%' }}
                            value="SIP"
                        >
                            <InvestmentForm
                                selectedTab={selectedTab}
                                dropdownOptions={{
                                    sipFrequencyOptions,
                                    sipDateOptions,
                                    mandateOptions: mandates,
                                    folioOptions: folios,
                                }}
                            />
                        </TabPanel>
                    </FormProvider>
                    <FormProvider {...lumpsumForm}>
                        <TabPanel
                            sx={{ padding: 2, height: '100%' }}
                            value="Lumpsum"
                        >
                            <InvestmentForm
                                selectedTab={selectedTab}
                                dropdownOptions={{
                                    sipFrequencyOptions,
                                    sipDateOptions,
                                    mandateOptions: mandates,
                                    folioOptions: folios,
                                }}
                            />
                        </TabPanel>
                    </FormProvider>
                </TabContext>
            </Stack>
            <ButtonContainer>
                <Button
                    onClick={() => {
                        navigate(`/${customerId}/mutual-funds/cart`)
                        if (selectedTab === 'SIP')
                            addToCart({
                                fundName: fund?.fundName,
                                fundId,
                                investmentType: selectedTab,
                                formValues: {
                                    amount: sipForm.watch('amount'),
                                    date: sipForm.watch('date'),
                                    frequency: sipForm.watch('date'),
                                    tenure: sipForm.watch('tenure'),
                                    folio: sipForm.watch('folio'),
                                    goal: sipForm.watch('goal'),
                                    mandate: sipForm.watch('mandate'),
                                },
                            })
                        else if (selectedTab === 'Lumpsum')
                            addToCart({
                                fundName: fund?.fundName,
                                fundId,
                                investmentType: selectedTab,
                                formValues: {
                                    amount: lumpsumForm.watch('amount'),
                                    folio: lumpsumForm.watch('folio'),
                                    goal: lumpsumForm.watch('goal'),
                                    mandate: lumpsumForm.watch('mandate'),
                                },
                            })
                    }}
                    variant="outlined"
                    color="secondary"
                    fullWidth
                >
                    Add to Cart
                </Button>
                <Button
                    onClick={
                        selectedTab === 'SIP'
                            ? handleSipFormSubmit
                            : handleLumpsumFormSubmit
                    }
                    variant="contained"
                    fullWidth
                >
                    Invest Now
                </Button>
            </ButtonContainer>
        </Container>
    )
}
