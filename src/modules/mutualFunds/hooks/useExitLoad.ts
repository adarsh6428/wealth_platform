import axios from 'axios'
import { compareAsc } from 'date-fns'
import { useMemo } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { useDebounce } from 'src/hooks'
import { getApiUrl } from 'src/http'
import { useHoldingsContext } from 'src/providers'
import { Nullable } from 'src/utilities'
import { IExitLoadDetail } from '..'

interface UseExitLoadProps {
    units: number
    amount: number
    isUnitSelected: boolean
    setExitLoadDetails: React.Dispatch<
        React.SetStateAction<Nullable<IExitLoadDetail[]>>
    >
    exitLoadDetails?: Nullable<IExitLoadDetail[]>
}

export const useExitLoad = ({
    amount,
    units,
    isUnitSelected,
    setExitLoadDetails,
    exitLoadDetails,
}: UseExitLoadProps) => {
    const { holdingDetails } = useHoldingsContext()
    const { BSEStarClientCode, schemeCode, folioNumber } = useParams()
    const debouncedUnit = useDebounce(units, 500)
    const debouncedAmount = useDebounce(amount, 500)

    const getExitLoad = useQuery(
        ['postExitLoad', !isUnitSelected ? debouncedAmount : debouncedUnit],
        () =>
            axios.post(getApiUrl('postExitLoad'), {
                clientCode: BSEStarClientCode,
                folioNo: folioNumber,
                schemeCode: schemeCode ?? '',
                amount: isUnitSelected ? null : debouncedAmount || 0,
                units: !isUnitSelected ? null : debouncedUnit || 0,
            }),
        {
            onSuccess: (res) => {
                const resData = res.data.response as IExitLoadDetail[]
                setExitLoadDetails(
                    resData
                        ?.slice()
                        .sort((a, b) =>
                            compareAsc(
                                new Date(a.orderdate),
                                new Date(b.orderdate)
                            )
                        )
                )
            },
            enabled: !!BSEStarClientCode && !!schemeCode && !!folioNumber,
        }
    )

    const exitLoad = useMemo(() => {
        const friendlyUnits = units ?? 0
        let localUnits = 0
        let exitLoad = 0
        exitLoadDetails?.forEach(({ remainingUnits, exitPercentage }) => {
            if (localUnits >= friendlyUnits) return
            if (localUnits < friendlyUnits) {
                if (localUnits + remainingUnits > friendlyUnits) {
                    exitLoad +=
                        ((friendlyUnits - localUnits) * exitPercentage) / 100
                    localUnits += friendlyUnits - localUnits
                } else {
                    exitLoad += (remainingUnits * exitPercentage) / 100
                    localUnits += remainingUnits
                }
            }
        })
        return exitLoad * (holdingDetails?.nav ?? 1)
    }, [exitLoadDetails, holdingDetails?.nav, units])

    return { getExitLoad, exitLoad }
}
