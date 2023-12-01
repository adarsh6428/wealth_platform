import { yupResolver } from '@hookform/resolvers/yup'
import { Button, Stack, styled } from '@mui/material'
import { FC, PropsWithChildren, useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useParams, useSearchParams } from 'react-router-dom'
import { RadioButtons } from 'src/components'
import { useViewPort } from 'src/hooks'
import { getPrefillData, useFNAContext } from 'src/providers'
import { yup } from 'src/utilities'
import { EmergencyFundResult, IEmergencyFundResultProps } from '.'
import { FnaFormContainer } from '..'
import { useFna } from '../..'

interface Props {}
const monthlyIncome = [
    { label: 'Up to ₹25K', value: 12500 },
    { label: '₹25K to ₹50K', value: 37500 },
    { label: '₹50K to ₹1L', value: 75000 },
    { label: '₹1L to ₹2L', value: 150000 },
    { label: 'Above ₹2L', value: 300000 },
]
const monthlySpend = [
    { label: 'Up to ₹25K', value: 12500 },
    { label: '₹25K to ₹50K', value: 37500 },
    { label: '₹50K to ₹1L', value: 75000 },
    { label: '₹1L to ₹2L', value: 150000 },
    { label: 'Above ₹1L', value: 300000 },
]
const bankBalance = [
    { label: 'Up to ₹1L', value: 50000 },
    { label: '₹1L to ₹5L', value: 300000 },
    { label: '₹5L to ₹10L', value: 750000 },
    { label: '₹10L to ₹20L', value: 1500000 },
    { label: 'Above ₹20L', value: 2650000 },
]
const stability = [
    { label: 'Very Unstable', value: 1 },
    { label: 'Unstable', value: 2 },
    { label: 'Somewhat Stable', value: 3 },
    { label: 'Stable', value: 4 },
    { label: 'Very Stable', value: 5 },
]

export const EmergencyFundForm: FC<PropsWithChildren<Props>> = () => {
    const { updateScoreForStep } = useFNAContext()
    const { stepName } = useParams()
    const [result, setResult] = useState<IEmergencyFundResultProps['result']>()
    const [searchParams, setSearchParams] = useSearchParams()
    const { onFnaSubmit } = useFna()
    const { customerId } = useParams()
    const { fnaScore, fnaCompletionPercentage, fnaScoreDetail } =
        useFNAContext()

    const form = useForm({
        defaultValues: {
            monthlyIncome: 0,
            monthlySpend: 0,
            bankBalance: 0,
            incomeStability: 0,
        },
        resolver: yupResolver(
            yup.object({
                monthlyIncome: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
                monthlySpend: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
                bankBalance: yup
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

    useEffect(() => {
        if (fnaScoreDetail.length > 0) {
            const prefillData = getPrefillData(fnaScoreDetail, 'EF')
            if (
                prefillData !== undefined &&
                Object.keys(prefillData).length > 0
            ) {
                form.reset(prefillData)
            }
        }
    }, [fnaScoreDetail, form])

    const getLabelforCurrent = (currentValue: number) => {
        const found = bankBalance.find((item) => item.value === currentValue)
        return found?.label
    }
    const activeStep = searchParams?.get('EmergencyFundStep')
    const analyzeEmergencyFund = form.handleSubmit((data) => {
        const {
            monthlyIncome = 0,
            monthlySpend = 0,
            bankBalance = 0,
            incomeStability = 0,
        } = data
        let multiplier = 0
        switch (incomeStability) {
            case 1:
            case 2:
                multiplier = 12
                break
            case 3:
                multiplier = 9
                break
            case 4:
                multiplier = 6
                break
            case 5:
                multiplier = 3
                break
            default:
                break
        }
        const ideal = multiplier * monthlySpend
        const gap = ideal - bankBalance < 0 ? 0 : ideal - bankBalance
        const netEmergencyFundScore =
            20 - Math.abs(Math.round((gap / ideal / 5) * 100)) < 0
                ? 0
                : 20 - Math.abs(Math.round((gap / ideal / 5) * 100))
        const current = bankBalance
        const label = getLabelforCurrent(current)
        const currentLabel = typeof label === 'string' ? label : ''
        const total = monthlyIncome + monthlySpend + bankBalance
        const income = (monthlyIncome * 100) / total
        const spend = (monthlySpend * 100) / total
        const savings = (bankBalance * 100) / total
        setSearchParams(
            {
                EmergencyFundStep: 'result',
            },
            { replace: true }
        )
        updateScoreForStep(stepName ?? '', netEmergencyFundScore)
        setResult({
            ideal,
            gap,
            netEmergencyFundScore,
            current,
            currentLabel,
            income,
            spend,
            savings,
        })
        const input = {
            monthlyIncome,
            monthlySpend,
            bankBalance,
            incomeStability,
        }
        const output = {
            score: netEmergencyFundScore,
            ideal,
            gap,
            income,
            spend,
            savings,
        }
        const postBody = {
            customerId: customerId ?? '',
            fnaId: 'EF',
            inputJson: JSON.stringify(input),
            outputJson: JSON.stringify(output),
            fNAScore: netEmergencyFundScore,
            custFNAScore: fnaScore,
            custFNAComplPercent: fnaCompletionPercentage,
        }
        onFnaSubmit(postBody)
    })
    const { isDesktop } = useViewPort()
    return (
        <Stack direction={isDesktop ? 'row' : 'column'}>
            {(isDesktop || activeStep !== 'result') && (
                <FormProvider {...form}>
                    <StyledForm
                        component="form"
                        onSubmit={analyzeEmergencyFund}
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
                        <RadioButtons
                            sx={{
                                p: 2,
                                gap: 0.5,
                            }}
                            divider
                            variant="light"
                            label="Monthly Spend"
                            name="monthlySpend"
                            options={monthlySpend}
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
                        <RadioButtons
                            sx={{
                                p: 2,
                                gap: 0.5,
                            }}
                            divider
                            variant="light"
                            label="Income Stability"
                            name="incomeStability"
                            options={stability}
                        />

                        <Stack className="button-container">
                            <Button
                                type="submit"
                                variant="contained"
                                className="submit-btn"
                            >
                                CHECK NEED FOR EMERGENCY FUND
                            </Button>
                        </Stack>
                    </StyledForm>
                </FormProvider>
            )}
            {(isDesktop || activeStep === 'result') && (
                <EmergencyFundResult result={result} />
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
