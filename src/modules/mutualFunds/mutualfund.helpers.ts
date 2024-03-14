import { ISipDetails } from 'src/utilities'

interface SipInstallmentParams {
    sips?: ISipDetails[]
    amount?: number
    frequency?: string
}

export const getSipInstallment = ({
    sips,
    amount,
    frequency,
}: SipInstallmentParams) => {
    const filteredSips = sips
        ?.filter(
            ({
                sipmaximuminstallmentamount,
                sipminimuminstallmentamount,
                sipfrequency,
            }) => {
                const amountFilter =
                    !amount ||
                    (amount >= sipminimuminstallmentamount &&
                        amount <= sipmaximuminstallmentamount)
                const frequencyFilter = !frequency || frequency === sipfrequency
                return amountFilter && frequencyFilter
            }
        )
        ?.reduce(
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
                    sips?.[0]?.sipminimuminstallmentnumbers ?? 0,
                maximumInstallmentNo:
                    sips?.[0]?.sipmaximuminstallmentnumbers ?? 0,
            }
        )

    return {
        minimumInstallmentNo: filteredSips?.minimumInstallmentNo ?? 0,
        maximumInstallmentNo: filteredSips?.maximumInstallmentNo ?? 0,
    }
}
