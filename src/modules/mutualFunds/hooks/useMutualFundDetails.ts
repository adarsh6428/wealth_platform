import { AxiosResponse } from 'axios'
import { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import {
    IFundInfo,
    ILumpSumDetails,
    ISipDetails,
    Nullable,
} from 'src/utilities'

export const useMutualFundDetails = () => {
    const [fundDetails, setFundDetails] = useState<Nullable<IFundInfo>>()

    const { fundId } = useParams()
    const { investmentOptionsDetails } = useMutualFundsContext()

    const getMutualFundDetails = useQuery(
        ['getMutualFundDetails'],
        (): Promise<AxiosResponse | null> => {
            if (fundId) {
                return authAxios.get(
                    getApiUrl('getMutualFundDetails', { fundId })
                )
            }
            return Promise.resolve(null)
        },

        {
            onSuccess: (res) => {
                setFundDetails(res?.data.response[0])
            },
            onError: (error) => console.log(error),
            enabled: !fundDetails,
        }
    )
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
    console.log({
        minimumLumpsumAmount,
        minimumSipAmount,
        investmentOptionsDetails,
    })

    return { fundDetails, minimumLumpsumAmount, minimumSipAmount }
}
