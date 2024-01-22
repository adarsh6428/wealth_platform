import { Box, IconButton, Stack } from '@mui/material'
import {
    CurrencyInput,
    DropDown,
    RadioButtons,
    RadioButtonsWithIcons,
} from 'src/components'
import { useFnaGoalContext } from 'src/providers/fnaV2'
import { IGenericFNAField } from 'src/utilities'

export const FnaQuestionFields = ({
    type,
    options,
    label,
    value,
    placeholder,
    helpText,
}: IGenericFNAField) => {
    const { isAddRetirementOptionsOpen } = useFnaGoalContext()

    switch (type) {
        case 'radio': {
            return (
                <Stack gap={0.5}>
                    <RadioButtons
                        options={options ?? []}
                        label={<CustomLabel label={label} />}
                        name={value}
                        divider
                        variant={isAddRetirementOptionsOpen ? 'dark' : 'light'}
                        sx={{
                            p: 1,
                            gap: 0.5,
                            backgroundColor: isAddRetirementOptionsOpen
                                ? 'background.default'
                                : 'none',
                            borderRadius: isAddRetirementOptionsOpen ? 1 : 4,
                        }}
                        row={
                            options?.length === 2 && isAddRetirementOptionsOpen
                        }
                    />
                    {helpText}
                </Stack>
            )
        }
        case 'currencyInput': {
            return (
                <Stack gap={1}>
                    <CurrencyInput
                        placeholder={placeholder}
                        label={<CustomLabel label={label} />}
                        name={value}
                        variant={isAddRetirementOptionsOpen ? 'dark' : 'light'}
                    />
                    {helpText}
                </Stack>
            )
        }
        case 'currencyInputWords': {
            return (
                <Stack gap={1}>
                    <CurrencyInput
                        placeholder={placeholder}
                        label={<CustomLabel label={label} />}
                        name={value}
                        variant={isAddRetirementOptionsOpen ? 'dark' : 'light'}
                        inWords
                    />
                    {helpText}
                </Stack>
            )
        }
        case 'radioWithIcon': {
            return (
                <Stack gap={1}>
                    <RadioButtonsWithIcons
                        options={options ?? []}
                        label={<CustomLabel label={label} />}
                        name={value}
                    />
                    {helpText}
                </Stack>
            )
        }
        case 'dropdown': {
            return (
                <Stack gap={1}>
                    <DropDown
                        placeholder={placeholder}
                        label={<CustomLabel label={label} />}
                        name={value}
                        options={options ?? []}
                        variant="dark"
                    />
                    {helpText}
                </Stack>
            )
        }
        default: {
            return null
        }
    }
}

const CustomLabel = ({ label }: { label: React.ReactNode }) => (
    <Stack direction="row" justifyContent="space-between">
        {label}
        <IconButton sx={{ p: 0 }}>
            <Box component="img" src="/assets/icons/info.svg" />
        </IconButton>
    </Stack>
)
