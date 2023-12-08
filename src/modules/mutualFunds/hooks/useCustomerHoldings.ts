import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { useLocation, useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'

interface IHoldingsResp {
    currentValue: number
    differenceInValue: number
    fundName: string
    totalAmount: number
    xirr: number
}

export const useCustomerHoldings = () => {
    const [holdings, setHoldingsResp] = useState<IHoldingsResp[]>([])
    const { customerId, BSEStarClientCode } = useParams()
    const { pathname } = useLocation()

    const CustomerHoldings = useQuery(
        ['CustomerHoldings'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('CustomerHoldings', {
                    BSEStarClientCode: BSEStarClientCode ?? '',
                })
            ),

        {
            onSuccess: (res) => {
                const resData = res?.data.response
                setHoldingsResp(resData)
            },
            onError: (error: AxiosError) => console.log(error),
            enabled: pathname.includes('holdings') && !!BSEStarClientCode,
        }
    )

    return { holdings, CustomerHoldings }
}
