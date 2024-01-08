import { Nullable } from 'src/utilities'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { IUserLoginAPIData } from '../types'

interface IUserSessionData extends IUserLoginAPIData {
    loginTime: Date
}

interface PersistStore {
    userLoggedInData: Nullable<IUserSessionData>
    setUserLoggedInData: (value: Nullable<IUserLoginAPIData>) => void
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
