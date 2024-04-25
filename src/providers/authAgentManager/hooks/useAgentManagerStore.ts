import { IAgentLoginAPIData } from 'src/providers'
import { Nullable } from 'src/utilities'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

interface IAgentSessionData extends IAgentLoginAPIData {
    loginTime: Nullable<Date>
}

interface PersistStore {
    loggedInData: Nullable<IAgentSessionData>
    setLoggedInData: (value: Nullable<IAgentLoginAPIData>) => void
    reset: () => void
    expireLogin: () => void
}

export const useAgentManagerStore = create(
    persist<PersistStore>(
        (set) => ({
            loggedInData: null,
            setLoggedInData: (value: Nullable<IAgentLoginAPIData>) =>
                set({
                    loggedInData: value
                        ? { ...value, loginTime: new Date() }
                        : null,
                }),
            expireLogin: () =>
                set((state) => {
                    if (state.loggedInData) {
                        return {
                            loggedInData: {
                                ...state.loggedInData,
                                loginTime: null,
                            },
                        }
                    }
                    return state
                }),
            reset: () => set({ loggedInData: null }),
        }),
        {
            name: 'agent-manager-storage',
            storage: createJSONStorage(() =>
                window.flutter_inappwebview ? localStorage : sessionStorage
            ),
        }
    )
)
