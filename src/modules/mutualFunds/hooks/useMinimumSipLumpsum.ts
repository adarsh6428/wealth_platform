import { useMemo } from 'react'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import { ILumpSumDetails, ISipDetails } from 'src/utilities'

export const useMinimumSipLumpsum = () => {
    const { investmentOptionsDetails } = useMutualFundsContext()
    const {
        minimumLumpsumAmount,
        minimumSipAmount,
        maximumLumpsumAmount,
        maximumSipAmount,
    } = useMemo(() => {
        const sip = investmentOptionsDetails?.sips?.reduce(
            (prev, curr: ISipDetails) => ({
                minimumSipAmount:
                    prev.minimumSipAmount < curr.sipminimuminstallmentamount
                        ? prev.minimumSipAmount
                        : curr.sipminimuminstallmentamount,
                maximumSipAmount:
                    prev.maximumSipAmount > curr.sipmaximuminstallmentamount
                        ? prev.maximumSipAmount
                        : curr.sipmaximuminstallmentamount,
            }),
            {
                minimumSipAmount:
                    investmentOptionsDetails?.sips[0]
                        ?.sipminimuminstallmentamount ?? 0,
                maximumSipAmount:
                    investmentOptionsDetails?.sips[0]
                        ?.sipmaximuminstallmentamount ?? 0,
            }
        )

        const lumpsum = investmentOptionsDetails?.lumpsums?.reduce(
            (prev, curr: ILumpSumDetails) => ({
                minimumLumpsumAmount:
                    prev.minimumLumpsumAmount < curr.minimumpurchaseamount
                        ? prev.minimumLumpsumAmount
                        : curr.minimumpurchaseamount,
                maximumLumpsumAmount:
                    prev.maximumLumpsumAmount > curr.maximumpurchaseamount
                        ? prev.maximumLumpsumAmount
                        : curr.maximumpurchaseamount,
            }),
            {
                minimumLumpsumAmount:
                    investmentOptionsDetails?.lumpsums[0]
                        ?.minimumpurchaseamount ?? 0,
                maximumLumpsumAmount:
                    investmentOptionsDetails?.lumpsums[0]
                        ?.maximumpurchaseamount ?? 0,
            }
        )

        return {
            minimumSipAmount: sip?.minimumSipAmount ?? 0,
            maximumSipAmount: sip?.maximumSipAmount ?? 0,
            minimumLumpsumAmount: lumpsum?.minimumLumpsumAmount ?? 0,
            maximumLumpsumAmount: lumpsum?.maximumLumpsumAmount ?? 0,
        }
    }, [investmentOptionsDetails])

    return {
        minimumLumpsumAmount,
        minimumSipAmount,
        maximumLumpsumAmount,
        maximumSipAmount,
    }
}
