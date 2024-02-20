import { IAgentLoginAPIData } from 'src/providers'
import { Nullable } from 'src/utilities'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

interface IAgentSessionData extends IAgentLoginAPIData {
    loginTime: Date
}

interface PersistStore {
    agentLoggedInData: Nullable<IAgentSessionData>
    setAgentLoggedInData: (value: Nullable<IAgentLoginAPIData>) => void
    reset: () => void
}

export const useAgentManagerStore = create(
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
            name: 'agent-manager-storage',
            storage: createJSONStorage(() =>
                window.flutter_inappwebview ? localStorage : sessionStorage
            ),
        }
    )
)
