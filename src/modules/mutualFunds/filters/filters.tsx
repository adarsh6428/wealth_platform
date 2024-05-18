import { Button, OutlinedInput, Stack } from '@mui/material'
import { useSearchParams } from 'react-router-dom'
import {
    ButtonContainer,
    CustomAutoComplete,
    MultiSelectInput,
} from 'src/components'
import { useViewPort } from 'src/hooks'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import { useFilterFunds } from '../hooks'

export const Filters = (handleParamsOnApplyFilter: {
    handleParamsOnApplyFilter: () => void
}) => {
    const [searchParam, setSearchParam] = useSearchParams()
    const { filterOptions, setFilterOptions } = useMutualFundsContext()

    const { isDesktop } = useViewPort()
    const reset = () => {
        setFilterOptions({
            Category: [],
            subCategory: [],
            risk: [],
            rating: [],
            AMC: [],
        })
    }
    const {
        amcFilterOptions,
        categoryOptions,
        ratingOptions,
        riskOptions,
        subCategoryOptions,
        applyFilters,
    } = useFilterFunds(handleParamsOnApplyFilter)

    return (
        <Stack height="100%">
            <Stack p={2} pl={isDesktop ? 0 : 'inherit'}>
                <MultiSelectInput
                    label="Category"
                    options={categoryOptions}
                    input={<OutlinedInput />}
                    value={filterOptions.Category}
                    onChange={(event) => {
                        setFilterOptions({
                            ...filterOptions,
                            Category: event.target.value as string[],
                            subCategory: [],
                        })
                    }}
                />
                <CustomAutoComplete
                    limitTags={2}
                    label="Sub Category"
                    options={subCategoryOptions}
                    multiple
                    value={filterOptions?.subCategory}
                    onChange={(e, value) => {
                        setFilterOptions({
                            ...filterOptions,
                            subCategory: value as {
                                label: string
                                value: string
                            }[],
                        })
                    }}
                />
                <MultiSelectInput
                    label="Risk"
                    options={riskOptions}
                    input={<OutlinedInput />}
                    value={filterOptions.risk}
                    onChange={(event) => {
                        setFilterOptions({
                            ...filterOptions,
                            risk: event.target.value as string[],
                        })
                    }}
                />
                <MultiSelectInput
                    label="Rating"
                    options={ratingOptions}
                    input={<OutlinedInput />}
                    value={filterOptions.rating}
                    onChange={(event) => {
                        setFilterOptions({
                            ...filterOptions,
                            rating: event.target.value as (number | string)[],
                        })
                    }}
                />

                <CustomAutoComplete
                    limitTags={1}
                    label="AMC"
                    options={amcFilterOptions}
                    multiple
                    value={filterOptions.AMC}
                    onChange={(e, value) => {
                        setFilterOptions({
                            ...filterOptions,
                            AMC: value as { label: string; value: string }[],
                        })
                    }}
                />
            </Stack>
            <ButtonContainer noBackground={isDesktop}>
                <Button
                    onClick={() => {
                        setSearchParam()
                        reset()
                    }}
                    fullWidth
                    variant="outlined"
                    color="secondary"
                >
                    Reset Filters
                </Button>
                <Button onClick={applyFilters} fullWidth variant="contained">
                    {isDesktop ? 'Update' : 'See Results'}
                </Button>
            </ButtonContainer>
        </Stack>
    )
}
