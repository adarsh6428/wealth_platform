import { Close } from '@mui/icons-material'
import { IconButton, Stack, Typography, styled } from '@mui/material'
import { useLifePolicyContext } from 'src/providers/lifeInsurancePolicy/context'

export function FiltersHeader() {
    const { setShowFilters } = useLifePolicyContext()

    return (
        <FilterHeaderStyled>
            <Typography variant="h6">Filters</Typography>
            <IconButton onClick={() => setShowFilters(false)}>
                <Close />
            </IconButton>
        </FilterHeaderStyled>
    )
}
const FilterHeaderStyled = styled(Stack)(({ theme }) => ({
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing(2),
    backgroundColor: theme.palette.common.black,
    height: 55,
    position: 'sticky',
    top: 0,
}))
