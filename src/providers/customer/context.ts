import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseQueryResult } from 'react-query'
import { ICustomerAllDetails, Nullable } from 'src/utilities'

export interface ICustomerContext {
    getCustomer: UseQueryResult<AxiosResponse | null, unknown>
    customerData: Nullable<ICustomerAllDetails>
    setCustomerData: React.Dispatch<
        React.SetStateAction<Nullable<ICustomerAllDetails>>
    >
    bankAddress: string
    fullAddress: string
    userAge: number
    profilePhoto: string
    permanentAddress?: ICustomerAllDetails['customerAddresses'][number]
    communicationAddress?: ICustomerAllDetails['customerAddresses'][number]
}
export const CustomerContext = createContext<ICustomerContext>({
    getCustomer: {} as UseQueryResult<AxiosResponse | null, unknown>,
    customerData: null,
    setCustomerData: () => {},
    bankAddress: '',
    fullAddress: '',
    userAge: 0,
    profilePhoto: '/assets/icons/addUserIcon.svg',
})
export const useCustomerContext = () => useContext(CustomerContext)
