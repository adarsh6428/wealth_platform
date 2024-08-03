import { Box, Button, Card, Stack, Typography } from '@mui/material'
import { FormProvider, useFormContext } from 'react-hook-form'
import { DoughnutProgress } from 'src/components'
import { useCountryContext } from 'src/providers'
import { useFnaGoalContext } from 'src/providers/fnaV2'
import { TRetirementSchema } from 'src/utilities'
import { RetirementDialog } from '.'
import { RetirementQuestions } from '../constants/fnaV2.constants'

export const RetirementFNA = ({
    onRetirementSubmit,
}: {
    onRetirementSubmit: (values: TRetirementSchema) => void
}) => {
    const { setIsAddRetirementOptionsOpen, retirementData } =
        useFnaGoalContext()
    const retirementForm = useFormContext<TRetirementSchema>()

    return (
        <Card
            sx={{
                p: 2,
                borderRadius: 4,
                display: 'grid',
                gap: 2,
                mt: 2,
            }}
        >
            <FormProvider {...retirementForm}>
                <Stack direction="row" gap={2}>
                    <Box
                        component="img"
                        src="/assets/icons/play_shapes_icon.svg"
                        alt="play_shapes_icon"
                    />
                    <Typography variant="h6">
                        {RetirementQuestions.label}
                    </Typography>
                </Stack>
                <RetirementDialog onRetirementSubmit={onRetirementSubmit} />
                {retirementData ? (
                    <RetirementCard />
                ) : (
                    <Button
                        onClick={() => setIsAddRetirementOptionsOpen(true)}
                        variant="contained"
                        color="primary"
                        fullWidth
                    >
                        Add details
                    </Button>
                )}
            </FormProvider>
        </Card>
    )
}

const RetirementCard = () => {
    const { setIsAddRetirementOptionsOpen, retirementData } =
        useFnaGoalContext()
    const { formatCurrency } = useCountryContext()
    if (!retirementData) return

    const data = {
        ideal: retirementData.formValues.corpus,
        current: retirementData.formValues.saved,
        gap: retirementData.formValues.corpus - retirementData.formValues.saved,
    }
    const value = ((data.current ?? 0) / (data.ideal ?? 0)) * 100
    const getColor = () => {
        switch (true) {
            case value < 50:
                return 'error.main'
            case value < 75:
                return 'error.dark'
            case value <= 100:
                return '#10B981'
            default:
                return 'error.main'
        }
    }
    const color = getColor()

    console.log(retirementData.goalFields)

    const fields = [
        {
            label: 'Retirement Starts At',
            value: `${retirementData.formValues.retireAge} Years`,
        },
        {
            label: 'Suggested SIP Amount',
            value: formatCurrency(
                retirementData.goalFields.newInvestmentValue,
                {
                    notation: 'compact',
                }
            ),
        },
    ]

    return (
        <Stack gap={2}>
            <Stack alignItems="center" direction="row" gap={2}>
                <DoughnutProgress value={value} />
                <Stack flex={1} gap={1} direction="column">
                    {Object.entries(data).map(([key, value]) => (
                        <Stack
                            key={key}
                            direction="row"
                            justifyContent="space-between"
                        >
                            <Stack direction="row" gap={2} alignItems="center">
                                {key !== 'ideal' && (
                                    <Box
                                        sx={{
                                            height: 10,
                                            width: 10,
                                            bgcolor:
                                                key === 'current'
                                                    ? color
                                                    : 'primary.main',
                                            borderRadius: '50%',
                                        }}
                                    />
                                )}
                                <Typography
                                    variant="body2"
                                    textTransform="capitalize"
                                >
                                    {key}
                                </Typography>
                            </Stack>
                            <Typography variant="body2" fontWeight="bold">
                                {formatCurrency(value, {
                                    notation: 'compact',
                                })}
                            </Typography>
                        </Stack>
                    ))}
                </Stack>
            </Stack>
            <Stack gap={2}>
                {fields.map((item) => (
                    <Stack key={item.label} gap={0.5}>
                        <Typography variant="body1" color="common.lightgrey">
                            {item.label}
                        </Typography>
                        <Typography variant="body1" fontWeight="bold">
                            {item.value}
                        </Typography>
                    </Stack>
                ))}
            </Stack>
            <Button
                onClick={() => setIsAddRetirementOptionsOpen(true)}
                variant="outlined"
                color="primary"
                fullWidth
            >
                Edit details
            </Button>
        </Stack>
    )
}
