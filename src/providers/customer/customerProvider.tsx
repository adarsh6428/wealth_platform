import { FC, PropsWithChildren, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { Outlet, useLocation, useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { ICustomer } from 'src/utilities'
import { CustomerContext } from './context'

export const CustomerProvider: FC<PropsWithChildren> = () => {
    const [customerData, setCustomerData] = useState<ICustomer>({} as ICustomer)
    const { customerId } = useParams()
    const { pathname } = useLocation()

    const getCustomer = useQuery(
        ['getCustomerDetails', customerId],
        () =>
            authAxios.get(
                getApiUrl('getCustomerDetails', {
                    customerId: customerId ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const resData = res?.data?.response
                setCustomerData(resData)
            },
            onError: (err) => console.log(err),
            enabled: !!(
                pathname.includes('setupForm') &&
                !customerData?.firstName &&
                customerId
            ),
        }
    )
    const value = useMemo(
        () => ({
            customerData,
            setCustomerData,
            getCustomer,
        }),
        [customerData, getCustomer]
    )
    return (
        <CustomerContext.Provider value={value}>
            <Outlet />
        </CustomerContext.Provider>
    )
}
