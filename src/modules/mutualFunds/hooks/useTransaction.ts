import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { useLocation, useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'

interface ITransacInProg {
    fundName: string
    amount: number
    date: string
    type: string
    sipdate: Date
    freqencyType: string
}

export const useTransaction = () => {
    const [transacInProgressResp, setTransacInProgressResp] = useState<
        ITransacInProg[]
    >([])
    const { customerId, BSEStarClientCode } = useParams()
    const { pathname } = useLocation()

    const transactionInProgress = useQuery(
        ['transactionInProgress'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('transactionInProgress', {
                    BSEStarClientCode: BSEStarClientCode ?? '',
                })
            ),

        {
            onSuccess: (res) => {
                const resData = res?.data.response
                setTransacInProgressResp(resData)
            },
            onError: (error: AxiosError) => console.log(error),
            enabled:
                pathname.includes('allTransactions') && !!BSEStarClientCode,
        }
    )

    return { transacInProgressResp, transactionInProgress }
}
