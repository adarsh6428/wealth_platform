import { ISipDetails } from 'src/utilities'
import { ISTPData, ISWPData } from './FundOperations/type'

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
    const filteredSips = sips?.filter(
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

    const data = filteredSips?.reduce(
        (prev, curr: ISipDetails) => ({
            minimumInstallmentNo:
                prev.minimumInstallmentNo < curr.sipminimuminstallmentnumbers
                    ? prev.minimumInstallmentNo
                    : curr.sipminimuminstallmentnumbers,
            maximumInstallmentNo:
                prev.maximumInstallmentNo > curr.sipmaximuminstallmentnumbers
                    ? prev.maximumInstallmentNo
                    : curr.sipmaximuminstallmentnumbers,
        }),
        {
            minimumInstallmentNo:
                filteredSips?.[0]?.sipminimuminstallmentnumbers ?? 0,
            maximumInstallmentNo:
                filteredSips?.[0]?.sipmaximuminstallmentnumbers ?? 0,
        }
    )

    return {
        minimumInstallmentNo: data?.minimumInstallmentNo ?? 0,
        maximumInstallmentNo: data?.maximumInstallmentNo ?? 0,
    }
}
interface STPInstallmentParams {
    stps?: ISTPData[]
    amount?: number
    frequency?: string
}

export const getSTPInstallment = ({
    stps: data,
    amount,
    frequency,
}: STPInstallmentParams) => {
    const filteredSips = data?.filter(
        ({
            astpOutMaximumInstallmentAmount: maximumInstallmentAmount,
            astpOutMinimumInstallmentAmount: minimumInstallmentAmount,
            astpFrequency: dataFrequency,
        }) => {
            const amountFilter =
                !amount ||
                (amount >= minimumInstallmentAmount &&
                    amount <= maximumInstallmentAmount)
            const frequencyFilter = !frequency || frequency === dataFrequency
            return amountFilter && frequencyFilter
        }
    )

    const filteredData = filteredSips?.reduce(
        (prev, curr: ISTPData) => {
            const minimumInstallmentNumber = curr.astpMinimumInstallmentNumbers
            const maximumInstallmentNumber = curr.astpMaximumInstallmentNumbers
            return {
                minimumInstallmentNo:
                    prev.minimumInstallmentNo < minimumInstallmentNumber
                        ? prev.minimumInstallmentNo
                        : minimumInstallmentNumber,
                maximumInstallmentNo:
                    prev.maximumInstallmentNo > maximumInstallmentNumber
                        ? prev.maximumInstallmentNo
                        : maximumInstallmentNumber,
            }
        },
        {
            minimumInstallmentNo:
                filteredSips?.[0]?.astpMinimumInstallmentNumbers ?? 0,
            maximumInstallmentNo:
                filteredSips?.[0]?.astpMaximumInstallmentNumbers ?? 0,
        }
    )

    return {
        minimumInstallmentNo: filteredData?.minimumInstallmentNo ?? 0,
        maximumInstallmentNo: filteredData?.maximumInstallmentNo ?? 0,
    }
}
interface SWPInstallmentParams {
    swps?: ISWPData[]
    amount?: number
    frequency?: string
}

export const getSWPInstallment = ({
    swps: data,
    amount,
    frequency,
}: SWPInstallmentParams) => {
    const filteredSips = data?.filter(
        ({
            aswpMaximumInstallmentAmount: maximumInstallmentAmount,
            aswpMinimumInstallmentAmount: minimumInstallmentAmount,
            aswpFrequency: dataFrequency,
        }) => {
            const amountFilter =
                !amount ||
                (amount >= minimumInstallmentAmount &&
                    amount <= maximumInstallmentAmount)
            const frequencyFilter = !frequency || frequency === dataFrequency
            return amountFilter && frequencyFilter
        }
    )

    const filteredData = filteredSips?.reduce(
        (prev, curr: ISWPData) => {
            const minimumInstallmentNumber = curr.aswpMinimumInstallmentNumbers
            const maximumInstallmentNumber = curr.aswpMaximumInstallmentNumbers
            return {
                minimumInstallmentNo:
                    prev.minimumInstallmentNo < minimumInstallmentNumber
                        ? prev.minimumInstallmentNo
                        : minimumInstallmentNumber,
                maximumInstallmentNo:
                    prev.maximumInstallmentNo > maximumInstallmentNumber
                        ? prev.maximumInstallmentNo
                        : maximumInstallmentNumber,
            }
        },
        {
            minimumInstallmentNo:
                filteredSips?.[0]?.aswpMinimumInstallmentNumbers ?? 0,
            maximumInstallmentNo:
                filteredSips?.[0]?.aswpMaximumInstallmentNumbers ?? 0,
        }
    )

    return {
        minimumInstallmentNo: filteredData?.minimumInstallmentNo ?? 0,
        maximumInstallmentNo: filteredData?.maximumInstallmentNo ?? 0,
    }
}
