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
            {filteredSteps.map(({ label, value, state }) => (
                <Step active={value === activeStep} key={String(value)}>
                    <Divider
                        className={clsx('step-indicator', {
                            active: value === activeStep,
                        })}
                    />
                    <Typography paddingTop={2} fontSize={11} fontWeight={700}>
                        {label}
                    </Typography>
                </Step>
            ))}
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
        borderWidth: 4,
        borderRadius: 4,
        '&.active': {
            borderColor: theme.palette.success.main,
        },
        '&.done': {
            borderColor: theme.palette.success.main,
        },
        '&.in-progress': {
            borderColor: theme.palette.warning.main,
        },
    },
}))
