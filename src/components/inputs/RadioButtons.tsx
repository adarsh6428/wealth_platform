import {
    FormControlLabel,
    Radio,
    RadioGroup,
    RadioGroupProps,
    styled,
} from '@mui/material'
import { forwardRef } from 'react'
import { labelWithValue } from 'src/utilities'

interface Props extends RadioGroupProps {
    options?: Array<labelWithValue>
}

export const RadioButtons = forwardRef(
    ({ options = [], ...rest }: Props, ref) => (
        <StyledRadioGroup ref={ref} {...rest}>
            {options.map((item) => (
                <FormControlLabel
                    className="radio-button"
                    key={String(item.value)}
                    value={item.value}
                    label={item.label}
                    control={<Radio />}
                />
            ))}
        </StyledRadioGroup>
    )
)

const StyledRadioGroup = styled(RadioGroup)<RadioGroupProps>(({ theme }) => ({
    gap: theme.spacing(2),
    '.radio-button': {
        flex: 1,
        backgroundColor: theme.palette.background.default,
        margin: 0,
        padding: theme.spacing(0, 2, 0, 0),
        borderRadius: 2,
    },
}))
