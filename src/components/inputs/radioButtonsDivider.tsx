import {
    Box,
    Divider,
    FormControlLabel,
    Radio,
    RadioGroup,
    RadioGroupProps,
    styled,
} from '@mui/material'
import { ChangeEvent, forwardRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { IPolicyProviderProps } from 'src/providers'
import { LabelWithValue } from 'src/utilities'

interface Props extends RadioGroupProps {
    options?: Array<LabelWithValue>
    setOpenSortDialog?: (value: boolean) => void
    paramsTitle?: string
    dontUpdateParamsOnChange?: boolean
    setFilters?: IPolicyProviderProps['setFilters']
}

export const RadioButtonsWithDivider = forwardRef(
    (
        {
            options = [],
            paramsTitle = '',
            setOpenSortDialog = () => {},
            dontUpdateParamsOnChange = false,
            setFilters = () => {},
            ...rest
        }: Props,
        ref
    ) => {
        const [searchParams, setSearchParams] = useSearchParams()

        const handleRadioChange = (event: ChangeEvent<HTMLInputElement>) => {
            if (dontUpdateParamsOnChange) {
                setFilters((prevState) => ({
                    ...prevState,
                    [paramsTitle]: event.target.value,
                }))
            } else {
                const updatedParams = new URLSearchParams(
                    searchParams.toString()
                )
                updatedParams.set(paramsTitle, event.target.value)
                setSearchParams(updatedParams.toString(), { replace: true })
                setOpenSortDialog(false)
                // setTimeout(() => {
                // }, 100)
            }
        }

        return (
            <RadioButtonsStyled ref={ref} {...rest}>
                <RadioGroup
                    value={searchParams.get(paramsTitle) ?? ''}
                    onChange={handleRadioChange}
                >
                    {options.map((item, optionIndex) => (
                        <Box key={String(item.value)}>
                            <FormControlLabel
                                className="radioButton"
                                control={<Radio />}
                                label={item.label}
                                value={item.value}
                            />
                            {optionIndex !== options.length - 1 && <Divider />}
                        </Box>
                    ))}
                </RadioGroup>
            </RadioButtonsStyled>
        )
    }
)

const RadioButtonsStyled = styled(RadioGroup)<RadioGroupProps>(({ theme }) => ({
    gap: theme.spacing(1),
}))
