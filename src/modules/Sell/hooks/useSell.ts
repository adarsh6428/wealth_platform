import { AxiosResponse } from 'axios'
import { useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useQueries } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useLoginStore } from 'src/providers'
import { Nullable } from 'src/utilities'
import { SellTabs } from '..'

export interface ILead {
    customerId: Nullable<string>
    fullName: string
    dob: Nullable<string>
    gender: Nullable<string>
    city: Nullable<string>
    mobile: Nullable<string>
    email: Nullable<string>
    marritalstatus: Nullable<string>
    smokingstatus: Nullable<boolean>
    lastInteracted: Nullable<string>
    planName: string
    category: Nullable<string>
    status: Nullable<string>
    tag: Nullable<string>
    createdOn: Nullable<string>
    addedby: Nullable<string>
}
export interface ILeadData {
    ONGOING: Nullable<ILead[]>
    STARTNEW: Nullable<ILead[]>
}
export const useSell = () => {
    const tabOptions: SellTabs[] = ['ONGOING', 'STARTNEW']

    const form = useForm({
        defaultValues: {
            searchOngoingValue: '',
            searchStartNewValue: '',
            sortBY: '',
            filters: {
                AddedOn: '',
                ClientType: '',
                FnaStatus: '',
                GoalStatus: '',
                ProductsSold: '',
                LastInteraction: '',
                Source: '',
            },
        },
    })

    const searchOngoingValue = useWatch({
        control: form.control,
        name: 'searchOngoingValue',
    })
    const searchStartNewValue = useWatch({
        control: form.control,
        name: 'searchStartNewValue',
    })
    const sortBY = useWatch({
        control: form.control,
        name: 'sortBY',
    })

    const [leadData, setLeadData] = useState<Nullable<ILeadData>>(null)
    const { userLoggedInData } = useLoginStore()
    const userId = userLoggedInData?.userid

    const getLeadData = useQueries(
        tabOptions.map((tab) => ({
            queryKey: ['getLeadData', tab],
            queryFn: () =>
                authAxios.get(
                    getApiUrl('GetUserLeadDetails', {
                        userId: userId ?? '',
                        tabValue: tab,
                    })
                ),
            onSuccess: (res: AxiosResponse) => {
                if (tab === 'ONGOING') {
                    return setLeadData((p) => {
                        if (!p)
                            return {
                                ONGOING: res.data.response,
                                STARTNEW: null,
                            }
                        return {
                            ...p,
                            ONGOING: res.data.response,
                        }
                    })
                }
                return setLeadData((p) => {
                    if (!p)
                        return {
                            ONGOING: null,
                            STARTNEW: res.data.response,
                        }
                    return {
                        ...p,
                        STARTNEW: res.data.response,
                    }
                })
            },

            enabled: !!userId && !leadData,
        }))
    )

    const { formattedLeads, searchedLeads } = useMemo(() => {
        let searchedLeads: ILead[] | undefined = []

        if (!leadData) searchedLeads = []
        if (searchOngoingValue === '') searchedLeads = leadData?.ONGOING ?? []
        else
            searchedLeads = leadData?.ONGOING?.filter((lead) => {
                const searchByName = lead?.fullName
                    .toLowerCase()
                    .includes(searchOngoingValue.toLowerCase())
                const searchByPolicy = lead?.planName
                    .toLowerCase()
                    .includes(searchOngoingValue.toLowerCase())
                return searchByName || searchByPolicy
            })

        const formattedLeads = [
            {
                label: 'OPEN LEADS',
                lead:
                    searchedLeads?.filter((lead) => lead.tag === 'OpenLeads') ??
                    [],
            },
            {
                label: 'IN FINANCIAL ASSESSMENT',
                lead:
                    searchedLeads?.filter(
                        (lead) => lead.tag === 'FinancialAssessment'
                    ) ?? [],
            },
            {
                label: 'PRODUCT CHOSEN',
                lead:
                    searchedLeads?.filter(
                        (lead) =>
                            lead.tag === 'ProductChosen' && lead.planName !== ''
                    ) ?? [],
            },
            // {
            //     label: 'QUOTATION PREPARED',
            //     lead:[],
            // },
            // {
            //     label: 'PAYMENT PENDING',
            //     lead: [],
            // },
            // {
            //     label: 'APPLICATION FORM',
            //     lead: [],
            // },
            // {
            //     label: 'DOCUMENTS PENDING',
            //     lead: [],
            // },
            // {
            //     label: 'IN SUBMISSION',
            //     lead: [],
            // },
        ]

        return { formattedLeads, searchedLeads }
    }, [leadData, searchOngoingValue])

    const newStartLeads = useMemo(() => {
        if (!leadData) return []
        if (searchStartNewValue === '') return leadData.STARTNEW ?? []
        const searchedLeads = leadData.STARTNEW?.filter((lead) => {
            const searchByName = lead?.fullName
                .toLowerCase()
                .includes(searchStartNewValue.toLowerCase())
            const searchByNumber = lead?.planName
                .toLowerCase()
                .includes(searchStartNewValue.toLowerCase())
            return searchByName || searchByNumber
        })
        if (sortBY === '') return searchedLeads
        switch (sortBY) {
            case 'Added on - Recent to Oldest': {
                return searchedLeads
                    ?.slice()
                    .sort(
                        (lead1, lead2) =>
                            new Date(lead2?.createdOn ?? new Date()).getTime() -
                            new Date(lead1?.createdOn ?? new Date()).getTime()
                    )
            }
            case 'Added On - Oldest to Recent': {
                return searchedLeads
                    ?.slice()
                    .sort(
                        (lead1, lead2) =>
                            new Date(lead1.createdOn ?? new Date()).getTime() -
                            new Date(lead2.createdOn ?? new Date()).getTime()
                    )
            }
            case 'Last Interacted - Recent to Oldest': {
                return searchedLeads
                    ?.slice()
                    .sort(
                        (lead1, lead2) =>
                            new Date(
                                lead2.lastInteracted ?? new Date()
                            ).getTime() -
                            new Date(
                                lead1.lastInteracted ?? new Date()
                            ).getTime()
                    )
            }
            case 'Last Interacted - Oldest to Recent': {
                return searchedLeads
                    ?.slice()
                    .sort(
                        (lead1, lead2) =>
                            new Date(
                                lead1.lastInteracted ?? new Date()
                            ).getTime() -
                            new Date(
                                lead2.lastInteracted ?? new Date()
                            ).getTime()
                    )
            }

            default:
                return searchedLeads
        }
    }, [leadData, searchStartNewValue, sortBY])

    return {
        leadData,
        searchOngoingValue,
        formattedLeads,
        searchedLeads,
        searchStartNewValue,
        newStartLeads,
        form,
        getLeadData,
    }
}
