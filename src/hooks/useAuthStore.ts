import { ITokenDetails, Nullable } from 'src/utilities'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

interface PersistStore {
    tokenDetails: Nullable<ITokenDetails>
    setTokenDetails: (value: Nullable<ITokenDetails>) => void
    reset: () => void
}

// unused store
export const useAuthStore = create(
    persist<PersistStore>(
        (set) => ({
            tokenDetails: null,
            setTokenDetails: (value: Nullable<ITokenDetails>) =>
                set({
                    tokenDetails: value,
                }),
            reset: () => set({ tokenDetails: null }),
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() =>
                window.flutter_inappwebview ? localStorage : sessionStorage
            ),
        }
    )
)
