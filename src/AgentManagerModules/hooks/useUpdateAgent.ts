import { useMutation } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'

interface User {
    userId: string
    firstName?: string
    lastName?: string
    mobileNumber?: string
    emailId?: string
    irdaCertificateCode?: string
    panNumber?: string
    source?: string
    pswdexpireshon?: string
    mpin?: string
    deviceid?: string
    version?: string
    platform?: string
    password?: string
    lastlogouttime?: string
    lastlogintime?: string
    islogin?: boolean
    createdon?: string
    createdby?: number
    updatedon?: string
    updatedby?: number
    activesessionid?: string
    stagecode?: string
    statuscode?: string
    aadharNo?: string
    dob?: string
    gender?: string
    description?: string
    roleCode?: string
    platRoleCode?: string
    loggedUserID: string
}

export const useUpdateAgent = () => {
    const updateAgentDetail = useMutation(
        ['updateAgentDetail'],
        (values: User) => authAxios.post(getApiUrl('updateAgentDetail'), values)
    )

    return {
        updateAgentDetail,
    }
}
