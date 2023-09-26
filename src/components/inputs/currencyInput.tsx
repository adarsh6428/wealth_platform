import { OutlinedInput, OutlinedInputProps } from '@mui/material'
import { FC, forwardRef } from 'react'
import { useCountryContext } from 'src/providers'

export const CurrencyInput: FC<OutlinedInputProps> = forwardRef(
    (props, ref) => {
        const { country, Icon } = useCountryContext()

        return (
            <OutlinedInput
                type="number"
                ref={ref}
                startAdornment={Icon || null}
                {...props}
            />
        )
    }
)
