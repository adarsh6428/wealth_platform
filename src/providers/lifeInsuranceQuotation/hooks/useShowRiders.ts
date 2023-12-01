import { useMemo } from 'react'
import { RiderDetail } from 'src/utilities'

interface IUseShowRidersProps {
    riderDetails: RiderDetail[]
}

export const useShowRiders = ({ riderDetails }: IUseShowRidersProps) => {
    const riders = useMemo(() => {
        const json = riderDetails.map(({ ProductId, ProductName }) => ({
            label: ProductName,
            value: ProductId,
        }))
        return json
    }, [riderDetails])
    return riders
}
