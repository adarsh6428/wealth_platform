import { yupResolver } from '@hookform/resolvers/yup'
import { Alert, Button, Stack, styled, Typography } from '@mui/material'
import { FC, PropsWithChildren, useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useParams, useSearchParams } from 'react-router-dom'
import { CurrencyInput, RadioButtons } from 'src/components'
import { useViewPort } from 'src/hooks'
import { getPrefillData, useCountryContext, useFNAContext } from 'src/providers'
import { yup } from 'src/utilities'
import { FnaFormContainer } from '..'
import { useFna } from '../..'
import {
    ISpendingHabitResultProps,
    SpendingHabitResult,
} from './SpendingHabitResult'

interface Props {}
const arr = [
    {
        label: 'Up to ₹25K',
        value: 12500.0,
    },
    {
        label: '₹25K to ₹50K',
        value: 37500.0,
    },
    {
        label: '₹50K to ₹1L',
        value: 75000.0,
    },
    {
        label: '₹1L to ₹2L',
        value: 150000.0,
    },
    {
        label: 'Above ₹2L',
        value: 300000.0,
    },
]

export const SpendingHabitForm: FC<PropsWithChildren<Props>> = () => {
    const { updateScoreForStep } = useFNAContext()
    const { stepName } = useParams()
    const [result, setResult] = useState<ISpendingHabitResultProps['result']>()
    const [showSpendValidation, setShowSpendValidation] = useState(false)
    const { isDesktop } = useViewPort()
    const [searchParams, setSearchParams] = useSearchParams()
    const { formatCurrency } = useCountryContext()
    const { onFnaSubmit } = useFna()
    const { customerId } = useParams()
    const { fnaScore, fnaCompletionPercentage, fnaScoreDetail } =
        useFNAContext()
    const form = useForm({
        defaultValues: {
            monthlyIncome: 0,
            spendOnNeed: 0,
            spendOnWant: 0,
            spendOnEmi: 0,
            spendOnInsurancePremiums: 0,
            spendOnLifeCover: 0,
        },
        resolver: yupResolver(
            yup.object({
                monthlyIncome: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
                spendOnNeed: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(0, 'Required Field'),
                spendOnWant: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(0, 'Required Field'),
                spendOnEmi: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(0, 'Required Field'),
                spendOnInsurancePremiums: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(0, 'Required Field'),
                spendOnLifeCover: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(0, 'Required Field'),
            })
        ),
    })
    const activeStep = searchParams?.get('SpendingHabitStep')
    const totalSpendPerMonth =
        (Number(form.watch('spendOnNeed')) ?? 0) +
        (Number(form.watch('spendOnEmi')) ?? 0) +
        (Number(form.watch('spendOnInsurancePremiums')) ?? 0) +
        (Number(form.watch('spendOnWant')) ?? 0)
    useEffect(() => {
        if (fnaScoreDetail.length > 0) {
            const prefillData = getPrefillData(fnaScoreDetail, 'SH')
            if (
                prefillData !== undefined &&
                Object.keys(prefillData).length > 0
            ) {
                form.reset(prefillData)
            }
        }
    }, [fnaScoreDetail, form])
    const analyzeSpendingHabit = form.handleSubmit((data) => {
        const {
            monthlyIncome = 0,
            spendOnEmi = 0,
            spendOnInsurancePremiums = 0,
            spendOnNeed = 0,
            spendOnWant = 0,
            spendOnLifeCover = 0,
        } = data

        const income = monthlyIncome
        const other = spendOnEmi + spendOnInsurancePremiums
        const need = spendOnNeed
        const want = spendOnWant
        const totalSpend = need + want + other
        const incomePercentage =
            ((monthlyIncome - totalSpend) / monthlyIncome) * 100
        const needPercentage = ((need + other) / income) * 100
        const wantPercentage = (want / income) * 100
        const savingScore = Math.round(
            incomePercentage >= 60
                ? 10
                : incomePercentage >= 40
                  ? 7.5
                  : incomePercentage >= 20
                    ? 5
                    : 0
        )
        const needScore = Math.round(
            needPercentage >= 60
                ? 0
                : needPercentage >= 40
                  ? 5 / 2
                  : needPercentage >= 20
                    ? 8 / 2
                    : 10 / 2
        )
        const wantScore = Math.round(
            wantPercentage >= 30
                ? 0
                : wantPercentage >= 20
                  ? 2.5 / 2
                  : wantPercentage >= 5
                    ? 5 / 2
                    : 10 / 2
        )

        const netSpendingHabitScore = savingScore + needScore + wantScore

        if (totalSpend > income) {
            setShowSpendValidation(true)
        } else {
            setSearchParams(
                {
                    SpendingHabitStep: 'result',
                },
                { replace: true }
            )
            setShowSpendValidation(false)
            setResult({
                income,
                need,
                want,
                totalSpend,
                incomePercentage,
                needPercentage,
                wantPercentage,
                savingScore,
                needScore,
                wantScore,
                netSpendingHabitScore,
                other,
            })
            updateScoreForStep(stepName ?? '', netSpendingHabitScore)

            const input = {
                monthlyIncome,
                spendOnNeed,
                spendOnWant,
                spendOnEmi,
                spendOnInsurancePremiums,
                spendOnLifeCover,
            }
            const output = {
                score: netSpendingHabitScore,
                income,
                need,
                want,
                totalSpend,
                incomePercentage,
                needPercentage,
                wantPercentage,
                savingScore,
                needScore,
                wantScore,
            }
            const postBody = {
                customerId: customerId ?? '',
                fnaId: 'SH',
                inputJson: JSON.stringify(input),
                outputJson: JSON.stringify(output),
                fNAScore: netSpendingHabitScore,
                custFNAScore: fnaScore,
                custFNAComplPercent: fnaCompletionPercentage,
            }
            onFnaSubmit(postBody)
        }
    })
    return (
        <Stack direction={isDesktop ? 'row' : 'column'}>
            {(isDesktop || activeStep !== 'result') && (
                <FormProvider {...form}>
                    <StyledForm
                        component="form"
                        onSubmit={analyzeSpendingHabit}
                        className="hide-scrollbars"
                    >
                        <RadioButtons
                            sx={{
                                p: 2,
                                gap: 0.5,
                            }}
                            divider
                            variant="light"
                            label="Monthly Income"
                            name="monthlyIncome"
                            options={arr}
                        />
                        <CurrencyInput
                            variant="light"
                            color="info"
                            label="Spends on Needs"
                            name="spendOnNeed"
                            tooltip="Needs includes Food, Clothing,  Rent, Bills, Tax, Travelling, Groceries"
                        />
                        <CurrencyInput
                            variant="light"
                            color="info"
                            label="Spends on Wants"
                            name="spendOnWant"
                            tooltip="Wants includes Luxury Items, Vacations, Outings, Gym membership, Gifts, Entertainment"
                        />
                        <CurrencyInput
                            variant="light"
                            color="info"
                            label="EMI Payments"
                            name="spendOnEmi"
                        />
                        <CurrencyInput
                            variant="light"
                            color="info"
                            label="Monthly Insurance Premiums"
                            name="spendOnInsurancePremiums"
                            tooltip="Only Term and Health Insurance Premium to be specified"
                        />
                        <CurrencyInput
                            variant="light"
                            color="info"
                            label="Life Cover"
                            name="spendOnLifeCover"
                        />
                        <Alert
                            sx={(theme) => ({
                                '.MuiAlert-message': {
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    flex: 1,
                                },
                            })}
                            icon={false}
                            variant="filled"
                            color="success"
                        >
                            <Typography component="span">
                                Total Spend Per Month
                            </Typography>
                            <Typography component="span">
                                {formatCurrency(totalSpendPerMonth)}
                            </Typography>
                        </Alert>
                        {showSpendValidation && (
                            <Alert sx={{ padding: '0px 5px' }} severity="error">
                                <Typography component="span">
                                    Spend cannot be Greater than Income
                                </Typography>
                            </Alert>
                        )}

                        <Stack className="button-container">
                            <Button type="submit" variant="contained">
                                ANALYZE SPENDING HABITS
                            </Button>
                        </Stack>
                    </StyledForm>
                </FormProvider>
            )}
            {(isDesktop || activeStep === 'result') && (
                <SpendingHabitResult result={result} />
            )}
        </Stack>
    )
}

const StyledForm = styled(FnaFormContainer)(({ theme }) => ({
    display: 'flex',
    flex: 1,
    flexDirection: 'column',
    gap: theme.spacing(2),
    padding: theme.spacing(2),
    // paddingBottom: theme.spacing(10),
    '.MuiTypography-root': {
        lineHeight: theme.spacing(3),
        // paddingBottom: '10px',
    },
    '.button-container': {
        marginTop: theme.spacing(4),
        '.submit-btn': {
            backgroundColor: theme.palette.common.primaryThemeLight,
            padding: '6px 16px',
        },
    },
    // height: 'calc(100vh - 50px)',
    // overflowY: 'auto',
    // display: 'flex',
    // flex: 1,
    // flexDirection: 'column',
    // gap: theme.spacing(2),
    // padding: theme.spacing(2),
}))
