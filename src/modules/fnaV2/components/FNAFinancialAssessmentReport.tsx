import { LoadingButton } from '@mui/lab'
import {
    Box,
    Card,
    Container,
    Divider,
    LinearProgress,
    Stack,
    Typography,
} from '@mui/material'
import { Fragment, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ButtonContainer, Header, Riskometer } from 'src/components'
import { useCustomerContext } from 'src/providers'
import { useFnaGoalContext } from 'src/providers/fnaV2'
import { ERiskProfileCode, RiskProfileObj } from '../constants'
import { getRiskProfileAngle } from '../helper'
import { FNAReportCard } from './FNAReportCard'
import { FnaReport } from './FnaReportPdf'
import { useFnaReport } from './FnaReportPdf/useFnaReport'

export const FNAFinancialAssessmentReport = () => {
    const { customerData } = useCustomerContext()
    const { allFna, retirementData, getClientFna } = useFnaGoalContext()
    const navigate = useNavigate()
    const { handleGeneratePDF, isGeneratingPdf, refs } = useFnaReport()
    const [isDownloadSelected, setIsDownloadSelected] = useState(false)

    const input = allFna?.input
    const output = allFna?.output

    const backupSavings = output?.backupSavings
    const lifeProtection = output?.lifeProtection
    const medical = output?.medical
    const riskProfile =
        output?.riskProfile ?? ERiskProfileCode.moderatelyConservative

    const monthlySpend =
        Number(input?.formValues?.monthlyBills ?? 0) +
        Number(input?.formValues?.monthlyRent ?? 0) +
        Number(input?.formValues?.investmentPerMonth ?? 0) +
        Number(input?.formValues?.monthlyExpenses ?? 0)
    const spendPercent =
        (monthlySpend / (input?.formValues?.monthlyIncome ?? 1)) * 100
    const incomeBreakdown = Math.trunc(spendPercent > 100 ? 100 : spendPercent)

    const actualRetirementGap =
        (retirementData?.formValues?.corpus ?? 0) -
        (retirementData?.formValues?.saved ?? 0)
    const retirementGapToDisplay =
        actualRetirementGap < 0 ? 0 : actualRetirementGap
    return (
        <>
            <FnaReport refs={refs} isGeneratingPdf={isGeneratingPdf} />
            <Container sx={{ px: 0 }}>
                <Stack minHeight="100dvh">
                    <Header
                        options={{
                            text: {
                                title: 'Financial Profile Assessment',
                                subtitle: customerData?.fullName,
                            },
                            iconAction: {
                                primary: () => navigate(-1),
                            },
                        }}
                    />
                    <Stack p={2}>
                        <Stack gap={2} mb={3}>
                            <Typography
                                textTransform="uppercase"
                                variant="body2"
                                fontWeight={700}
                            >
                                Money Basics
                            </Typography>
                            <IncomeBreakdown value={incomeBreakdown} />
                            <FNAReportCard
                                title="Backup Savings"
                                current={backupSavings?.current ?? 0}
                                ideal={backupSavings?.recommended ?? 0}
                                gap={
                                    (backupSavings?.gap ?? 0) < 0
                                        ? 0
                                        : backupSavings?.gap ?? 0
                                }
                            />
                            <FNAReportCard
                                title="Retirement Fund"
                                current={retirementData?.formValues?.saved ?? 0}
                                ideal={retirementData?.formValues?.corpus ?? 0}
                                gap={retirementGapToDisplay}
                            />
                        </Stack>
                        <Stack gap={2} mb={3}>
                            <Typography
                                textTransform="uppercase"
                                variant="body2"
                                fontWeight={700}
                            >
                                Insurance coverage check
                            </Typography>
                            <FNAReportCard
                                title="Life Protection"
                                current={lifeProtection?.current ?? 0}
                                ideal={lifeProtection?.recommended ?? 0}
                                gap={
                                    (lifeProtection?.gap ?? 0) < 0
                                        ? 0
                                        : lifeProtection?.gap ?? 0
                                }
                            />
                            <FNAReportCard
                                title="Medical Emergency Shield"
                                current={medical?.current ?? 0}
                                ideal={medical?.recommended ?? 0}
                                gap={
                                    (medical?.gap ?? 0) < 0
                                        ? 0
                                        : medical?.gap ?? 0
                                }
                            />
                        </Stack>
                        <Stack gap={2} mb={3}>
                            <Typography
                                textTransform="uppercase"
                                variant="body2"
                                fontWeight={700}
                            >
                                Investment Risk Profile
                            </Typography>
                            <Card sx={{ borderRadius: 4, p: 2 }}>
                                <Riskometer
                                    mapScoreAngle={getRiskProfileAngle(
                                        riskProfile
                                    )}
                                />
                                <Typography
                                    mt={1}
                                    mx={2}
                                    variant="body1"
                                    textAlign="center"
                                >
                                    Your risk profile is{' '}
                                    <b>{RiskProfileObj[riskProfile] ?? ''}.</b>
                                </Typography>
                            </Card>
                            <AssetAllocation equity={60} debt={40} />
                        </Stack>
                    </Stack>
                    <ButtonContainer sx={{ zIndex: 10 }}>
                        <LoadingButton
                            disabled={getClientFna?.isLoading}
                            loading={isDownloadSelected && isGeneratingPdf}
                            variant="outlined"
                            fullWidth
                            onClick={() => {
                                setIsDownloadSelected(true)
                                handleGeneratePDF(true)
                            }}
                        >
                            Download
                        </LoadingButton>
                        <LoadingButton
                            disabled={getClientFna?.isLoading}
                            loading={!isDownloadSelected && isGeneratingPdf}
                            variant="contained"
                            fullWidth
                            onClick={() => {
                                setIsDownloadSelected(false)
                                handleGeneratePDF(false)
                            }}
                        >
                            Share
                        </LoadingButton>
                    </ButtonContainer>
                </Stack>
            </Container>
        </>
    )
}

interface IIncomeBreakdownProps {
    value: number
}

const IncomeBreakdown = ({ value }: IIncomeBreakdownProps) => (
    <Card sx={{ borderRadius: 4 }}>
        <Stack p={2} gap={2}>
            <Typography variant="h6" fontSize={18}>
                Income Breakdown
            </Typography>
            <LinearProgress
                sx={{ height: 10, bgcolor: 'primary.dark' }}
                color="info"
                variant="determinate"
                value={value}
            />
            <Stack direction="row" justifyContent="space-between">
                <Stack direction="row" gap={2} alignItems="center" flex={1}>
                    <Box
                        sx={{
                            height: 10,
                            width: 10,
                            bgcolor: 'info.light',
                            borderRadius: '50%',
                        }}
                    />

                    <Typography variant="body2" textTransform="capitalize">
                        Spends ({value}%)
                    </Typography>
                </Stack>
                <Stack direction="row" gap={2} alignItems="center" flex={1}>
                    <Box
                        sx={{
                            height: 10,
                            width: 10,
                            bgcolor: 'primary.dark',
                            borderRadius: '50%',
                        }}
                    />

                    <Typography variant="body2" textTransform="capitalize">
                        Savings ({100 - value}%)
                    </Typography>
                </Stack>
            </Stack>
        </Stack>
    </Card>
)

interface IAssetAllocation {
    equity: number
    debt: number
}

export const AssetAllocation = ({ equity, debt }: IAssetAllocation) => {
    const data = [
        { label: 'Equity', value: equity },
        { label: 'Debt', value: debt },
    ]
    return (
        <Card sx={{ borderRadius: 4, flex: 1 }}>
            <Stack gap={2} p={2}>
                <Typography variant="h6" fontSize={18}>
                    Recommended Asset Allocation
                </Typography>
                {data.map(({ label, value }, index) => (
                    <Fragment key={label}>
                        {index !== 0 && <Divider />}
                        <Stack
                            key={label}
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                        >
                            <Typography
                                variant="body2"
                                textTransform="capitalize"
                            >
                                {label}
                            </Typography>
                            <Typography variant="body2" fontWeight="bold">
                                {value}%
                            </Typography>
                        </Stack>
                    </Fragment>
                ))}
            </Stack>
        </Card>
    )
}
