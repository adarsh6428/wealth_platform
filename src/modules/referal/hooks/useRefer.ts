import { useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { Nullable } from 'src/utilities'

export interface IUserReferralResponse {
    userId: string
    firstName: string
    lastName: string
    roleName: string
    stageName: string
    stageCode: string
    subStageCode: string
    createdon: string // Should be a Date object if possible
    agentCommissionAmount: number | null
}

export interface ICommissionData {
    commissionAmount: number
    totalAgents: number
    activeAgents: number
    activeAgentsNeeded: number
    userReferralResponse: IUserReferralResponse[]
}

export const useRefer = () => {
    const [referData, setReferData] = useState<Nullable<ICommissionData>>(null)
    const sendReferredData = useQuery(
        ['getReferredData'],
        () =>
            authAxios.post(getApiUrl('getReferredData'), {
                pageName: 'REFERRAL',
                stageCode: 'ALL',
                pageIndex: '0',
                pageSize: '20',
                loggedUserID: 'US654321',
            }),
        {
            onSuccess: (res) => {
                setReferData(res.data.response)
            },
            onError: (error) => console.error(error),
        }
    )

    const GetCommissionDetailsByAgentId = useMutation(
        ['getCommissionDetailsByAgentId'],
        (userId: string) =>
            authAxios.get(
                getApiUrl('getCommissionDetailsByAgentId', {
                    userId,
                })
            )
    )

    return {
        sendReferredData,
        GetCommissionDetailsByAgentId,
        referData,
    }
}
