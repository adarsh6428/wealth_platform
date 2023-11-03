import {
    ArrowCircleLeftOutlined,
    ArrowCircleRightOutlined,
} from '@mui/icons-material'
import {
    Divider,
    IconButton,
    Stack,
    Step,
    Stepper,
    Typography,
    styled,
} from '@mui/material'
import clsx from 'clsx'
import { LabelWithValue } from 'src/utilities'

export interface IFormStepperProps<T> {
    steps: Array<
        LabelWithValue<T> & { state?: 'done' | 'in-progress' | 'not-done' }
    >
    activeStep: T
    onChange?: (step: T) => void
    showControls?: boolean
    variant?: 'primary' | 'secondary'
    disableNext?: boolean
    disablePrev?: boolean
}
export const FormStepper = <T,>({
    steps,
    activeStep,
    onChange,
    showControls,
    variant = 'secondary',
    disableNext,
    disablePrev,
}: IFormStepperProps<T>) => {
    const filteredSteps = steps.filter(({ label }) => label !== 'User Created')
    const activeLabel = filteredSteps.find((step) => step.value === activeStep)
        ?.label
    const activeStepIndex = filteredSteps.findIndex(
        ({ value }) => value === activeStep
    )
    return (
        <StyledStepper alternativeLabel connector={null}>
            {showControls && (
                <IconButton
                    disabled={!!disablePrev || activeStep === steps[0].value}
                    sx={{ p: 0 }}
                    onClick={() => {
                        if (onChange) {
                            const stepIndex = steps.findIndex(
                                ({ value }) => value === activeStep
                            )
                            const prevStep = steps[stepIndex - 1]
                            onChange(prevStep.value)
                        }
                    }}
                >
                    <ArrowCircleLeftOutlined />
                </IconButton>
            )}
            <Stack flex={1}>
                <Stack direction="row">
                    {filteredSteps.map(({ label, value, state }, index) => {
                        if (index < activeStepIndex) {
                            // eslint-disable-next-line no-param-reassign
                            state = 'done'
                        }
                        const isHighlighted =
                            variant === 'secondary'
                                ? index <= activeStepIndex
                                : value === activeStep
                        return (
                            <Step
                                active={value === activeStep}
                                key={String(value)}
                                sx={{
                                    flex: index === activeStepIndex ? 2 : 1,
                                }}
                            >
                                <Divider
                                    sx={{ flex: 1 }}
                                    className={clsx('step-indicator', {
                                        active: isHighlighted,
                                        done: state === 'done',
                                        inProgress: state === 'in-progress',
                                    })}
                                />
                                {variant === 'primary' && (
                                    <Typography
                                        paddingTop={1.5}
                                        fontSize={11}
                                        fontWeight={
                                            value === activeStep ? 700 : 400
                                        }
                                    >
                                        {label}
                                    </Typography>
                                )}
                            </Step>
                        )
                    })}
                </Stack>
                {variant === 'secondary' && (
                    <Typography ml={1} pt={1} fontSize={11} fontWeight={700}>
                        Step : {activeStepIndex + 1}/{steps.length} :{' '}
                        {activeLabel}
                    </Typography>
                )}
            </Stack>
            {showControls && (
                <IconButton
                    disabled={
                        !!disableNext ||
                        activeStep === steps[steps.length - 1].value
                    }
                    sx={{ p: 0 }}
                    onClick={() => {
                        if (onChange) {
                            const stepIndex = steps.findIndex(
                                ({ value }) => value === activeStep
                            )

                            const nextStep = steps[stepIndex + 1]
                            onChange(nextStep.value)
                        }
                    }}
                >
                    <ArrowCircleRightOutlined />
                </IconButton>
            )}
        </StyledStepper>
    )
}
const StyledStepper = styled(Stepper)(({ theme }) => ({
    backgroundColor: theme.palette.success.main,
    padding: theme.spacing(2, 1),
    alignItems: 'center',
    '.step-indicator': {
        borderWidth: 4,
        borderRadius: 4,
        '&.active': {
            borderColor: '#00FF38',
        },
        '&.done': {
            borderColor: '#00FF38',
        },
        '&.in-progress': {
            borderColor: theme.palette.warning.main,
        },
    },
}))
