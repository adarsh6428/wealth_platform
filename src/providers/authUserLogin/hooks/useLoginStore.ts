import { Nullable } from 'src/utilities'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { IUserLoginAPIData } from '../types'

export interface IUserSessionData extends IUserLoginAPIData {
    loginTime?: Nullable<Date>
}

export interface PersistStore {
    loggedInData: Nullable<IUserSessionData>
    setLoggedInData: (value: Nullable<IUserSessionData>) => void
    // updateLoginTime: () => void // --not used
    reset: () => void
    expireLogin: () => void
}
export const useLoginStore = create(
    persist<PersistStore>(
        (set) => ({
            loggedInData: null,
            setLoggedInData: (value: Nullable<IUserSessionData>) =>
                set({
                    loggedInData: value
                        ? { loginTime: new Date(), ...value }
                        : null,
                }),
            updateLoginTime: () =>
                set((state) => {
                    if (state.loggedInData) {
                        return {
                            loggedInData: {
                                ...state.loggedInData,
                                loginTime: new Date(),
                            },
                        }
                    }
                    return state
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
            name: 'user-login-storage',
            storage: createJSONStorage(() =>
                window.flutter_inappwebview ? localStorage : sessionStorage
            ),
        }
    )
)
