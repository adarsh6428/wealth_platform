import { compareDesc, differenceInYears } from 'date-fns'
import { FC, PropsWithChildren, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { Outlet, useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { ProfileShortName } from 'src/modules/addClient/constant'
import { useCustomerStore } from 'src/modules/addClient/hooks'
import { ICustomerAllDetails, IDocDetail, Nullable } from 'src/utilities'
import { countryMasters, stateMasters } from 'src/utilities/masters'
import { CustomerContext } from './context'

export const CustomerProvider: FC<PropsWithChildren> = () => {
    const [customerData, setCustomerData] =
        useState<Nullable<ICustomerAllDetails>>(null)
    const { customerId } = useParams()
    const { customerId: clientId, isAddClientOpen } = useCustomerStore()
    const id = clientId
    const getCustomer = useQuery(
        ['getCustomerAllDetails', customerId, id, isAddClientOpen],
        () =>
            authAxios.get(
                getApiUrl('getCustomerAllDetails', {
                    customerId: isAddClientOpen
                        ? id ?? customerId ?? ''
                        : customerId ?? id ?? '',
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
    const {
        bankAddress,
        fullAddress,
        userAge,
        profilePhoto,
        permanentAddress,
        communicationAddress,
        fnaReportLink,
    } = useMemo(() => {
        let fullAddress = 'Not Available'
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

        const communicationAddress = customerData?.customerAddresses?.find(
            (address) => address.addressType === 'Communication'
        )

        const permanentAddress = customerData?.customerAddresses?.find(
            (address) => address.addressType === 'Permanent'
        )
        if (permanentAddress) {
            fullAddress = Object.entries(permanentAddress)
                .filter(
                    ([key, value]) => addressFields?.includes(key) && !!value
                )
                ?.map(([key, value]) =>
                    key === 'stateName'
                        ? stateMasters.find((item) => item.value === value)
                              ?.label
                        : value
                )
                ?.join(', ')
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
                )?.label ?? primaryBankAccount?.branchCountry,
            branchCode: primaryBankAccount?.branchCode,
        }

        bankAddress = Object.entries(orderedBankAddress)
            .filter(([_, value]) => !!value)
            .map(([_, value]) => value)
            .join(', ')
        const profilePhoto =
            customerData?.docDetails?.find(
                (doc) => doc.shortname === ProfileShortName
            )?.docpath ?? '/assets/icons/addUserIcon.svg'
        const fnaReportLink =
            customerData?.docDetails?.reduce(
                (prev: Nullable<IDocDetail>, current) =>
                    current.shortname === 'FNA' &&
                    (!prev ||
                        compareDesc(
                            new Date(prev?.addeddate),
                            new Date(current.addeddate)
                        ) > 0)
                        ? current
                        : prev,
                null
            )?.docpath ?? null

        return {
            fnaReportLink,
            fullAddress,
            userAge,
            bankAddress,
            profilePhoto,
            permanentAddress,
            communicationAddress,
        }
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
            communicationAddress,
            permanentAddress,
            fnaReportLink,
        }),
        [
            bankAddress,
            communicationAddress,
            customerData,
            fnaReportLink,
            fullAddress,
            getCustomer,
            permanentAddress,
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
