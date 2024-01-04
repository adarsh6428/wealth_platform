import { createContext, useContext } from 'react'
import { IagentDetails } from 'src/utilities'

interface IAgentBoarding {
    agentDetailAPI?: IagentDetails
    setAgentDetailAPI: React.Dispatch<
        React.SetStateAction<IagentDetails | undefined>
    >
}

export const UserLoginContext = createContext<IAgentBoarding>({
    setAgentDetailAPI: () => {},
})

export const useUserLoginContext = () => useContext(UserLoginContext)
