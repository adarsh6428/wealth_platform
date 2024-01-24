import {
    Chip,
    Divider,
    FormControlLabel,
    Radio,
    RadioGroup,
    RadioGroupProps,
    Stack,
    Typography,
} from '@mui/material'
import { useController, useFormContext } from 'react-hook-form'
import { InputWrapper } from '.'

export interface IRiskLevelOptions {
    label: React.ReactNode
    value: string | number
    riskLevel: string
    riskColor: string
    icon: React.ReactNode
}
export interface IRadioButtonsWithIconProps extends RadioGroupProps {
    options?: IRiskLevelOptions[]
    name: string
    label: React.ReactNode
    tooltip?: string
}
export const RadioButtonsWithIcons = ({
    options,
    label,
    name,
    tooltip,
}: IRadioButtonsWithIconProps) => {
    const { register, control } = useFormContext()
    const {
        field,
        fieldState: { error },
    } = useController({ name, control })
    return (
        <InputWrapper
            tooltip={tooltip}
            label={label}
            error={!!error}
            helperText={error?.message}
        >
            <RadioGroup
                sx={{
                    backgroundColor: 'background.paper',
                    borderRadius: 4,
                    justifyContent: 'center',
                    p: 2,
                }}
                value={field.value ?? null}
            >
                {options?.map((item, index) => (
                    <Stack direction="column" key={String(item.value)}>
                        <FormControlLabel
                            {...register(name)}
                            value={item.value}
                            label={
                                <Stack direction="column" gap={2}>
                                    {item.label}
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Chip
                                            sx={{
                                                backgroundColor: 'primary.dark',
                                            }}
                                            label={
                                                <Typography
                                                    fontWeight={700}
                                                    variant="caption"
                                                    textTransform="uppercase"
                                                >
                                                    {item.riskLevel}
                                                </Typography>
                                            }
                                        />

                                        {item.icon}
                                    </Stack>
                                    {index !== options.length - 1 && (
                                        <Divider sx={{ mt: 1, mb: 1 }} />
                                    )}
                                </Stack>
                            }
                            control={<Radio color="info" />}
                        />
                    </Stack>
                ))}
            </RadioGroup>
        </InputWrapper>
    )
}
