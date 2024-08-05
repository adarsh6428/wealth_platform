import {
    Box,
    Card,
    Container,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DoughnutProgress, Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    useCountryContext,
    useCustomerContext,
    useFnaGoalContext,
} from 'src/providers'
import { Nullable } from 'src/utilities'
import { getFnaScoreColor } from '../helper'
import { DueDateComponent } from './DueDateComponent'
import { AnalysisFuturePlanning } from './GoalsPlanning'
import { KnowMoreDialog } from './KnowMoreDialog'

interface IKnowMoreProps {
    id: string
    title: string
    subtitle: string
    current: number
    ideal: number
    gap: number
}

export const FinancialAnalysis = () => {
    const { isMobile } = useViewPort()
    const { customerData } = useCustomerContext()
    const navigate = useNavigate()
    const { allFna, retirementData, isFNAExpired, formattedExpiryDate } =
        useFnaGoalContext()
    const [knowMoreProps, setKnowMoreProps] =
        useState<Nullable<IKnowMoreProps>>(null)
    if (!allFna?.output) return
    const {
        score,
        output: { backupSavings, lifeProtection, medical },
    } = allFna
    const actualRetirementGap =
        (retirementData?.formValues?.corpus ?? 0) -
        (retirementData?.formValues?.saved ?? 0)
    const retirementGapToDisplay =
        actualRetirementGap < 0 ? 0 : actualRetirementGap
    const fnaAnalysis = [
        {
            id: 'backupSavings',
            title: 'Backup Savings',
            current: backupSavings?.current ?? 0,
            ideal: backupSavings?.recommended ?? 0,
            gap: backupSavings?.gap < 0 ? 0 : backupSavings?.gap ?? 0,
            subtitle: 'Financial safety for unexpected moments.',
        },
        {
            id: 'medical',
            title: 'Medical Emergency',
            current: medical?.current ?? 0,
            ideal: medical?.recommended ?? 0,
            gap: medical?.gap < 0 ? 0 : medical?.gap ?? 0,
            subtitle: 'Wellness coverage for peace of mind.',
        },
        {
            id: 'lifeProtection',
            title: 'Life Protection',
            current: lifeProtection?.current ?? 0,
            ideal: lifeProtection?.recommended ?? 0,
            gap: lifeProtection?.gap < 0 ? 0 : lifeProtection?.gap ?? 0,
            subtitle: "Family income protection for life's uncertainties.",
        },
        {
            id: 'retirement',
            title: 'Retirement Fund',
            current: retirementData?.formValues?.saved ?? 0,
            ideal: retirementData?.formValues?.corpus ?? 0,
            gap: retirementGapToDisplay,
            subtitle: 'Savings for a secure retirement.',
        },
    ]
    return (
        <Container disableGutters={isMobile} sx={{ height: '100dvh' }}>
            <Header
                options={{
                    text: {
                        title: 'Financial Profile Assesment',
                        subtitle: customerData?.fullName,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            {isFNAExpired && (
                <Typography
                    bgcolor="common.darkRed"
                    p={1.5}
                    textAlign="center"
                    variant="body1"
                >
                    {formattedExpiryDate}
                </Typography>
            )}
            <FNAScore score={score} />
            <Container>
                <KnowMoreDialog
                    open={!!knowMoreProps}
                    onClose={() => setKnowMoreProps(null)}
                    {...knowMoreProps}
                />
                <Stack py={2} gap={4}>
                    <Stack gap={2}>
                        <Typography variant="h4">Foundational Goals</Typography>
                        {/* <FinancialStabilityCard score={score} />{' '} */}
                        {fnaAnalysis.map((fna, index) => (
                            <FinancialAnalysisCard
                                key={fna.title}
                                index={index + 1}
                                onBtnClick={() => setKnowMoreProps(fna)}
                                {...fna}
                            />
                        ))}
                    </Stack>
                    <Divider />
                    <AnalysisFuturePlanning />
                </Stack>
            </Container>
        </Container>
    )
}

const FNAScore = ({ score }: { score: number }) => {
    const color = getFnaScoreColor(score)
    return (
        <Stack
            justifyContent="space-between"
            direction="row"
            sx={{
                borderBottom: 1,
                borderColor: color,
                px: 2,
                py: 1.5,
                bgcolor: 'background.paper',
            }}
        >
            <Typography variant="h6" alignSelf="center">
                FNA Score
            </Typography>
            <Typography variant="body2">
                <Typography
                    component="span"
                    variant="h4"
                    sx={{
                        color,
                    }}
                >
                    {score}
                </Typography>{' '}
                / 10
            </Typography>
        </Stack>
    )
}
const FinancialStabilityCard = ({ score }: { score: number }) => {
    const color = getFnaScoreColor(score)
    return (
        <Card sx={{ borderRadius: 4, border: 1, borderColor: color, p: 2 }}>
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, auto)',
                    gap: 2,
                }}
            >
                <Typography variant="h6" fontSize={18} alignSelf="center">
                    Financial Stability Score
                </Typography>
                <Typography variant="body1">
                    <Typography
                        component="span"
                        sx={{
                            fontSize: 36,
                            fontWeight: 900,
                            color,
                        }}
                    >
                        {score}
                    </Typography>{' '}
                    / 10
                </Typography>

                <Typography color="common.lightgrey" variant="body2">
                    Savings and financial dependents at severe risk!
                </Typography>
            </Box>
        </Card>
    )
}

interface IFinancialAnalysisCard {
    index: number
    title: string
    subtitle: string
    current: number
    ideal: number
    gap: number
    id: string
    onBtnClick: () => void
}

const FinancialAnalysisCard = ({
    id,
    index,
    title,
    subtitle,
    current,
    ideal,
    gap,
    onBtnClick,
}: IFinancialAnalysisCard) => {
    const navigate = useNavigate()
    const { formatCurrency } = useCountryContext()
    const { customerData } = useCustomerContext()
    const value = !current ? 0 : Math.trunc((current / ideal) * 100)
    const getColor = () => {
        switch (true) {
            case value < 50:
                return 'error.main'
            case value < 75:
                return 'error.dark'
            case value >= 75:
                return 'common.lightGreen'
            default:
                return 'error.main'
        }
    }
    const color = getColor()

    return (
        <Card sx={{ borderRadius: 4 }}>
            <Stack>
                <Stack p={2} gap={1}>
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        gap={6}
                    >
                        <Stack gap={0.5}>
                            <Typography variant="h5">
                                {index}. {title}
                            </Typography>
                            <Typography
                                color="common.lightgrey"
                                variant="caption"
                            >
                                {subtitle}
                            </Typography>
                        </Stack>
                        <IconButton onClick={onBtnClick}>
                            <DoughnutProgress
                                value={value}
                                variant="secondary"
                                aria-label="progressBar"
                            />
                        </IconButton>
                    </Stack>
                    <Stack direction="row" justifyContent="flex-end" gap={1}>
                        {!!current && (
                            <Stack
                                gap={0.5}
                                direction="row"
                                alignItems="center"
                            >
                                <Box
                                    sx={{
                                        height: 10,
                                        width: 10,
                                        bgcolor: color,
                                        borderRadius: '50%',
                                    }}
                                />
                                <Typography variant="caption">
                                    {value >= 100
                                        ? 'All covered'
                                        : formatCurrency(current, {
                                              notation: 'compact',
                                          })}
                                </Typography>
                            </Stack>
                        )}
                        {value < 100 && (
                            <Stack
                                gap={0.5}
                                direction="row"
                                alignItems="center"
                            >
                                <Box
                                    sx={{
                                        height: 10,
                                        width: 10,
                                        bgcolor: !current
                                            ? color
                                            : 'primary.dark',
                                        borderRadius: '50%',
                                    }}
                                />
                                <Typography variant="caption">
                                    {formatCurrency(gap, {
                                        notation: 'compact',
                                    })}{' '}
                                    Gap
                                </Typography>
                            </Stack>
                        )}
                    </Stack>
                </Stack>
                <Stack
                    pb={1}
                    px={1}
                    direction="row"
                    justifyContent="space-between"
                >
                    <Stack direction="row" gap={1} alignItems="center">
                        {id === 'backupSavings' ? (
                            <Typography px={1} variant="body2" color="grey.400">
                                {value >= 75
                                    ? 'Adequately covered'
                                    : 'Inadequate'}
                            </Typography>
                        ) : (
                            <DueDateComponent id={id} />
                        )}
                    </Stack>
                    <IconButton
                        onClick={() => {
                            if (id === 'lifeProtection') {
                                navigate(
                                    `/${customerData?.customerId}/life-insurance`
                                )
                            } else if (id === 'medical') {
                                navigate(
                                    `/${customerData?.customerId}/health-insurance/INDM`
                                )
                            } else onBtnClick()
                        }}
                        aria-label="arrow_circle"
                    >
                        <Box
                            component="img"
                            src="/assets/icons/arrow_circle_right.svg"
                            alt="arrow_circle_right"
                        />
                    </IconButton>
                </Stack>
            </Stack>
        </Card>
    )
}
