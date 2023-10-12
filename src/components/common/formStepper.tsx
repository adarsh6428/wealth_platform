import {
    ArrowCircleLeftOutlined,
    ArrowCircleRightOutlined,
} from '@mui/icons-material'
import {
    alpha,
    Divider,
    IconButton,
    Step,
    Stepper,
    styled,
    Typography,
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
}
export const FormStepper = <T,>({
    steps,
    activeStep,
    onChange,
    showControls,
}: IFormStepperProps<T>) => {
    const filteredSteps = steps.filter(({ label }) => label !== 'User Created')

    return (
        <StyledStepper alternativeLabel connector={null}>
            {showControls && (
                <IconButton
                    disabled={activeStep === steps[0].value}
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
            {filteredSteps.map(({ label, value, state }) => {
                if (
                    filteredSteps.findIndex((entry) => entry.value === value) <
                    filteredSteps.findIndex(
                        (entry) => entry.value === activeStep
                    )
                ) {
                    // eslint-disable-next-line no-param-reassign
                    state = 'done'
                }

                return (
                    <Step active={value === activeStep} key={String(value)}>
                        <Divider
                            className={clsx('step-indicator', {
                                active: value === activeStep,
                                done: state === 'done',
                                inProgress: state === 'in-progress',
                            })}
                        />
                        <Typography
                            paddingTop={1.5}
                            fontSize={11}
                            fontWeight={value === activeStep ? 700 : 400}
                        >
                            {label}
                        </Typography>
                    </Step>
                )
            })}
            {showControls && (
                <IconButton
                    disabled={activeStep === steps[steps.length - 1].value}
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
    backgroundColor: alpha(theme.palette.success.main, 0.5),
    padding: theme.spacing(2, 1),
    alignItems: 'center',
    '.step-indicator': {
        borderWidth: 3,
        borderRadius: 3,
        '&.active': {
            borderColor: '#FFF500',
        },
        '&.done': {
            borderColor: '#00FF38',
        },
        '&.inProgress': {
            borderColor: '#FFF500',
        },
    },
}))
