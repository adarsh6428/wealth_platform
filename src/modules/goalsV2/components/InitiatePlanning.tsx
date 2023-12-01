import { Add, ModeEdit, MoreVert, StarOutline } from '@mui/icons-material'
import {
    Box,
    Card,
    CardContent,
    Container,
    Grid,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { useCountryContext } from 'src/providers'
import { EGoalSteps, useGoalsContext } from 'src/providers/goalsV2'
import { GoalsSchema, LifeStageOptions } from '../goals.constants'
import { Risks } from '../risks.constants'
import { LifeStageChangeDialog } from './LifeStageChangeDialog'
import { NextButton } from './NextButton'
import { RiskComponent } from './RiskComponent'

export const InitiatePlanning = () => {
    const [openLifeStageDialog, setOpenLifeStageDialog] =
        useState<boolean>(false)
    const { customerId } = useParams()
    const { isDesktop } = useViewPort()
    const { formatCurrency } = useCountryContext()
    const {
        selectedLifeStage,
        selectedRiskProfile,
        setActiveStep,
        selectedGoalValues,
        goalsCalculatedResult,
        setIsReadyToInitiate,
    } = useGoalsContext()
    const lifeStage = useMemo(
        () => LifeStageOptions.find(({ value }) => value === selectedLifeStage),
        [selectedLifeStage]
    )
    const riskProfile = useMemo(
        () => Risks.find(({ value }) => value === selectedRiskProfile),
        [selectedRiskProfile]
    )
    const totalMonthlyInvestment = useMemo(
        () =>
            Object.values(goalsCalculatedResult ?? {}).reduce(
                (acc, { monthlyInvestment }) => acc + monthlyInvestment,
                0
            ),
        [goalsCalculatedResult]
    )
    const handleEdit = (step: EGoalSteps) => {
        setIsReadyToInitiate(false)
        setActiveStep(step)
    }
    const navigate = useNavigate()
    const handleToggleLifeSageDialog = () => {
        // setOpenLifeStageDialog((p) => !p) // uncomment this after update goals api integration
        navigate(`/${customerId}/recommendations`)
    }

    return (
        <Container sx={{ marginBottom: isDesktop ? 0 : 18 }}>
            {lifeStage && (
                <Card sx={{ borderRadius: '20px', marginTop: '16px' }}>
                    <Stack p={2} direction="row" alignItems="center">
                        <Box
                            component="img"
                            src={lifeStage.imageUrl}
                            style={{ maxWidth: '100%', height: 'auto' }}
                        />
                        <Stack flex={1}>
                            <Stack
                                flex={1}
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                            >
                                <Typography
                                    variant="body1"
                                    sx={{
                                        opacity: 0.6,
                                    }}
                                >
                                    Life Stage
                                </Typography>
                                <IconButton
                                    onClick={() =>
                                        handleEdit(EGoalSteps.lifeStage)
                                    }
                                    sx={{ p: 0 }}
                                >
                                    <ModeEdit />
                                </IconButton>
                            </Stack>
                            <Typography variant="overline" fontSize="12px">
                                {lifeStage.label}
                            </Typography>
                        </Stack>
                    </Stack>
                </Card>
            )}
            {riskProfile && (
                <Card sx={{ borderRadius: '20px', marginTop: '16px' }}>
                    <CardContent>
                        <Grid container alignItems="center">
                            <Grid item xs={12}>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                    }}
                                >
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            opacity: 0.6,
                                            fontSize: 'medium',
                                        }}
                                    >
                                        Risk Profile
                                    </Typography>
                                    <IconButton
                                        onClick={() =>
                                            handleEdit(EGoalSteps.riskProfile)
                                        }
                                    >
                                        <ModeEdit />
                                    </IconButton>
                                </div>
                                <RiskComponent {...riskProfile} />
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            )}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: '10px',
                }}
            >
                <Typography
                    variant="h4"
                    sx={{
                        marginTop: '10px',
                        display: 'inline-block',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '1.5em',
                    }}
                >
                    Select goals to initiate planning
                </Typography>
                <IconButton
                    onClick={() => handleEdit(EGoalSteps.goalSelection)}
                >
                    <Add />
                </IconButton>
            </Box>
            {!!selectedGoalValues.length &&
                selectedGoalValues.map((value) => {
                    const goal = GoalsSchema[value]
                    const monthlyInvestment =
                        goalsCalculatedResult?.[value]?.monthlyInvestment
                    return (
                        <Card
                            key={value}
                            sx={{
                                marginTop: '10px',
                                borderRadius: '20px',
                            }}
                        >
                            <Stack
                                p={1.5}
                                gap={1.25}
                                direction="row"
                                alignItems="center"
                            >
                                <IconButton>
                                    <StarOutline />
                                </IconButton>

                                <Box
                                    component="img"
                                    src={goal.image}
                                    alt="goal image"
                                    sx={{
                                        aspectRatio: 100 / 70,
                                        width: 100,
                                        objectFit: 'contain',
                                        objectPosition: 'center',
                                    }}
                                />

                                <Stack flex={1}>
                                    {monthlyInvestment === undefined && (
                                        <Typography
                                            variant="overline"
                                            color="error"
                                            lineHeight={1}
                                        >
                                            ! Details Pending
                                        </Typography>
                                    )}
                                    <Typography variant="body2">
                                        {goal.title}
                                    </Typography>
                                    {monthlyInvestment !== undefined && (
                                        <Typography
                                            variant="body1"
                                            sx={{
                                                fontSize: 'small',
                                                opacity: 0.6,
                                            }}
                                        >
                                            Tentative investment of{' '}
                                            {formatCurrency(monthlyInvestment, {
                                                notation: 'compact',
                                            })}{' '}
                                            / M
                                        </Typography>
                                    )}
                                </Stack>
                                <Grid item xs={1}>
                                    <IconButton>
                                        <MoreVert />
                                    </IconButton>
                                </Grid>
                            </Stack>
                        </Card>
                    )
                })}
            <NextButton
                btnText="SAVE AND PROCEED"
                onClick={handleToggleLifeSageDialog}
            >
                <Box width="100%" p={1} borderRadius={2} bgcolor="#004B30">
                    <Typography variant="caption" fontWeight={400}>
                        Investment of ~{' '}
                        {formatCurrency(totalMonthlyInvestment, {
                            notation: 'compact',
                        })}{' '}
                        / M starting immediately
                    </Typography>
                </Box>
            </NextButton>
            <LifeStageChangeDialog
                openDialog={openLifeStageDialog}
                handleDialogToggle={handleToggleLifeSageDialog}
            />
        </Container>
    )
}
