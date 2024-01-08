import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseMutationResult } from 'react-query'
import { ILoginUserData } from './types'

export interface IUserLoginAuthContext {
    sendAgentOTP?: UseMutationResult<
        AxiosResponse,
        unknown,
        ILoginUserData,
        unknown
    >
    verifyAgentOtp?: UseMutationResult<AxiosResponse, unknown, string, unknown>
}
export const UserLoginAuthContext = createContext<IUserLoginAuthContext>({})
export const useLoginAuth = () => useContext(UserLoginAuthContext)
