import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { FnaSteps } from 'src/providers'
import { Goal, IClientGoals, Nullable } from 'src/utilities'

export interface IClientFna {
    customerId?: string
    fnaId?: string
    fnaName?: string
    inputJson?: string
    outputJson?: string
    fNAScore?: number
    completionPercentage?: number
}

interface IFnaResponse {
    custFNAList?: FnaData[]
    custFnaScore?: number
    custFnaComplPercent?: number
}

interface FnaData {
    fnaId?: string
    input?: string
    output?: string
    score?: number
}
export const useRecommendations = () => {
    const [searchParam, setSearchParam] = useSearchParams()
    const [selectedGoal, setSelectedGoal] = useState<Nullable<Goal>>(null)
    const [goals, setGoals] = useState<IClientGoals>()
    const [fna, setFna] = useState<IClientFna[]>([])

    const goalId = searchParam.get('goalId')
    const { customerId } = useParams()

    const getClientGoals = useQuery(
        ['getGoals'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getGoals', { customerId: customerId ?? '' })
            ),

        {
            onSuccess: (res) => {
                const resData = res?.data.response as IClientGoals
                setGoals(resData)
                if (goalId) {
                    const selectedGoal = resData?.goalsDetails?.find(
                        (goal) => goal.goalId === goalId
                    )
                    setSelectedGoal(selectedGoal ?? null)
                }
            },
            onError: (error: AxiosError) => console.log(error),
            enabled: !goals && !!customerId,
        }
    )
    const getClientFna = useQuery(
        ['getCustomerFNAs', customerId],
        ({ queryKey }) =>
            authAxios.get(
                getApiUrl('getCustomerFNAs', { customerId: queryKey[1] ?? '' })
            ),
        {
            onSuccess: (res) => {
                const resData: IFnaResponse = res?.data.response
                const newFnaData =
                    resData?.custFNAList?.map((fna) => ({
                        customerId,
                        fnaId: fna?.fnaId,
                        fnaName: FnaSteps.find((item) => item.id === fna?.fnaId)
                            ?.title,
                        inputJson: fna?.input,
                        outputJson: fna?.output,
                        fNAScore: fna?.score ?? 0,
                        completionPercentage: resData?.custFnaComplPercent,
                    })) ?? []

                setFna((prev) => [...prev, ...newFnaData])
            },
            onError: (error: AxiosError) => console.log(error),
            enabled: fna.length === 0 && !!customerId,
        }
    )
    return {
        goals,
        fna,
        getClientFna,
        getClientGoals,
        selectedGoal,
        setSelectedGoal,
    }
}
