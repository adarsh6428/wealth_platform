import { yupResolver } from '@hookform/resolvers/yup'
import { Button, Stack, styled } from '@mui/material'
import { FC, PropsWithChildren, useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useParams, useSearchParams } from 'react-router-dom'
import { CurrencyInput, RadioButtons } from 'src/components'
import { useViewPort } from 'src/hooks'
import { getPrefillData, useCountryContext, useFNAContext } from 'src/providers'
import { yup } from 'src/utilities'
import { useFna } from '../..'
import { FnaFormContainer } from '../FnaFormContainer'
import {
    DebtDiagnosisResult,
    IDebtDiagnosisResultProps,
} from './DebtDiagnosisResult'

interface Props {}

const monthlyIncome = [
    { label: 'Up to ₹25K', value: 12500 },
    { label: '₹25K to ₹50K', value: 37500 },
    { label: '₹50K to ₹1L', value: 75000 },
    { label: '₹1L to ₹2L', value: 150000 },
    { label: 'Above ₹2L', value: 300000 },
]

const totalSavings = [
    { label: 'Up to ₹1L', value: 50000 },
    { label: '₹1L to ₹5L', value: 300000 },
    { label: '₹5L to ₹10L', value: 750000 },
    { label: '₹10L to ₹20L', value: 1500000 },
    { label: 'Above ₹20L', value: 2650000 },
]
export const DebtDiagnosisForm: FC<PropsWithChildren<Props>> = () => {
    const { updateScoreForStep } = useFNAContext()
    const { stepName } = useParams()
    const [result, setResult] = useState<IDebtDiagnosisResultProps['result']>()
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
            PendingLoanRepayment: 0,
            monthlyEMI: 0,
            lifeCover: 0,
            totalSavings: 0,
        },
        resolver: yupResolver(
            yup.object({
                monthlyIncome: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
                PendingLoanRepayment: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(0, 'Required Field'),
                monthlyEMI: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(0, 'Required Field'),
                lifeCover: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(0, 'Required Field'),
                totalSavings: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
            })
        ),
    })
    const activeStep = searchParams?.get('DebtDiagnosisStep')
    const totalSpendPerMonth = 0

    useEffect(() => {
        if (fnaScoreDetail.length > 0) {
            const prefillData = getPrefillData(fnaScoreDetail, 'DD')
            if (
                prefillData !== undefined &&
                Object.keys(prefillData).length > 0
            ) {
                form.reset(prefillData)
            }
        }
    }, [fnaScoreDetail, form])

    const analyzeDebtDiagnosis = form.handleSubmit((data) => {
        const {
            monthlyIncome = 0,
            PendingLoanRepayment = 0,
            monthlyEMI = 0,
            lifeCover = 0,
            totalSavings = 0,
        } = data
        const income = monthlyIncome
        const emi = monthlyEMI
        const loan = PendingLoanRepayment
        const savings = totalSavings
        const EMILoad = (emi / income) * 100
        const debtBurden = (loan / savings) * 100
        const EMIScore =
            10 - Math.round(EMILoad / 10) < 0
                ? 0
                : 10 - Math.round(EMILoad / 10)
        const DebtScore =
            10 - Math.round(debtBurden / 10) < 0
                ? 0
                : 10 - Math.round(debtBurden / 10)
        const netDebtDiagnosisScore = EMIScore + DebtScore
        setSearchParams(
            {
                DebtDiagnosisStep: 'result',
            },
            { replace: true }
        )
        updateScoreForStep(stepName ?? '', netDebtDiagnosisScore)

        setResult({
            netDebtDiagnosisScore,
            EMILoad,
            debtBurden,
            income,
            emi,
            loan,
            savings,
        })
        const input = {
            monthlyIncome,
            PendingLoanRepayment,
            monthlyEMI,
            lifeCover,
            totalSavings,
        }
        const output = {
            score: netDebtDiagnosisScore,
            EMILoad,
            debtBurden,
            income,
            emi,
            loan,
            savings,
        }
        const postBody = {
            customerId: customerId ?? '',
            fnaId: 'DD',
            inputJson: JSON.stringify(input),
            outputJson: JSON.stringify(output),
            fNAScore: netDebtDiagnosisScore,
            custFNAScore: fnaScore,
            custFNAComplPercent: fnaCompletionPercentage,
        }
        onFnaSubmit(postBody)
    })
    return (
        <Stack direction={isDesktop ? 'row' : 'column'}>
            {(isDesktop || activeStep !== 'result') && (
                <FormProvider {...form}>
                    <StyledForm
                        component="form"
                        onSubmit={analyzeDebtDiagnosis}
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
                            options={monthlyIncome}
                        />

                        <CurrencyInput
                            variant="light"
                            color="info"
                            label="Pending Loan Repayment"
                            name="PendingLoanRepayment"
                        />
                        <CurrencyInput
                            variant="light"
                            color="info"
                            label="Monthly EMIs"
                            name="monthlyEMI"
                        />
                        <CurrencyInput
                            variant="light"
                            color="info"
                            label="Life Cover"
                            name="lifeCover"
                        />
                        <RadioButtons
                            sx={{
                                p: 2,
                                gap: 0.5,
                            }}
                            divider
                            variant="light"
                            label="Total Savings & Investments"
                            name="totalSavings"
                            options={totalSavings}
                        />
                        <Stack className="button-container">
                            <Button
                                type="submit"
                                variant="contained"
                                className="submit-btn"
                            >
                                DIAGNOSE DEBT SCORE
                            </Button>
                        </Stack>
                    </StyledForm>
                </FormProvider>
            )}
            {(isDesktop || activeStep === 'result') && (
                <DebtDiagnosisResult result={result} />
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
    '.button-container': {
        marginTop: theme.spacing(4),
        '.submit-btn': {
            backgroundColor: theme.palette.common.primaryThemeLight,
            padding: '6px 16px',
        },
    },
}))
