import { useMemo } from 'react'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import { ISipDetails, ILumpSumDetails } from 'src/utilities'

export const useMinimumSipLumpsum = () => {
    const { investmentOptionsDetails } = useMutualFundsContext()
    const { minimumLumpsumAmount, minimumSipAmount } = useMemo(() => {
        const minimumSipAmount = investmentOptionsDetails?.sips?.reduce(
            (prev: number, curr: ISipDetails) =>
                prev < curr.sipminimuminstallmentamount
                    ? prev
                    : curr.sipminimuminstallmentamount,
            investmentOptionsDetails?.sips[0]?.sipminimuminstallmentamount ?? 0
        )

        const minimumLumpsumAmount = investmentOptionsDetails?.lumpsums?.reduce(
            (prev: number, curr: ILumpSumDetails) =>
                prev < curr.minimumpurchaseamount
                    ? prev
                    : curr.minimumpurchaseamount,
            investmentOptionsDetails?.lumpsums[0]?.minimumpurchaseamount ?? 0
        )

        return { minimumLumpsumAmount, minimumSipAmount }
    }, [investmentOptionsDetails])

    return { minimumLumpsumAmount, minimumSipAmount }
}
