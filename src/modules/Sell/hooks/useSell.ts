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
    panNo: Nullable<string>
    fnacompleted: null | '0' | '1'
    goalcompleted: null | '0' | '1'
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
        },
    })

    const searchOngoingValue = useWatch({
        control: form.control,
        name: 'searchOngoingValue',
    })

    const [leadData, setLeadData] = useState<ILeadData>({
        ONGOING: null,
        STARTNEW: null,
    })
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
                    return setLeadData((p) => ({
                        ...p,
                        ONGOING: res.data.response?.sort(
                            (a: ILead, b: ILead) => {
                                if (!a.createdOn) return 1
                                if (!b.createdOn) return -1
                                return (
                                    new Date(b.createdOn ?? '').getTime() -
                                    new Date(a.createdOn ?? '').getTime()
                                )
                            }
                        ),
                    }))
                }
                return setLeadData((p) => ({
                    ...p,
                    STARTNEW: res.data.response,
                }))
            },

            enabled: !!userId,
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
                const searchByCustomerId = lead?.customerId
                    ?.toLowerCase()
                    ?.includes(searchOngoingValue.toLowerCase())
                const searchByMobile = lead?.mobile
                    ?.toString()
                    ?.includes(searchOngoingValue.toLowerCase())
                const searchByPan = lead.panNo
                    ?.toLowerCase()
                    ?.includes(searchOngoingValue.toLowerCase())
                return (
                    searchByName ||
                    searchByPolicy ||
                    searchByCustomerId ||
                    searchByMobile ||
                    searchByPan
                )
            })

        const formattedLeads = [
            {
                label: 'OPEN LEADS',
                lead:
                    searchedLeads?.filter((lead) => lead.tag === 'OpenLeads') ??
                    [],
            },
            // {
            //     label: 'IN FINANCIAL ASSESSMENT',
            //     lead:
            //         searchedLeads?.filter(
            //             (lead) => lead.tag === 'FinancialAssessment'
            //         ) ?? [],
            // },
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

    return {
        leadData,
        searchOngoingValue,
        formattedLeads,
        searchedLeads,
        form,
        getLeadData,
    }
}
