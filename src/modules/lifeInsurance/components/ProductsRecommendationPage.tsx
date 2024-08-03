import { Dialog, Stack } from '@mui/material'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useLifePolicyContext } from 'src/providers/lifeInsurancePolicy/context'
import { PlanDetails } from '.'
import { ProductContainer } from './PolicyContainer'
import { FilterOptions } from './filters/filters'

export function ProductsRecommendationPage() {
    const { isDesktop, showFilters } = useLifePolicyContext()
    const [searchParams] = useSearchParams()
    const productId = searchParams.get('productId')

    const componentToRender = useMemo(() => {
        switch (true) {
            case isDesktop:
                return <ProductContainer />
            case showFilters:
                return <FilterOptions />
            default:
                return <ProductContainer />
        }
    }, [isDesktop, showFilters])

    return (
        <Stack>
            {componentToRender}
            <Dialog
                fullScreen
                open={!!productId}
                PaperProps={{
                    'aria-label': 'Premium Breakup dialog',
                }}
            >
                <PlanDetails />
            </Dialog>
        </Stack>
    )
}
