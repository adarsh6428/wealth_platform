import { Nullable } from 'src/utilities'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { IAgentLoginAPIData } from '../types'

interface IAgentSessionData extends IAgentLoginAPIData {
    loginTime: Date
}

interface PersistStore {
    agentLoggedInData: Nullable<IAgentSessionData>
    setAgentLoggedInData: (value: Nullable<IAgentLoginAPIData>) => void
    reset: () => void
}

export const useAgentOnboardStore = create(
    persist<PersistStore>(
        (set) => ({
            agentLoggedInData: null,
            setAgentLoggedInData: (value: Nullable<IAgentLoginAPIData>) =>
                set({
                    agentLoggedInData: value
                        ? { ...value, loginTime: new Date() }
                        : null,
                }),
            reset: () => set({ agentLoggedInData: null }),
        }),
        {
            name: 'agent-onboard-storage',
            storage: createJSONStorage(() =>
                window.flutter_inappwebview ? localStorage : sessionStorage
            ),
        }
    )
)
