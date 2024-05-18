import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentManagerStore } from 'src/providers'

interface IUpdateBulkArguments {
    updateType: string
    statuscode?: string
    assigendTo?: string
    loggedUserID: string
    lstUserID: string[]
}

interface AllAgentUser {
    id: number
    userId: string
    firstName: string
    lastName: string
    mobileNumber: string
    emailId: string
    irdaCertificateCode: string | null
    panNumber: string
    source: string
    pswdexpireson: string | null
    mpin: string | null
    deviceid: string | null
    version: string | null
    platform: string | null
    password: string | null
    lastlogouttime: string | null
    lastlogintime: string | null
    islogin: string | null
    createdon: string | null
    updatedon: string | null
    updatedby: string | null
    activesessionid: string | null
    stagecode: string | null
    statuscode: string | null
    aadharNo: string | null
    dob: string | null
    gender: string | null
    description: string | null
    channelid: string | null
    assignedto: string | null
    assignedby: string | null
    createdby: string | null
}

export const useUpdateBulkStatus = () => {
    const { loggedInData: agentLoggedInData } = useAgentManagerStore()

    const saveAdminBulkStatus = useMutation(
        ['updateUserStatusinBulk'],
        (values: IUpdateBulkArguments) =>
            authAxios.post(getApiUrl('updateUserStatusinBulk'), values)
    )

    const [allAgentsList, setAllAgentsList] = useState<AllAgentUser[]>([])

    const getAssigneAgentManager = useQuery(
        ['getAllAgentManager'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getAllAgentManager', {
                    userId: agentLoggedInData?.userid ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                setAllAgentsList(res.data.response)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
            enabled: Boolean(agentLoggedInData?.userid),
        }
    )

    return {
        saveAdminBulkStatus,
        getAssigneAgentManager,
        allAgentsList,
    }
}
