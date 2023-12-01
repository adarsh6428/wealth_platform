import { createContext, useContext } from 'react'

export interface IAddLeadContext {
    // onKycSubmit: (data: any) => void
    // onKycOtpSubmit: (data: any) => void
}
export const AddClientContext = createContext<IAddLeadContext>({
    onKycSubmit: () => {},
    onKycOtpSubmit: () => {},
})
export const useAddLeadContext = () => useContext(AddClientContext)
