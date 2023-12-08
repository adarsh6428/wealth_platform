import { useMemo } from 'react'
import { FieldValues, UseFormReturn } from 'react-hook-form'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import { ISipDetails } from 'src/utilities'

export const useSIPInstallmentRange = () => {
    const { investmentOptionsDetails } = useMutualFundsContext()
    const { minimumInstallmentNo, maximumInstallmentNo } = useMemo(() => {
        const sip = investmentOptionsDetails?.sips?.reduce(
            (prev, curr: ISipDetails) => ({
                minimumInstallmentNo:
                    prev.minimumInstallmentNo <
                    curr.sipminimuminstallmentnumbers
                        ? prev.minimumInstallmentNo
                        : curr.sipminimuminstallmentnumbers,
                maximumInstallmentNo:
                    prev.maximumInstallmentNo >
                    curr.sipmaximuminstallmentnumbers
                        ? prev.maximumInstallmentNo
                        : curr.sipmaximuminstallmentnumbers,
            }),
            {
                minimumInstallmentNo:
                    investmentOptionsDetails?.sips[0]
                        ?.sipminimuminstallmentnumbers ?? 0,
                maximumInstallmentNo:
                    investmentOptionsDetails?.sips[0]
                        ?.sipmaximuminstallmentnumbers ?? 0,
            }
        )

        return {
            minimumInstallmentNo: sip?.minimumInstallmentNo ?? 0,
            maximumInstallmentNo: sip?.maximumInstallmentNo ?? 0,
        }
    }, [investmentOptionsDetails])

    return {
        minimumInstallmentNo,
        maximumInstallmentNo,
    }
}
