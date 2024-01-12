import { ExpandMore } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Collapse,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { FC, PropsWithChildren, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { EGoalSteps, useGoalsContext } from 'src/providers/goalsV2'
import { GoalsSchema } from '../goals.constants'
import { GenericGoalQuestions } from './GenericGoalQuestions'
import { ChildrenEducation, ChildrenMarriage } from './GoalsQuestion'
import { NextButton } from './NextButton'

interface Props {}

export const GoalsDetail: FC<PropsWithChildren<Props>> = () => {
    const {
        selectedGoalValues,
        skippedGoals,
        setSkippedGoals,
        setActiveStep,
        calculateInvestmentForGoals,
        setSelectedGoalValues,
        handleDeleteGoal,
    } = useGoalsContext()
    const [isExpanded, setIsExpanded] = useState<Record<string, boolean>>({})

    const form = useFormContext()
    const handleSubmit = form.handleSubmit(
        () => {
            calculateInvestmentForGoals()
            handleDeleteGoal()
            setActiveStep(EGoalSteps.riskProfile)
        },
        (err) => {
            console.error(err)
        }
    )

    return (
        <Stack gap={2} p={2}>
            {selectedGoalValues?.map((item) => {
                const goalDetail = GoalsSchema[item]
                if (!goalDetail) return
                return (
                    <Card
                        key={item}
                        sx={{
                            borderRadius: 8,
                            display: 'flex',
                            flexDirection: 'column',
                        }}
                    >
                        <Stack
                            sx={{
                                p: 2,
                                display: 'flex',
                                flexDirection: 'row',
                                gap: 2,
                                alignItems: 'center',
                            }}
                        >
                            <Box
                                component="img"
                                src={goalDetail.image}
                                alt="goal-image"
                                sx={{
                                    aspectRatio: 80 / 55,
                                    width: 80,
                                    objectFit: 'contain',
                                    objectPosition: 'center',
                                }}
                            />
                            <Typography
                                variant="caption"
                                fontWeight="bold"
                                flex={1}
                            >
                                {goalDetail.title}
                            </Typography>
                            <Stack direction="row" alignItems="center">
                                <IconButton
                                    onClick={() => {
                                        setSelectedGoalValues((p) =>
                                            p.filter((goal) => goal !== item)
                                        )
                                        form.reset((values) => {
                                            const newValues = { ...values }
                                            delete newValues[item]
                                            return newValues
                                        })
                                        setSkippedGoals((p) =>
                                            p.filter((goal) => goal !== item)
                                        )
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src="/assets/icons/delete.svg"
                                        alt="delete"
                                    />
                                </IconButton>
                                |
                                <IconButton
                                    onClick={() =>
                                        setIsExpanded((p) => ({
                                            ...p,
                                            [item]: !p[item],
                                        }))
                                    }
                                >
                                    <ExpandMore />
                                </IconButton>
                            </Stack>
                        </Stack>
                        <Button
                            onClick={() =>
                                setSkippedGoals((p) => {
                                    if (skippedGoals.includes(item)) {
                                        setIsExpanded((p) => ({
                                            ...p,
                                            [item]: false,
                                        }))
                                        return p.filter((goal) => goal !== item)
                                    }
                                    return [...p, item]
                                })
                            }
                            variant="text"
                            color="info"
                            sx={{ color: '#fff', textDecoration: 'underline' }}
                        >
                            {skippedGoals.includes(item)
                                ? 'Enter Now'
                                : 'Skip For Now'}
                        </Button>
                        {!skippedGoals?.includes(item) && (
                            <Collapse in={!isExpanded[item]}>
                                <Stack p={2} pb={2.5}>
                                    {!GoalsSchema[item].isDynamicFields && (
                                        <GenericGoalQuestions
                                            fields={GoalsSchema[item].fields}
                                        />
                                    )}
                                    {item === 'CE' && <ChildrenEducation />}
                                    {item === 'CM' && <ChildrenMarriage />}
                                </Stack>
                            </Collapse>
                        )}
                    </Card>
                )
            })}
            <NextButton
                disabled={!selectedGoalValues.length}
                onClick={handleSubmit}
            />
        </Stack>
    )
}
