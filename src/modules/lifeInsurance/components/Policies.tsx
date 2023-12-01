import { Dialog, Stack } from '@mui/material'
import { useSearchParams } from 'react-router-dom'
import { useLifePolicyContext } from 'src/providers/lifeInsurancePolicy/context'
import { PlanDetails } from '.'
import { PolicyContainer } from './PolicyContainer'
import { FilterOptions } from './filters/filters'

export function Policies() {
    const { isDesktop, showFilters } = useLifePolicyContext()
    const [searchParams] = useSearchParams()
    const policyId = searchParams.get('policyId')

    return (
        <Stack>
            {isDesktop ? (
                <PolicyContainer />
            ) : showFilters ? (
                <FilterOptions />
            ) : (
                <PolicyContainer />
            )}
            <Dialog fullScreen open={!!policyId}>
                <PlanDetails />
            </Dialog>
        </Stack>
    )
}
