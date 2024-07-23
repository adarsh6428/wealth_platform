import { AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    IagentDetails,
    ICustomerAllDetails,
    IDocDetail,
    ITokenDetails,
    Nullable,
} from 'src/utilities'

export const useProposalCustomerData = () => {
    const { customerId, proposalId } = useParams()
    const [tokenDetails, setTokenDetails] =
        useState<Nullable<ITokenDetails>>(null)
    const [customerData, setCustomerData] =
        useState<Nullable<ICustomerAllDetails>>(null)
    const [agentDetails, setAgentDetails] =
        useState<Nullable<IagentDetails>>(null)
    const [uploadedDocumentsData, setUploadedDocumentsData] = useState<
        IDocDetail[]
    >([])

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

    const getUploadedDocuments = useQuery(
        ['getUploadedDocsForProposalForm'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getDocsByRefId', {
                    refId: proposalId ?? '',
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
                setUploadedDocumentsData(res.data.response)
            },
            onError: (err) => console.log(err),
            enabled: !!proposalId && !!tokenDetails,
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
        uploadedDocumentsData,
    }
}
