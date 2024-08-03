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

export interface ISteps<T> extends LabelWithValue<T> {
    state?: 'done' | 'in-progress' | 'not-done'
}
export interface IFormStepperProps<T> {
    steps: ISteps<T>[]
    activeStep: T
    onChange?: (step: T, direction: 'prev' | 'next') => void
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
    const activeLabel = steps.find((step) => step.value === activeStep)?.label
    const activeStepIndex = steps.findIndex(({ value }) => value === activeStep)
    return (
        <StyledStepper alternativeLabel connector={null}>
            {showControls ? (
                <IconButton
                    disabled={!!disablePrev || activeStep === steps[0].value}
                    sx={{ p: 0 }}
                    onClick={() => {
                        if (onChange) {
                            const stepIndex = steps.findIndex(
                                ({ value }) => value === activeStep
                            )
                            const prevStep = steps[stepIndex - 1]
                            onChange(prevStep.value, 'prev')
                        }
                    }}
                    aria-label="arrowCricleLeft"
                >
                    <ArrowCircleLeftOutlined />
                </IconButton>
            ) : null}
            <Stack flex={1}>
                <Stack direction="row">
                    {steps.map(({ label, value, state }, index) => {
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
                                {variant === 'primary' ? (
                                    <Typography
                                        paddingTop={1.5}
                                        fontSize={11}
                                        fontWeight={
                                            value === activeStep ? 700 : 400
                                        }
                                    >
                                        {label}
                                    </Typography>
                                ) : null}
                            </Step>
                        )
                    })}
                </Stack>
                {variant === 'secondary' ? (
                    <Typography ml={1} pt={1} fontSize={11} fontWeight={700}>
                        Step : {activeStepIndex + 1}/{steps.length} :{' '}
                        {activeLabel}
                    </Typography>
                ) : null}
            </Stack>
            {showControls ? (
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
                            onChange(nextStep.value, 'next')
                        }
                    }}
                    aria-label="arrowCricleRight"
                >
                    <ArrowCircleRightOutlined />
                </IconButton>
            ) : null}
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
