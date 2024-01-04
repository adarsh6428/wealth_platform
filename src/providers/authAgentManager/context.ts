import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseMutationResult } from 'react-query'
import { ILoginAgentData } from './types'

export interface IAgentManagerAuthContext {
    sendAgentOTP?: UseMutationResult<
        AxiosResponse,
        unknown,
        ILoginAgentData,
        unknown
    >
    verifyAgentOtp?: UseMutationResult<AxiosResponse, unknown, string, unknown>
}
export const AgentManagerAuthContext = createContext<IAgentManagerAuthContext>(
    {}
)
export const useAgentManagerAuth = () => useContext(AgentManagerAuthContext)
