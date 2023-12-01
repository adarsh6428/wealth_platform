import { yupResolver } from '@hookform/resolvers/yup'
import { Button, Stack, styled } from '@mui/material'
import { differenceInYears } from 'date-fns'
import { FC, PropsWithChildren, useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useParams, useSearchParams } from 'react-router-dom'
import { DateInput, RadioButtons } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    getAgeScore,
    getPrefillData,
    getTotalScore,
    useAddClientContext,
    useCountryContext,
    useFNAContext,
} from 'src/providers'
import { yup } from 'src/utilities'
import { FnaFormContainer } from '..'
import { useFna } from '../..'
import {
    FinancialAppetiteResult,
    IFinancialAppetiteResultProps,
} from './financialAppetiteResult'

interface Props {}
const financialDependentsOptions = [
    {
        label: 'No Dependents',
        value: 40,
    },
    {
        label: '1-2',
        value: 30,
    },
    {
        label: '3-4',
        value: 20,
    },
    {
        label: 'More than 4',
        value: 10,
    },
]
const financialStabilityOptions = [
    { label: 'Very Unstable', value: 10 },
    { label: 'Unstable', value: 20 },
    { label: 'Somewhat Stable', value: 30 },
    { label: 'Stable', value: 40 },
    { label: 'Very Stable', value: 50 },
]

const emiAgainstIncomeOptions = [
    { label: 'None', value: 50 },
    { label: 'Less than 10%', value: 40 },
    { label: '10% to 20%', value: 30 },
    { label: '20% to `30%', value: 20 },
    { label: 'More than 30%', value: 10 },
]

const ownedStockOptions = [
    { label: 'Buy More', value: 40 },
    { label: 'Hold onto the investment', value: 30 },
    { label: 'Sell a Portion', value: 20 },
    { label: 'Sell all investment', value: 10 },
]

const expectedInvestmentHorizonOptions = [
    { label: 'Less than 1 year', value: 10 },
    { label: '1 to 3 years', value: 20 },
    { label: '3 to 7 years', value: 30 },
    { label: '7 to 10 years', value: 40 },
    { label: 'More than 10 years', value: 50 },
]

const riskOnReturnsOptions = [
    { label: 'Strongly Disagree', value: 10 },
    { label: 'Disagree', value: 20 },
    { label: 'Neutral', value: 30 },
    { label: 'Agree', value: 40 },
    { label: 'Strongly Agree', value: 50 },
]

const locationOfMaxMoney = [
    { label: 'Savings and FDs', value: 10 },
    { label: 'Bonds', value: 20 },
    { label: 'Equities or  MFs', value: 40 },
    { label: 'Real Estate', value: 30 },
]

export const FinancialAppetiteForm: FC<PropsWithChildren<Props>> = () => {
    const { stepName } = useParams()
    const { updateScoreForStep } = useFNAContext()

    const { isDesktop } = useViewPort()
    const [searchParams, setSearchParams] = useSearchParams()
    const { formatCurrency } = useCountryContext()
    const { clientData } = useAddClientContext()
    const { onFnaSubmit } = useFna()
    const { customerId } = useParams()
    const { fnaScore, fnaCompletionPercentage, fnaScoreDetail } =
        useFNAContext()
    const [financialAppetiteResult, setFinancialAppetiteResult] =
        useState<IFinancialAppetiteResultProps['result']>()

    const form = useForm({
        defaultValues: {
            dob: clientData?.dob,
            financialDependents: 0,
            incomeStability: 0,
            emiAgainstIncome: 0,
            ownedStockScenario: 0,
            expectedInvestmentHorizon: 0,
            riskOnReturns: 0,
            locationOfMaxMoney: 0,
        },
        resolver: yupResolver(
            yup.object({
                dob: yup.date().required('Required Field'),

                financialDependents: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
                incomeStability: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
                emiAgainstIncome: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
                ownedStockScenario: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
                expectedInvestmentHorizon: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
                riskOnReturns: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
                locationOfMaxMoney: yup
                    .number()
                    .transform((value) => (Number.isNaN(value) ? 0 : value))
                    .min(1, 'Required Field'),
            })
        ),
    })
    useEffect(() => {
        if (fnaScoreDetail.length > 0) {
            const prefillData = getPrefillData(fnaScoreDetail, 'FA')
            if (
                prefillData !== undefined &&
                Object.keys(prefillData).length > 0
            ) {
                form.reset(prefillData)
            }
        }
    }, [fnaScoreDetail, form])
    const activeStep = searchParams?.get('FinancialAppetiteStep')
    const onFinancialAppetiteSubmit = form.handleSubmit((values) => {
        const {
            dob,
            financialDependents = 0,
            incomeStability = 0,
            emiAgainstIncome = 0,
            ownedStockScenario = 0,
            expectedInvestmentHorizon = 0,
            riskOnReturns = 0,
            locationOfMaxMoney = 0,
        } = values
        setSearchParams(
            {
                FinancialAppetiteStep: 'result',
            },
            { replace: true }
        )
        const clientAge = differenceInYears(new Date(), values.dob)
        const { dobScoreValue } = getAgeScore(clientAge)

        const netScore =
            financialDependents +
            incomeStability +
            emiAgainstIncome +
            ownedStockScenario +
            expectedInvestmentHorizon +
            riskOnReturns +
            locationOfMaxMoney
        const totalScore = netScore + dobScoreValue
        const {
            finalScore,
            categoryType,
            categoryTypeCode,
            equity,
            fixIncome,
        } = getTotalScore(totalScore)
        updateScoreForStep(stepName ?? '', finalScore)

        setFinancialAppetiteResult({
            totalScore,
            finalScore,
            categoryType,
            equity,
            fixIncome,
        })
        const input = {
            dob,
            financialDependents,
            incomeStability,
            emiAgainstIncome,
            ownedStockScenario,
            expectedInvestmentHorizon,
            riskOnReturns,
            locationOfMaxMoney,
        }
        const output = {
            score: finalScore,
            totalScore,
            riskProfile: categoryTypeCode,
            equity,
            fixIncome,
        }
        const postBody = {
            customerId: customerId ?? '',
            fnaId: 'FA',
            inputJson: JSON.stringify(input),
            outputJson: JSON.stringify(output),
            fNAScore: finalScore,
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
                        className="hide-scrollbars"
                        onSubmit={onFinancialAppetiteSubmit}
                    >
                        <DateInput
                            variant="light"
                            name="dob"
                            label="Date of Birth"
                        />

                        <RadioButtons
                            sx={{
                                p: 2,
                                gap: 0.5,
                            }}
                            divider
                            variant="light"
                            label="Financial Dependents"
                            name="financialDependents"
                            options={financialDependentsOptions}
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
                            options={financialStabilityOptions}
                        />
                        <RadioButtons
                            sx={{
                                p: 2,
                                gap: 0.5,
                            }}
                            divider
                            variant="light"
                            label="% of EMIs Against Monthly Income"
                            name="emiAgainstIncome"
                            options={emiAgainstIncomeOptions}
                        />
                        <RadioButtons
                            sx={{
                                p: 2,
                                gap: 0.5,
                            }}
                            divider
                            variant="light"
                            label="Owned stock looses 30% in 3 months.."
                            name="ownedStockScenario"
                            options={ownedStockOptions}
                        />
                        <RadioButtons
                            sx={{
                                p: 2,
                                gap: 0.5,
                            }}
                            divider
                            variant="light"
                            label="Expected Investment Horizon"
                            name="expectedInvestmentHorizon"
                            options={expectedInvestmentHorizonOptions}
                        />
                        <RadioButtons
                            sx={{
                                p: 2,
                                gap: 0.5,
                            }}
                            divider
                            variant="light"
                            label="Willing to take on high risk to get high returns?"
                            name="riskOnReturns"
                            options={riskOnReturnsOptions}
                        />
                        <RadioButtons
                            sx={{
                                p: 2,
                                gap: 0.5,
                            }}
                            divider
                            variant="light"
                            label="Location of maximum money in current portfolio "
                            name="locationOfMaxMoney"
                            options={locationOfMaxMoney}
                        />

                        <Stack className="button-container">
                            <Button
                                type="submit"
                                variant="contained"
                                className="submit-btn"
                            >
                                CHECK FINANCIAL APPETITE
                            </Button>
                        </Stack>
                    </StyledForm>
                </FormProvider>
            )}
            {(isDesktop || activeStep === 'result') && (
                <FinancialAppetiteResult result={financialAppetiteResult} />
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
    // paddingBottom: theme.spacing(10),
    // [theme.breakpoints.up('md')]: {
    //     borderLeft: `1px solid ${theme.palette.divider}`,
    // },
}))
