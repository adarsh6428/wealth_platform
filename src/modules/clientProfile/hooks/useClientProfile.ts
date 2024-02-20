import { useState } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { IClientGoals } from 'src/utilities'

export const useClientProfile = () => {
    const [areGoalsPending, setAreGoalsPending] = useState<boolean>(true)
    const { customerId } = useParams()
    const getClientGoals = useQuery(
        ['getGoals'],
        () =>
            authAxios.get(
                getApiUrl('getGoals', { customerId: customerId ?? '' })
            ),
        {
            onSuccess: (res) => {
                const resData: IClientGoals = res.data.response
                const planningPending = resData.goalsDetails.some(
                    (goal) => goal.goalId !== 'RE' && !goal.isSkipped
                )
                setAreGoalsPending(planningPending)
            },
        }
    )
    return { areGoalsPending }
}
