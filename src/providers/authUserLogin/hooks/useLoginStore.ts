import { Nullable } from 'src/utilities'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { IUserLoginAPIData } from '../types'

interface IUserSessionData extends IUserLoginAPIData {
    loginTime: Nullable<Date>
}

interface PersistStore {
    userLoggedInData: Nullable<IUserSessionData>
    setUserLoggedInData: (value: Nullable<IUserLoginAPIData>) => void
    updateLoginTime: () => void
    reset: () => void
    expireLogin: () => void
}
export const useLoginStore = create(
    persist<PersistStore>(
        (set) => ({
            userLoggedInData: null,
            setUserLoggedInData: (value: Nullable<IUserLoginAPIData>) =>
                set({
                    userLoggedInData: value
                        ? { ...value, loginTime: new Date() }
                        : null,
                }),
            updateLoginTime: () =>
                set((state) => {
                    if (state.userLoggedInData) {
                        return {
                            userLoggedInData: {
                                ...state.userLoggedInData,
                                loginTime: new Date(),
                            },
                        }
                    }
                    return state
                }),
            expireLogin: () =>
                set((state) => {
                    if (state.userLoggedInData) {
                        return {
                            userLoggedInData: {
                                ...state.userLoggedInData,
                                loginTime: null,
                            },
                        }
                    }
                    return state
                }),
            reset: () => set({ userLoggedInData: null }),
        }),
        {
            name: 'user-login-storage',
            storage: createJSONStorage(() =>
                window.flutter_inappwebview ? localStorage : sessionStorage
            ),
        }
    )
)
