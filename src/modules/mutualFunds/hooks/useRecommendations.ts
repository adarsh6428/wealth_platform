import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { FnaSteps } from 'src/providers'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import { IClientGoals } from 'src/utilities'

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
    custFnaResponse?: FnaData[]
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
    const [goals, setGoals] = useState<IClientGoals>()
    const [fna, setFna] = useState<IClientFna[]>([])

    const { customerId } = useParams()

    const getClientGoals = useQuery(
        ['getGoals'],
        (): Promise<AxiosResponse | null> => {
            if (customerId) {
                return authAxios.get(getApiUrl('getGoals', { customerId }))
            }
            return Promise.resolve(null)
        },
        {
            onSuccess: (res) => {
                const resData = res?.data.response
                setGoals(resData)
            },
            onError: (error: AxiosError) => console.log(error),
            enabled: !goals,
        }
    )

    const getClientFna = useQuery(
        ['getcustomerfnas'],
        (): Promise<AxiosResponse | null> => {
            if (customerId) {
                return authAxios.get(
                    getApiUrl('getcustomerfnas', { customerId })
                )
            }
            return Promise.resolve(null)
        },
        {
            onSuccess: (res) => {
                const resData: IFnaResponse = res?.data.response
                const newFnaData =
                    resData?.custFnaResponse?.map((fna) => ({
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
            enabled: fna.length === 0,
        }
    )

    return { goals, fna }
}

const dummyData: IClientGoals = {
    lifeStageID: 'YS',
    customerId: 'CUST00000007',
    riskProfile: 'LRMR',
    addedBy: 'CUST00000007',
    goalsDetails: [
        {
            goalId: 'DH',
            goalName: 'Dream House',
            isSkipped: false,
            input: '{"investments":"99999","goalAmount":"999999","futureYear":"2030-11-15T18:30:00.000Z"}',
            output: '{"targetAmount":900000,"totalAmountWithInflation":1206086,"monthlyInvestment":66972,"yearsOfInvestment":6,"currentSavings":99999,"goalAmount":999999}',
            totalRequirement: 999999,
            existingFund: 99999,
            currentGoalValue: 900000,
            futureGoalValue: 1206086,
            newInvestmentValue: 66972,
            timeToAccomplish: 0,
            pendingGap: 1206086,
            percentCompletion: 0,
            originalGap: 1206086,
        },
        {
            goalId: 'DC',
            goalName: 'Dream Car',
            isSkipped: false,
            input: '{"investments":"9888","goalAmount":"9898998","futureYear":"2031-11-15T18:30:00.000Z"}',
            output: '{"targetAmount":9889110,"totalAmountWithInflation":13914971,"monthlyInvestment":722129,"yearsOfInvestment":7,"currentSavings":9888,"goalAmount":9898998}',
            totalRequirement: 9898998,
            existingFund: 9888,
            currentGoalValue: 9889110,
            futureGoalValue: 13914971,
            newInvestmentValue: 722129,
            timeToAccomplish: 0,
            pendingGap: 13914971,
            percentCompletion: 0,
            originalGap: 13914971,
        },
        {
            goalId: 'VP',
            goalName: 'Vacation Planning',
            isSkipped: false,
            input: '{"investments":"700","futureYear":"2026-11-15T18:30:00.000Z","goalAmount":"9976"}',
            output: '{"targetAmount":9276,"totalAmountWithInflation":10227,"monthlyInvestment":744,"yearsOfInvestment":2,"currentSavings":700,"goalAmount":9976}',
            totalRequirement: 9976,
            existingFund: 700,
            currentGoalValue: 9276,
            futureGoalValue: 10227,
            newInvestmentValue: 744,
            timeToAccomplish: 0,
            pendingGap: 10227,
            percentCompletion: 10,
            originalGap: 10227,
        },
    ],
}
