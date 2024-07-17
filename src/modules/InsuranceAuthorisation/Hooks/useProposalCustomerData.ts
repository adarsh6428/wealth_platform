import { useState } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    IagentDetails,
    ICustomerAllDetails,
    ITokenDetails,
    Nullable,
} from 'src/utilities'

export const useProposalCustomerData = () => {
    const { customerId } = useParams()
    const [tokenDetails, setTokenDetails] =
        useState<Nullable<ITokenDetails>>(null)
    const [customerData, setCustomerData] =
        useState<Nullable<ICustomerAllDetails>>(null)
    const [agentDetails, setAgentDetails] =
        useState<Nullable<IagentDetails>>(null)

    const getTokenDetails = useQuery(
        ['getTokenCustomer', customerId],
        () =>
            authAxios.get(
                getApiUrl('getTokenCustomer', {
                    userId: customerId ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const response = res.data?.response as ITokenDetails
                setTokenDetails(response)
            },
            enabled: !!customerId,
        }
    )

    const getCustomerAllDetails = useQuery(
        ['getCustomerAllDetails'],
        () =>
            authAxios.get(
                getApiUrl('getCustomerAllDetails', {
                    customerId: customerId ?? '',
                }),
                {
                    ...(tokenDetails && {
                        headers: {
                            Authorization: `Bearer ${tokenDetails?.accessToken}`,
                        },
                    }),
                }
            ),
        {
            onSuccess: (res) => {
                const resData = res?.data?.response
                setCustomerData(resData)
            },
            enabled: !!customerId && !!tokenDetails,
        }
    )

    const getAgentUserDetail = useQuery(
        ['getAgentUserDetail'],
        () =>
            authAxios.get(
                getApiUrl('getAgentUserDetail', {
                    searchText: customerData?.assignedTo ?? '',
                    searchType: 'USERID',
                }),
                {
                    ...(tokenDetails && {
                        headers: {
                            Authorization: `Bearer ${tokenDetails?.accessToken}`,
                        },
                    }),
                }
            ),
        {
            onSuccess: (res) => {
                setAgentDetails(res.data.response as IagentDetails)
            },
            enabled: !!customerData && !!tokenDetails,
        }
    )

    const isLoading =
        getCustomerAllDetails.isLoading ||
        getAgentUserDetail.isLoading ||
        getCustomerAllDetails.isFetching ||
        getAgentUserDetail.isFetching ||
        getTokenDetails.isLoading ||
        getTokenDetails.isFetching

    return {
        tokenDetails,
        customerData,
        agentDetails,
        isLoading,
    }
}
