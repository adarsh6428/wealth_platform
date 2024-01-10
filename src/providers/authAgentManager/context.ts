import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseMutationResult } from 'react-query'
import { ILoginAgentManagerData } from '..'

export interface IAgentManagerAuthContext {
    sendAgentOTP?: UseMutationResult<
        AxiosResponse,
        unknown,
        ILoginAgentManagerData,
        unknown
    >
    verifyAgentOtp?: UseMutationResult<AxiosResponse, unknown, string, unknown>
}
export const AgentManagerAuthContext = createContext<IAgentManagerAuthContext>(
    {}
)
export const useAgentManagerAuth = () => useContext(AgentManagerAuthContext)
