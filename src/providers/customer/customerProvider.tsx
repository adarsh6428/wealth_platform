import { differenceInYears } from 'date-fns'
import { FC, PropsWithChildren, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { Outlet, useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useCustomerStore } from 'src/modules/addClient/hooks'
import { ICustomerAllDetails, Nullable } from 'src/utilities'
import { countryMasters, stateMasters } from 'src/utilities/masters'
import { CustomerContext } from './context'

export const CustomerProvider: FC<PropsWithChildren> = () => {
    const [customerData, setCustomerData] =
        useState<Nullable<ICustomerAllDetails>>(null)
    const { customerId } = useParams()
    const { customerId: clientId } = useCustomerStore()
    const id = clientId
    const getCustomer = useQuery(
        ['getCustomerAllDetails', customerId],
        () =>
            authAxios.get(
                getApiUrl('getCustomerAllDetails', {
                    customerId: customerId ?? id ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const resData = res?.data?.response
                setCustomerData(resData)
            },
            onError: (err) => console.log(err),
            enabled: !!customerId || !!id,
        }
    )
    const { bankAddress, fullAddress, userAge, profilePhoto } = useMemo(() => {
        let fullAddress = ''
        let bankAddress = ''
        if (!customerData?.customerAddresses) fullAddress = ''
        const addressFields = [
            'addressLine1',
            'addressLine2',
            'cityName',
            'stateName',
            'countryName',
            'pinCode',
        ]

        const permanentAddress =
            customerData?.customerAddresses?.find(
                (address) => address.addressType === 'Permanent'
            ) ?? {}
        if (permanentAddress) {
            fullAddress = Object.entries(permanentAddress)
                .filter(([key]) => addressFields?.includes(key))
                ?.map(([key, value]) =>
                    key === 'stateName'
                        ? stateMasters.find((item) => item.value === value)
                              ?.label
                        : value
                )
                ?.join(', ')
        } else {
            fullAddress = 'Not Available'
        }

        const userAge = differenceInYears(
            new Date(),
            new Date(customerData?.dob ?? new Date())
        )

        const primaryBankAccount = customerData?.bankDetails?.find(
            (bank) => bank.isPrimary
        )

        if (!primaryBankAccount?.branchCountry) {
            bankAddress = ''
        }
        const orderedBankAddress = {
            branchAddress: primaryBankAccount?.branchAddress,
            branchCity: primaryBankAccount?.branchCity,
            branchState: stateMasters.find(
                (state) => state.value === primaryBankAccount?.branchState
            )?.label,
            branchCountry:
                countryMasters.find(
                    (country) =>
                        country.value === primaryBankAccount?.branchCountry
                )?.label ?? 'India',
            branchCode: primaryBankAccount?.branchCode,
        }

        bankAddress = Object.entries(orderedBankAddress)
            .filter(([_, value]) => !!value)
            .map(([_, value]) => value)
            .join(', ')
        const profilePhoto =
            customerData?.docDetails?.find((doc) => doc.shortname === 'CPHO')
                ?.docpath ?? '/assets/icons/addUserIcon.svg'

        return { fullAddress, userAge, bankAddress, profilePhoto }
    }, [customerData])

    const value = useMemo(
        () => ({
            customerData,
            setCustomerData,
            getCustomer,
            bankAddress,
            fullAddress,
            userAge,
            profilePhoto,
        }),
        [
            bankAddress,
            customerData,
            fullAddress,
            getCustomer,
            profilePhoto,
            userAge,
        ]
    )

    return (
        <CustomerContext.Provider value={value}>
            <Outlet />
        </CustomerContext.Provider>
    )
}
