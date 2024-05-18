import { useMemo } from 'react'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import { getSipInstallment } from '../mutualfund.helpers'

interface UseSIPInstallmentRangeProps {
    amount?: number
    frequency?: string
}

export const useSIPInstallmentRange = ({
    amount,
    frequency,
}: UseSIPInstallmentRangeProps) => {
    const { investmentOptionsDetails } = useMutualFundsContext()
    const { minimumInstallmentNo, maximumInstallmentNo } = useMemo(
        () =>
            getSipInstallment({
                sips: investmentOptionsDetails?.sips,
                amount,
                frequency,
            }),

        [amount, frequency, investmentOptionsDetails?.sips]
    )

    return {
        minimumInstallmentNo,
        maximumInstallmentNo,
    }
}
