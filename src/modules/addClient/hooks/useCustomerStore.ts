import { EAddClientSteps } from 'src/providers'
import { Nullable } from 'src/utilities'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

interface ICustomerStore {
    isAddClientOpen: boolean
    customerId: Nullable<string>
    isSkippingKyc: boolean
    addClientStepStore: Nullable<EAddClientSteps>
    quotationId: Nullable<string>
    setQuotationId: (quotationId: string) => void
    paymentStatus: Nullable<string>
    setCustomerId: (updateCustomerId: Nullable<string>) => void
    resetStore: () => void
    setIsSkippingKyc: (setIsSkippingKyc: boolean) => void
    setAddClientStepStore: (step: Nullable<EAddClientSteps>) => void
    setPaymentStatus: (paymentStatus: string) => void
}
export const useCustomerStore = create(
    persist<ICustomerStore>(
        (set) => ({
            isAddClientOpen: false,
            customerId: null,
            isSkippingKyc: false,
            quotationId: null,
            setQuotationId: (quotationId: string) => set({ quotationId }),
            setCustomerId: (updateCustomerId: Nullable<string>) =>
                set({
                    customerId: updateCustomerId,
                }),
            addClientStepStore: null,
            setAddClientStepStore: (step: Nullable<EAddClientSteps>) =>
                set({ addClientStepStore: step }),
            resetStore: () => set({ customerId: null, isSkippingKyc: false }),
            setIsSkippingKyc: (isSkippingKyc: boolean) =>
                set({ isSkippingKyc }),
            paymentStatus: null,
            setPaymentStatus: (paymentStatus: string) => set({ paymentStatus }),
        }),
        {
            name: 'customer-storage',
            storage: createJSONStorage(() =>
                window.flutter_inappwebview ? localStorage : sessionStorage
            ),
        }
    )
)
