import { useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { IFundDetails } from 'src/utilities'

export const usePaginatedFunds = (filteredFunds: IFundDetails[]) => {
    const [showLoader, setShowLoader] = useState(true)
    const [paginatedFunds, setPaginatedFunds] = usePaginatedState(
        filteredFunds.slice(0, 20)
    )
    const { ref, inView } = useInView({
        onChange: (inView) => {
            if (inView) {
                setPaginatedFunds((prev) => {
                    console.log({ inView, prev: prev.length })
                    const newPaginatedFunds = [
                        ...prev,
                        ...filteredFunds.slice(prev.length, prev.length + 20),
                    ]
                    return newPaginatedFunds
                })
            }
        },
    })

    return { ref, inView, paginatedFunds, showLoader }
}

const usePaginatedState = (
    filteredFunds: IFundDetails[]
): [IFundDetails[], React.Dispatch<React.SetStateAction<IFundDetails[]>>] => {
    const [paginatedFunds, setPaginatedFunds] = useState(
        filteredFunds.slice(0, 20)
    )
    useEffect(() => {
        setPaginatedFunds(filteredFunds.slice(0, 20))
    }, [filteredFunds])
    return [paginatedFunds, setPaginatedFunds]
}
