import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseMutationResult } from 'react-query'
import { ILoginAgentData, IVerifyAgentOTP } from './types'

export interface IAgentOnboardAuthContext {
    sendAgentOTP?: UseMutationResult<
        AxiosResponse,
        unknown,
        ILoginAgentData,
        unknown
    >
    verifyAgentOtp?: UseMutationResult<
        AxiosResponse,
        unknown,
        IVerifyAgentOTP,
        unknown
    >
}
export const AgentOnboardAuthContext = createContext<IAgentOnboardAuthContext>(
    {}
)
export const useAgentOnboardAuth = () => useContext(AgentOnboardAuthContext)
