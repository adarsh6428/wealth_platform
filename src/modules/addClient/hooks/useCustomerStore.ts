import { Nullable } from 'src/utilities'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

interface ICustomerStore {
    customerId: Nullable<string>
    setCustomerId: (updateCustomerId: Nullable<string>) => void
    resetStore: () => void
}
export const useCustomerStore = create(
    persist<ICustomerStore>(
        (set) => ({
            customerId: null,
            setCustomerId: (updateCustomerId: Nullable<string>) =>
                set({
                    customerId: updateCustomerId,
                }),
            resetStore: () => set({ customerId: null }),
        }),
        {
            name: 'customer-storage',
            storage: createJSONStorage(() =>
                window.flutter_inappwebview ? localStorage : sessionStorage
            ),
        }
    )
)
