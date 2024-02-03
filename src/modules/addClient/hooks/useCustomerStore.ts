import { Nullable } from 'src/utilities'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

interface ICustomerStore {
    customerId: Nullable<string>
    isSkippingKyc: boolean
    setCustomerId: (updateCustomerId: Nullable<string>) => void
    resetStore: () => void
    setIsSkippingKyc: (setIsSkippingKyc: boolean) => void
}
export const useCustomerStore = create(
    persist<ICustomerStore>(
        (set) => ({
            customerId: null,
            isSkippingKyc: false,
            setCustomerId: (updateCustomerId: Nullable<string>) =>
                set({
                    customerId: updateCustomerId,
                }),
            resetStore: () => set({ customerId: null, isSkippingKyc: false }),
            setIsSkippingKyc: (isSkippingKyc: boolean) =>
                set({ isSkippingKyc }),
        }),
        {
            name: 'customer-storage',
            storage: createJSONStorage(() =>
                window.flutter_inappwebview ? localStorage : sessionStorage
            ),
        }
    )
)
