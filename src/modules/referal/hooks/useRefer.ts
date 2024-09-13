import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useLoginStore } from 'src/providers'
import { ISaveAgentMasterData, Nullable, RoleMasterData } from 'src/utilities'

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

interface IReferralReminder {
    userId: string
    statusCode: string
}

export const useRefer = () => {
    const [referData, setReferData] = useState<Nullable<ICommissionData>>(null)
    const { loggedInData: userLoggedInData } = useLoginStore()
    const sendReferredData = useQuery(
        ['getReferredData'],
        () =>
            authAxios.post(getApiUrl('getReferredData'), {
                pageName: 'REFERRAL',
                stageCode: 'ALL',
                pageIndex: '0',
                pageSize: '20',
                loggedUserID: userLoggedInData?.userid,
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

    const UpdateUserStatusForInviteAgain = useMutation(
        ['updateUserStatusForInviteAgain'],
        (userId: string) =>
            authAxios.get(
                getApiUrl('updateUserStatusForInviteAgain', {
                    userId,
                })
            ),
        {
            onSuccess: () => {
                sendReferredData.refetch()
            },
        }
    )

    const updateAgent = useMutation(
        ['updateAgent'],
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (values: any) => authAxios.post(getApiUrl('updateAgent'), values),
        {
            onSuccess: () => {
                sendReferredData.refetch()
            },
        }
    )

    const useSaveAgentUserData = useMutation(
        ['saveAgentUserMaster'],
        (values: ISaveAgentMasterData) =>
            authAxios.post(getApiUrl('saveAgentUserMaster'), values),
        {
            onSuccess: () => {
                sendReferredData.refetch()
            },
        }
    )

    const referralReminder = useMutation(
        ['sendOnboarding'],
        (values: IReferralReminder) =>
            authAxios.get(
                getApiUrl('sendOnboarding', {
                    userid: values.userId ?? '',
                    statuscode: values.statusCode,
                })
            )
    )

    const [roleMasterData, setRoleMasterData] = useState<RoleMasterData[]>([])
    const getRoleMasterData = useQuery(
        ['getRoleMasterData'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getRoleMasterData', {
                    userid: userLoggedInData?.userid ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                setRoleMasterData(res.data.response)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
            enabled: Boolean(userLoggedInData?.userid),
        }
    )

    return {
        sendReferredData,
        GetCommissionDetailsByAgentId,
        UpdateUserStatusForInviteAgain,
        referData,
        useSaveAgentUserData,
        roleMasterData,
        updateAgent,
        getRoleMasterData,
        referralReminder,
    }
}
