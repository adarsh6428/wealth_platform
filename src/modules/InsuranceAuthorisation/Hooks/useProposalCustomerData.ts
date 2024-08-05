import { AxiosResponse } from 'axios'
import { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { IQuotationDetails } from 'src/providers'
import { IInitialProposalData, IPForm } from 'src/providers/proposal/types'
import {
    IagentDetails,
    ICustomerAllDetails,
    IDocDetail,
    ITokenDetails,
    Nullable,
} from 'src/utilities'

export const useProposalCustomerData = () => {
    const { customerId, quotationId } = useParams()
    const [searchParams, setSearchParams] = useSearchParams()

    const [tokenDetails, setTokenDetails] =
        useState<Nullable<ITokenDetails>>(null)
    const [customerData, setCustomerData] =
        useState<Nullable<ICustomerAllDetails>>(null)
    const [agentDetails, setAgentDetails] =
        useState<Nullable<IagentDetails>>(null)

    const [proposalId, setProposalId] = useState('')
    const [quotationDetails, setQuotationDetails] =
        useState<Nullable<IQuotationDetails>>(null)

    const [proposalFormDataResponse, setProposalFormDataResponse] =
        useState<IPForm[]>()
    const [proposalFormSavedData, setProposalFormSavedData] = useState<
        {
            ControlId: string
            Value: string
        }[]
    >([])

    const [uploadedDocumentsData, setUploadedDocumentsData] = useState<
        IDocDetail[]
    >([])

    // get token for all apis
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

    // get Customer's detailss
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

    // get Agent's details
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

    // check if approval is done
    const getQuotationIdMappingDataOnProposalUniqId = useQuery(
        ['getQuotationIdMappingDataOnProposalUniqId'],
        () =>
            authAxios.get(
                getApiUrl('getQuotationIdMappingDataOnProposalUniqId', {
                    proposal: proposalId ?? '',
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
                const data = res.data.response
                // show the success screen
                if (data.isotpverified.toUpperCase() === 'CMPL') {
                    searchParams.set('success', 'true')
                    setSearchParams(searchParams, { replace: true })
                }
            },
            enabled: !!proposalId && !!tokenDetails,
        }
    )

    // get quotaion details (including the proposal id)
    const getAllBIValuesByQuotationId = useQuery(
        ['getAllBIValuesByQuotationId'],
        () =>
            authAxios.get(
                getApiUrl('getAllBIValuesByQuotationId', {
                    quotationId: quotationId ?? '',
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
                const data: IQuotationDetails = res.data.response
                setProposalId(
                    data?.quotationidmappingList?.[0]?.proposaluniqueid
                )
                setQuotationDetails(data)
            },
            enabled: !!tokenDetails && !!quotationId,
        }
    )

    // get the saved proposal form data
    const getProposalFormInitialResp = useQuery(
        ['getProposalFormData'],
        () =>
            authAxios.post(
                getApiUrl('getProposalFormData', {
                    quotationId: String(quotationId),
                    userId: agentDetails?.userId ?? '',
                }),
                undefined,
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
                const data: IInitialProposalData = JSON.parse(res.data.response)
                setProposalFormDataResponse(data.PFProductMappingFormData)
            },
            enabled: !!agentDetails && !!tokenDetails,
        }
    )

    // get the form fields
    const proposalFormData = useQuery(
        ['getAllPFProposalFormData'],
        () =>
            authAxios.get(
                getApiUrl('getAllPFProposalFormData', {
                    proposalId: String(proposalId),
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
                const data = res.data.response
                const proposalFieldsObj = data?.pfProposalFormDataList.filter(
                    (item: { stepid: number }) => item.stepid <= 3
                )
                const proposalDataString = proposalFieldsObj.map(
                    (obj: { proposaldata: string }) =>
                        JSON.parse(obj.proposaldata)
                )
                const flatProposalData = proposalDataString.flat()
                setProposalFormSavedData(flatProposalData)
            },
            enabled: !!proposalId && !!tokenDetails,
        }
    )

    // get the uploaded documents in the proposal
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
            enabled: !!proposalId && !!tokenDetails,
        }
    )

    // Individual pages data
    const pages = useMemo(
        () =>
            proposalFormDataResponse
                ?.filter(
                    (item) =>
                        item.ControlType === 'Page' &&
                        item.StepGroupName !== 'DOCUMENT COLLECTION'
                )
                .sort((a, b) => a.StepID - b.StepID),
        [proposalFormDataResponse]
    )

    // Sections data
    const groupAndRepeaterByPage = useMemo(() => {
        if (!proposalFormDataResponse) return
        const groupsByPageSorted = proposalFormDataResponse?.reduce(
            (acc, current) => {
                if (
                    current.ControlType === 'Group' ||
                    current.ControlType === 'Repeater'
                ) {
                    acc[current.ParentId] = [
                        ...(acc[current.ParentId] ?? []),
                        current,
                    ]
                }
                return acc
            },
            {} as Record<string, IPForm[]>
        )
        Object.entries(groupsByPageSorted).forEach(([key, value]) => {
            groupsByPageSorted[key] = value.sort(
                (a, b) => a.Sequence - b.Sequence
            )
        })

        return groupsByPageSorted
    }, [proposalFormDataResponse])

    // make the inputs used in UI as arr
    const sectionsInput = useMemo(() => {
        if (!proposalFormDataResponse) return

        return Object.values(groupAndRepeaterByPage ?? []).map((fields) => {
            const processedGroups = fields.map((field) => {
                const relevantFields = proposalFormDataResponse.filter(
                    (item) => item.ParentId === field.ControlId
                )

                const fieldsWithDefaultValues: IPForm[] = relevantFields
                    .filter((field) =>
                        proposalFormSavedData.some(
                            (obj) => obj.ControlId === field.ControlId
                        )
                    )
                    .map((field) => ({
                        ...field,
                        // setting the proposal form data in the DefaultValue property
                        DefaultValue:
                            proposalFormSavedData.find(
                                (obj) => obj.ControlId === field.ControlId
                            )?.Value ?? '',
                    }))

                return fieldsWithDefaultValues.reduce(
                    (acc, field) => {
                        acc[field.ParentId] = acc[field.ParentId] || []
                        acc[field.ParentId].push(field)
                        return acc
                    },
                    {} as Record<string, IPForm[]>
                )
            })

            return processedGroups
        })
    }, [
        groupAndRepeaterByPage,
        proposalFormDataResponse,
        proposalFormSavedData,
    ])

    // Convert the inputs into a arr
    const formattedSectionsInput = useMemo(
        () =>
            sectionsInput?.flat()?.reduce(
                (acc, curr) => {
                    Object.keys(curr).forEach((key) => {
                        if (!acc[key]) {
                            acc[key] = []
                        }
                        acc[key] = acc[key].concat(curr[key])
                    })
                    return acc
                },
                {} as {
                    [key: string]: IPForm[]
                }
            ),
        [sectionsInput]
    )

    const isLoading =
        getCustomerAllDetails.isLoading ||
        getAgentUserDetail.isLoading ||
        getCustomerAllDetails.isFetching ||
        getAgentUserDetail.isFetching ||
        getTokenDetails.isLoading ||
        getTokenDetails.isFetching ||
        getProposalFormInitialResp.isLoading ||
        getProposalFormInitialResp.isFetching ||
        proposalFormData.isLoading ||
        proposalFormData.isFetching ||
        getAllBIValuesByQuotationId.isLoading ||
        getAllBIValuesByQuotationId.isFetching ||
        getQuotationIdMappingDataOnProposalUniqId.isFetching ||
        getQuotationIdMappingDataOnProposalUniqId.isLoading

    return {
        isLoading,
        proposalId,
        tokenDetails,
        customerData,
        agentDetails,
        quotationDetails,
        uploadedDocumentsData,
        documentsLoading:
            getUploadedDocuments.isLoading || getUploadedDocuments.isFetching,
        pages,
        groupAndRepeaterByPage,
        formattedSectionsInput,
    }
}
