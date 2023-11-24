import React, { useCallback, useEffect, useState } from 'react'
import { IFundDetails } from 'src/utilities'

export const useShowMorePage = (filteredFunds: IFundDetails[]) => {
    const [paginatedFunds, setPaginatedFunds] = usePaginatedState(
        filteredFunds.slice(0, 20)
    )

    const handleNextPage = useCallback(() => {
        setPaginatedFunds((prev) => {
            const newPage = filteredFunds.slice(prev.length, prev.length + 20)
            return [...prev, ...newPage]
        })
    }, [filteredFunds, setPaginatedFunds])

    return { handleNextPage, paginatedFunds }
}

const usePaginatedState = (
    filteredFunds: IFundDetails[]
): [IFundDetails[], React.Dispatch<React.SetStateAction<IFundDetails[]>>] => {
    const [paginatedFunds, setPaginatedFunds] = useState(
        filteredFunds.slice(0, 20)
    )
    useEffect(() => {
        console.log('filteredFunds')
        setPaginatedFunds(filteredFunds.slice(0, 20))
    }, [filteredFunds])
    return [paginatedFunds, setPaginatedFunds]
}
