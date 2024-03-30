import { useMemo } from 'react'
import { Nullable } from 'src/utilities'
import { IExitLoadDetail } from '../redemption'

interface UseExitLoadProps {
    exitLoadDetails: Nullable<IExitLoadDetail[]>
}

export const useExitLoadData = ({ exitLoadDetails }: UseExitLoadProps) => {
    const exitLoadData = useMemo(() => {
        if (!exitLoadDetails) return null
        const total = exitLoadDetails.reduce(
            (acc, { lockedUnits, avaialableUnits, remainingUnits }) => ({
                totalLockedUnits: acc.totalLockedUnits + lockedUnits,
                totalRemainingUnits: acc.totalRemainingUnits + remainingUnits,
                totalAvailableUnits: acc.totalAvailableUnits + avaialableUnits,
            }),
            {
                totalLockedUnits: 0,
                totalRemainingUnits: 0,
                totalAvailableUnits: 0,
            }
        )
        return {
            totalLockedUnits: Math.trunc(total.totalLockedUnits * 100) / 100,
            totalRemainingUnits:
                Math.trunc(total.totalRemainingUnits * 100) / 100,
            totalAvailableUnits:
                Math.trunc(total.totalAvailableUnits * 100) / 100,
        }
    }, [exitLoadDetails])

    return { exitLoadData }
}
