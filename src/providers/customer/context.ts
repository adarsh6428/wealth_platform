import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseQueryResult } from 'react-query'
import { ICustomer } from 'src/utilities'

interface ICustomerContext {
    getCustomer: UseQueryResult<AxiosResponse | null, unknown>
    customerData?: ICustomer
    setCustomerData: React.Dispatch<React.SetStateAction<ICustomer | undefined>>
}
export const CustomerContext = createContext<ICustomerContext>({
    getCustomer: {} as UseQueryResult<AxiosResponse | null, unknown>,
    customerData: undefined,
    setCustomerData: () => {},
})
export const useCustomerContext = () => useContext(CustomerContext)
