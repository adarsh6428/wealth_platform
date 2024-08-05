import { Close } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    CardActionArea,
    Collapse,
    Container,
    Dialog,
    Divider,
    Drawer,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { getYear } from 'date-fns'
import { Fragment, useState } from 'react'
import { FormProvider, useFormContext } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { GenericGoalQuestions } from 'src/modules/goalsV2/components/GenericGoalQuestions'
import {
    ChildrenEducation,
    ChildrenMarriage,
} from 'src/modules/goalsV2/components/GoalsQuestion'
import {
    BaseChildFields,
    BaseChildMarriageFields,
    ChildrenEducationFields,
    ChildrenMarriageFields,
    GoalsSchema,
    SingleChildEducationFields,
    SingleChildMarriageFields,
    TGoalSchemaKey,
    TGoalSchemaValue,
} from 'src/modules/goalsV2/goals.constants'
import {
    useCountryContext,
    useCustomerContext,
    useFnaGoalContext,
} from 'src/providers'
import { Nullable } from 'src/utilities'
import { GoalSelection } from './GoalsSelection'

export const FuturePlanning = () => {
    const { customerData } = useCustomerContext()
    const { isMobile } = useViewPort()
    const navigate = useNavigate()
    const { selectedGoals, clientGoalsData, goalsForm } = useFnaGoalContext()
    const [openDrawer, setOpenDrawer] = useState(false)
    const [optionsGoalId, setOptionsGoalId] =
        useState<Nullable<TGoalSchemaKey>>(null)

    const [isExpanded, setIsExpanded] = useState<Record<string, boolean>>({})
    const toggleExpand = (goalId: TGoalSchemaKey, toggle?: boolean) => {
        setIsExpanded((p) => ({
            ...p,
            [goalId]: toggle ?? !p[goalId],
        }))
    }

    if (!goalsForm) return null
    return (
        <Container disableGutters={isMobile}>
            <Header
                options={{
                    text: {
                        title: 'Future Planning',
                        subtitle: customerData?.fullName,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            <Container>
                <FormProvider {...goalsForm}>
                    <Container disableGutters>
                        <Stack height="100dvh">
                            <MoreOptionsDialog
                                goalId={optionsGoalId}
                                onCloseDialog={() => setOptionsGoalId(null)}
                                onClose={() => {
                                    if (!optionsGoalId) return
                                    toggleExpand(optionsGoalId, false)
                                    setOptionsGoalId(null)
                                }}
                            />
                            <Stack pt={2} gap={2}>
                                {(
                                    Object.entries(GoalsSchema) as [
                                        TGoalSchemaKey,
                                        TGoalSchemaValue,
                                    ][]
                                ).map(([goalId, goal]) => {
                                    if (
                                        !selectedGoals.includes(
                                            goalId as keyof typeof GoalsSchema
                                        ) ||
                                        goalId === 'RE'
                                    )
                                        return null

                                    return (
                                        <GoalsCard
                                            isExpanded={isExpanded[goalId]}
                                            toggleExpand={(toggle?: boolean) =>
                                                toggleExpand(goalId, toggle)
                                            }
                                            key={goalId}
                                            goalId={goalId}
                                            goal={goal}
                                            setOptionsGoalId={setOptionsGoalId}
                                        />
                                    )
                                })}
                                <Button
                                    onClick={() => setOpenDrawer(true)}
                                    variant="outlined"
                                    fullWidth
                                >
                                    + Add More Goals
                                </Button>
                            </Stack>
                        </Stack>
                        <Drawer
                            anchor="bottom"
                            open={openDrawer}
                            onClose={() => setOpenDrawer(false)}
                            PaperProps={{
                                sx: {
                                    maxHeight: '80vh',
                                    borderRadius: 5,
                                    bgcolor: 'background.default',
                                },
                            }}
                        >
                            <GoalSelection
                                onClose={() => setOpenDrawer(false)}
                            />
                        </Drawer>
                    </Container>
                </FormProvider>
            </Container>
        </Container>
    )
}

interface IGoalCard {
    isExpanded: boolean
    toggleExpand: (toggle?: boolean) => void
    goalId: TGoalSchemaKey
    goal: TGoalSchemaValue
    setOptionsGoalId: React.Dispatch<
        React.SetStateAction<Nullable<TGoalSchemaKey>>
    >
}
const GoalsCard = ({
    goalId,
    goal,
    setOptionsGoalId,
    isExpanded,
    toggleExpand,
}: IGoalCard) => {
    const { skippedGoals, setSkippedGoals, onGoalsSubmit } = useFnaGoalContext()
    const { symbol } = useCountryContext()
    const form = useFormContext()
    const isSkipped = skippedGoals.includes(goalId)
    // if (!values) return null // add logic for skipped goals

    const handleSave = async () => {
        const isValid = await form.trigger(goalId)
        if (!isValid) return
        const newSkippedGoals = skippedGoals.filter((item) => item !== goalId)
        setSkippedGoals(newSkippedGoals)
        toggleExpand(false)
        onGoalsSubmit(newSkippedGoals)
    }

    let goalFields = goal.fields
    if (goalId === 'CE') {
        if (form.watch('CE.count')?.toString() === '1') {
            goalFields = SingleChildEducationFields
        }
        if (form.watch('CE.count')?.toString() === '2') {
            goalFields = ChildrenEducationFields
        }
    }
    if (goalId === 'CM') {
        if (form.watch('CM.count')?.toString() === '1') {
            goalFields = SingleChildMarriageFields
        }
        if (form.watch('CM.count')?.toString() === '2') {
            goalFields = ChildrenMarriageFields
        }
    }

    return (
        <Card sx={{ borderRadius: 4 }}>
            <Stack px={2} py={1} gap={2}>
                <Stack
                    py={isSkipped ? 1 : 0}
                    pt={1}
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                >
                    <CardActionArea
                        disableRipple={isExpanded}
                        onClick={() => {
                            if (!isExpanded) {
                                toggleExpand(true)
                            }
                        }}
                    >
                        <Stack
                            direction="row"
                            gap={1.5}
                            alignItems="flex-start"
                        >
                            {isSkipped ? (
                                <Box
                                    component="img"
                                    src="/assets/icons/history.svg"
                                    alt="history"
                                />
                            ) : (
                                <Box
                                    component="img"
                                    src="/assets/icons/check_circle.svg"
                                    alt="check_circle"
                                />
                            )}
                            <Stack gap={0.5}>
                                <Typography variant="h5">
                                    {goal.title}
                                </Typography>
                                {isSkipped && !isExpanded && (
                                    <Typography variant="body2">
                                        Inputs pending...
                                    </Typography>
                                )}
                            </Stack>
                        </Stack>
                    </CardActionArea>
                    {!isSkipped && !isExpanded && (
                        <IconButton
                            onClick={() => toggleExpand(true)}
                            sx={{ p: 0 }}
                        >
                            <Box
                                component="img"
                                src="/assets/icons/arrow_circle_right.svg"
                            />
                        </IconButton>
                    )}
                </Stack>
                {!isSkipped && !isExpanded && (
                    <>
                        <Divider />
                        <Stack justifyContent="space-between" gap={2}>
                            {goalFields.map(({ label, name, type }) => {
                                const getValue = () => {
                                    switch (true) {
                                        case type === 'currency':
                                            return `${symbol} ${form.watch(
                                                name
                                            )}`
                                        case type === 'date':
                                            return getYear(
                                                new Date(form.watch(name))
                                            )
                                        default:
                                            return form.watch(name)
                                    }
                                }
                                const value = getValue()
                                return (
                                    <Stack key={name} gap={0.5}>
                                        <Typography
                                            variant="body1"
                                            color="common.lightgrey"
                                        >
                                            {label}
                                        </Typography>
                                        <Typography variant="h6">
                                            {value}
                                        </Typography>
                                    </Stack>
                                )
                            })}
                        </Stack>
                    </>
                )}
                {(!isSkipped || isExpanded) && (
                    <>
                        <Collapse in={isExpanded}>
                            <Stack>
                                {!goal.isDynamicFields && (
                                    <GenericGoalQuestions
                                        fields={goal.fields}
                                    />
                                )}
                                {goalId === 'CE' && <ChildrenEducation />}
                                {goalId === 'CM' && <ChildrenMarriage />}
                            </Stack>
                            <Button
                                sx={{ mt: 2 }}
                                fullWidth
                                onClick={handleSave}
                            >
                                Save
                            </Button>
                        </Collapse>
                        <Button
                            size="medium"
                            sx={{ alignSelf: 'center', fontSize: 14 }}
                            variant="text"
                            onClick={() => setOptionsGoalId(goalId)}
                        >
                            More Options
                        </Button>
                    </>
                )}
            </Stack>
        </Card>
    )
}

interface moreOptionsDialogProps {
    onCloseDialog: () => void
    goalId: Nullable<TGoalSchemaKey>
    onClose: () => void
}

const MoreOptionsDialog = ({
    onCloseDialog,
    onClose,
    goalId,
}: moreOptionsDialogProps) => {
    const {
        skippedGoals,
        setSkippedGoals,
        deleteGoal,
        clientGoalsData,
        setSelectedGoals,
        onGoalsSubmit,
    } = useFnaGoalContext()
    const goalsForm = useFormContext()

    if (!goalId) return null

    const handleReset = () => {
        if (!goalId) return
        let fieldsToResetValues = GoalsSchema[goalId]?.fields ?? []
        if (goalId === 'CE') {
            fieldsToResetValues = [
                ...BaseChildFields,
                ...ChildrenEducationFields,
            ]
        }
        if (goalId === 'CM') {
            fieldsToResetValues = [
                ...BaseChildMarriageFields,
                ...ChildrenMarriageFields,
            ]
        }
        goalsForm?.resetField(goalId)
        fieldsToResetValues.forEach(({ name }) => {
            goalsForm?.setValue(name, null)
        })

        if (!skippedGoals.includes(goalId)) {
            const skipped = [...new Set([...skippedGoals, goalId])]
            onGoalsSubmit(skipped)
            setSkippedGoals(skipped)
        }

        onCloseDialog()
    }
    const handleSkip = () => {
        if (!goalId) return

        if (!skippedGoals.includes(goalId)) {
            const skipped = [...new Set([...skippedGoals, goalId])]
            onGoalsSubmit(skipped)
            setSkippedGoals(skipped)
        }

        onClose()
    }
    const handleDelete = () => {
        if (!goalId) return
        const goal = clientGoalsData?.goalsDetails.find(
            (item) => item.goalId === goalId
        )
        if (goal) {
            deleteGoal?.mutate(goalId, {
                onSuccess: () => {
                    let fieldsToResetValues = GoalsSchema[goalId]?.fields ?? []
                    if (goalId === 'CE') {
                        fieldsToResetValues = [
                            ...BaseChildFields,
                            ...ChildrenEducationFields,
                        ]
                    }
                    if (goalId === 'CM') {
                        fieldsToResetValues = [
                            ...BaseChildMarriageFields,
                            ...ChildrenMarriageFields,
                        ]
                    }
                    goalsForm?.resetField(goalId)
                    fieldsToResetValues.forEach(({ name }) => {
                        goalsForm?.setValue(name, null)
                    })
                },
            })
        } else {
            setSelectedGoals((p) => p.filter((item) => item !== goalId))
            setSkippedGoals((p) => p.filter((item) => item !== goalId))

            const fieldsToResetValues = GoalsSchema[goalId]?.fields ?? []
            goalsForm?.resetField(goalId)
            fieldsToResetValues.forEach(({ name }) => {
                goalsForm?.setValue(name, null)
            })
        }
        onClose()
    }
    const options = [
        {
            label: 'Reset Details',
            func: handleReset,
        },
        {
            label: 'Keep for later',
            func: handleSkip,
        },
        {
            label: 'Delete Goal',
            func: handleDelete,
        },
    ]
    const goalName = goalId ? GoalsSchema[goalId].title ?? 'Goal' : 'Goal'

    return (
        <Dialog
            open={!!goalId}
            onClose={onCloseDialog}
            maxWidth="xl"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 5,
                    p: 2,
                },
            }}
        >
            <Stack>
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                >
                    <Typography variant="h5">{goalName}</Typography>
                    <IconButton onClick={onCloseDialog}>
                        <Close
                            sx={{
                                color: 'info.main',
                            }}
                        />
                    </IconButton>
                </Stack>

                {options.map(({ label, func }, index) => (
                    <Fragment key={label}>
                        {index !== 0 && <Divider />}
                        <Button
                            sx={{ py: 1.5 }}
                            key={label}
                            variant="text"
                            onClick={func}
                        >
                            {label}
                        </Button>
                    </Fragment>
                ))}
            </Stack>
        </Dialog>
    )
}
