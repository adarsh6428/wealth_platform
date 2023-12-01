import { yupResolver } from '@hookform/resolvers/yup'
import { Button, Stack, styled } from '@mui/material'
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
    ILifeInsuranceResultProps,
    LifeInsuranceResult,
} from './LifeInsuranceResult'

interface Props {}

const annualIncome = [
    { label: 'Up to ₹5L', value: 300000 },
    { label: '₹5L to ₹10L', value: 750000 },
    { label: '₹10L to ₹15L', value: 1250000 },
    { label: '₹15L to ₹20L', value: 1750000 },
    { label: 'Above ₹20L', value: 2650000 },
]

const bankBalance = [
    { label: 'Up to ₹1L', value: 50000 },
    { label: '₹1L to ₹5L', value: 300000 },
    { label: '₹5L to ₹10L', value: 750000 },
    { label: '₹10L to ₹20L', value: 1500000 },
    { label: 'Above ₹20L', value: 2650000 },
]

export const LifeInsuranceForm: FC<PropsWithChildren<Props>> = () => {
    const { updateScoreForStep } = useFNAContext()
    const { stepName } = useParams()
    const [result, setResult] = useState<ILifeInsuranceResultProps['result']>()
    const { isDesktop } = useViewPort()
    const [searchParams, setSearchParams] = useSearchParams()
    const { onFnaSubmit } = useFna()
    const { customerId } = useParams()
    const { fnaScore, fnaCompletionPercentage, fnaScoreDetail } =
        useFNAContext()
    const { formatCurrency } = useCountryContext()
    const form = useForm({
        defaultValues: {
            annualIncome: 0,
            bankBalance: 0,
            PendingLoanRepayment: 0,
            lifeCover: 0,
            healthCover: 0,
            criticalIllnessCover: 0,
            accidentalCover: 0,
        },
        resolver: yupResolver(
            yup.object({
                annualIncome: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
                bankBalance: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
                PendingLoanRepayment: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(0, 'Required Field'),
                lifeCover: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(0, 'Required Field'),
                healthCover: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(0, 'Required Field'),
                criticalIllnessCover: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(0, 'Required Field'),
                accidentalCover: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(0, 'Required Field'),
            })
        ),
    })
    const activeStep = searchParams?.get('LifeInsuranceStep')
    useEffect(() => {
        if (fnaScoreDetail.length > 0) {
            const prefillData = getPrefillData(fnaScoreDetail, 'LI')
            if (
                prefillData !== undefined &&
                Object.keys(prefillData).length > 0
            ) {
                form.reset(prefillData)
            }
        }
    }, [fnaScoreDetail, form])
    const totalSpendPerMonth = 0
    const analyzeLifeInsurance = form.handleSubmit((data) => {
        const {
            annualIncome = 0,
            bankBalance = 0,
            PendingLoanRepayment = 0,
            lifeCover = 0,
            healthCover = 0,
            criticalIllnessCover = 0,
            accidentalCover = 0,
        } = data
        const income = annualIncome
        const LCIdeal = income * 15 + PendingLoanRepayment - bankBalance
        const healthIdeal = income * 0.5
        const CIIdeal = LCIdeal / 5
        const AccidentalCoverIdeal = LCIdeal / 2
        const LCCurrent = lifeCover
        const healthCurrent = healthCover
        const CICurrent = criticalIllnessCover
        const AccidentalCoverCurrent = accidentalCover
        const netLifeCoverScore = Math.round(
            10 - Math.abs(LCIdeal - LCCurrent) / LCCurrent < 0
                ? 0
                : 10 - Math.abs(LCIdeal - LCCurrent) / LCCurrent
        )
        const netHeathScore = Math.round(
            10 - Math.abs(healthIdeal - healthCurrent) / healthCurrent < 0
                ? 0
                : 10 - Math.abs(healthIdeal - healthCurrent) / healthCurrent
        )
        const netLifeInsuranceScore = netLifeCoverScore + netHeathScore
        setSearchParams(
            {
                LifeInsuranceStep: 'result',
            },
            { replace: true }
        )
        updateScoreForStep(stepName ?? '', netLifeInsuranceScore)
        setResult({
            income,
            LCIdeal,
            LCCurrent,
            healthIdeal,
            healthCurrent,
            CIIdeal,
            CICurrent,
            AccidentalCoverIdeal,
            AccidentalCoverCurrent,
            netLifeInsuranceScore,
        })
        const input = {
            annualIncome,
            bankBalance,
            PendingLoanRepayment,
            lifeCover,
            healthCover,
            criticalIllnessCover,
            accidentalCover,
        }
        const output = {
            score: netLifeInsuranceScore,
            income,
            LCIdeal,
            LCCurrent,
            healthIdeal,
            healthCurrent,
            CIIdeal,
            CICurrent,
            AccidentalCoverIdeal,
            AccidentalCoverCurrent,
        }
        const postBody = {
            customerId: customerId ?? '',
            fnaId: 'LI',
            inputJson: JSON.stringify(input),
            outputJson: JSON.stringify(output),
            fNAScore: netLifeInsuranceScore,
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
                        onSubmit={analyzeLifeInsurance}
                        className="hide-scrollbars"
                    >
                        <RadioButtons
                            sx={{
                                p: 2,
                                gap: 0.5,
                            }}
                            divider
                            variant="light"
                            label="Annual Income"
                            name="annualIncome"
                            options={annualIncome}
                        />
                        <RadioButtons
                            sx={{
                                p: 2,
                                gap: 0.5,
                            }}
                            divider
                            variant="light"
                            label="Bank Balance + FD"
                            name="bankBalance"
                            options={bankBalance}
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
                            label="Life Cover"
                            name="lifeCover"
                        />
                        <CurrencyInput
                            variant="light"
                            color="info"
                            label="Health Cover"
                            name="healthCover"
                        />
                        <CurrencyInput
                            variant="light"
                            color="info"
                            label="Critical Illness Cover"
                            name="criticalIllnessCover"
                        />
                        <CurrencyInput
                            variant="light"
                            color="info"
                            label="Accidental Cover"
                            name="accidentalCover"
                        />
                        <Stack className="button-container">
                            <Button
                                type="submit"
                                variant="contained"
                                className="submit-btn"
                            >
                                CALCULATE RIGHT COVER AMOUNT
                            </Button>
                        </Stack>
                    </StyledForm>
                </FormProvider>
            )}
            {(isDesktop || activeStep === 'result') && (
                <LifeInsuranceResult result={result} />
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
