import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { useLocation, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'

interface ITransacInProg {
    fundName: string
    amount: number
    date: string
    type: string
    sipdate: Date
    freqencyType?: string
}

export const useTransaction = () => {
    const [transacInProgressResp, setTransacInProgressResp] = useState<
        ITransacInProg[]
    >([])
    const [allTransactionAPIResp, setAllTransactionAPIResp] = useState<
        ITransacInProg[]
    >([])
    const { customerId, BSEStarClientCode } = useParams()
    const [searchParam] = useSearchParams()
    const clientCode = searchParam.get('clientCode')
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
            enabled: pathname.includes('holdings') && !!BSEStarClientCode,
        }
    )
    const getAllTransactions = useQuery(
        ['AllTransactions'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('AllTransactions', {
                    clientCode: clientCode ?? BSEStarClientCode ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const resData = res?.data.response
                setAllTransactionAPIResp(resData)
            },
            onError: (error: AxiosError) => console.log(error),
            // enabled: pathname.includes('allTransactions') && !!clientCode,
        }
    )

    return {
        transacInProgressResp,
        transactionInProgress,
        allTransactionAPIResp,
        getAllTransactions,
    }
}
