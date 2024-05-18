import { useMemo } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { ILead } from '.'

interface IUseStartNewProps {
    selectedTab: 'prospects' | 'customers'
    newStartLeads: ILead[]
    currentMenuItem: 'active' | 'parked'
}
export const useStartNew = ({
    newStartLeads,
    selectedTab,
    currentMenuItem,
}: IUseStartNewProps) => {
    const startNewForm = useForm({
        defaultValues: {
            searchStartNewValue: '',
            sortBy: '',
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
    const sortBy = useWatch({
        control: startNewForm.control,
        name: 'sortBy',
    })
    const searchValue = useWatch({
        control: startNewForm.control,
        name: 'searchStartNewValue',
    })
    const searchedLeads = useMemo(() => {
        let searchedLeads: ILead[] = []
        if (!newStartLeads) return []
        if (searchValue === '') searchedLeads = newStartLeads
        if (selectedTab === 'prospects') {
            searchedLeads = newStartLeads
                ?.filter(
                    (item) =>
                        item.tag === 'Propspect' &&
                        (currentMenuItem === 'active'
                            ? item.statuscode === 'NACT' ||
                              item.statuscode === 'UNTR'
                            : item.statuscode === 'PARL' ||
                              item.statuscode === 'MSCH')
                )
                ?.filter((lead) => {
                    const searchByName = lead?.fullName
                        .toLowerCase()
                        .includes(searchValue.toLowerCase())
                    const searchByPlanName = lead?.planName
                        .toLowerCase()
                        .includes(searchValue.toLowerCase())
                    const searchByCustomerId = lead?.customerId
                        ?.toLowerCase()
                        ?.includes(searchValue.toLowerCase())
                    const searchByMobile = lead?.mobile
                        ?.toString()
                        ?.includes(searchValue.toLowerCase())
                    const searchByPan = lead?.panNo
                        ?.toLowerCase()
                        ?.includes(searchValue.toLowerCase())
                    return (
                        searchByName ||
                        searchByPlanName ||
                        searchByCustomerId ||
                        searchByMobile ||
                        searchByPan
                    )
                })
        } else if (selectedTab === 'customers') {
            searchedLeads = newStartLeads
                ?.filter((item) => item.tag === 'Customer')
                ?.filter((lead) => {
                    const searchByName = lead?.fullName
                        .toLowerCase()
                        .includes(searchValue.toLowerCase())
                    const searchByPlanName = lead?.planName
                        .toLowerCase()
                        .includes(searchValue.toLowerCase())
                    const searchByCustomerId = lead?.customerId
                        ?.toLowerCase()
                        ?.includes(searchValue.toLowerCase())
                    const searchByMobile = lead?.mobile
                        ?.toString()
                        ?.includes(searchValue.toLowerCase())
                    const searchByPan = lead?.panNo
                        ?.toLowerCase()
                        ?.includes(searchValue.toLowerCase())
                    return (
                        searchByName ||
                        searchByPlanName ||
                        searchByCustomerId ||
                        searchByMobile ||
                        searchByPan
                    )
                })
        }

        if (sortBy === '') return searchedLeads
        switch (sortBy) {
            case 'Added on - Recent to Oldest': {
                return searchedLeads.sort(
                    (lead1, lead2) =>
                        new Date(lead2?.createdOn ?? new Date()).getTime() -
                        new Date(lead1?.createdOn ?? new Date()).getTime()
                )
            }
            case 'Added On - Oldest to Recent': {
                return searchedLeads.sort(
                    (lead1, lead2) =>
                        new Date(lead1.createdOn ?? new Date()).getTime() -
                        new Date(lead2.createdOn ?? new Date()).getTime()
                )
            }
            case 'Last Interacted - Recent to Oldest': {
                return searchedLeads.sort(
                    (lead1, lead2) =>
                        new Date(lead2.lastInteracted ?? new Date()).getTime() -
                        new Date(lead1.lastInteracted ?? new Date()).getTime()
                )
            }
            case 'Last Interacted - Oldest to Recent': {
                return searchedLeads.sort(
                    (lead1, lead2) =>
                        new Date(lead1.lastInteracted ?? new Date()).getTime() -
                        new Date(lead2.lastInteracted ?? new Date()).getTime()
                )
            }

            default:
                return searchedLeads
        }
    }, [currentMenuItem, newStartLeads, searchValue, selectedTab, sortBy])

    // const filteredLeads = useMemo(() => {
    //     if (!leadData) return []
    //     const clientTypeFiltered = () => {
    //         if (!clientType) return
    //         switch (clientType) {
    //             case 'Prospect':
    //                 return leadData.STARTNEW?.filter(
    //                     (lead) => lead.tag === 'Propspect'
    //                 )
    //             case 'Customer':
    //                 return leadData.STARTNEW?.filter(
    //                     (lead) => lead.tag === 'Customer'
    //                 )
    //             default:
    //                 return leadData.STARTNEW
    //         }
    //     }
    //     const addedOnFiltered = () => {
    //         if (!addedOn) return
    //         switch (addedOn) {
    //             case 'Any Time':
    //                 return leadData.STARTNEW
    //             case 'Last 7 Days':
    //                 return leadData.STARTNEW?.filter(
    //                     (lead) =>
    //                         differenceInDays(
    //                             new Date(),
    //                             new Date(lead.createdOn ?? new Date())
    //                         ) < 7
    //                 )
    //             case 'Last 30 Days':
    //                 return leadData.STARTNEW?.filter(
    //                     (lead) =>
    //                         differenceInDays(
    //                             new Date(),
    //                             new Date(lead.createdOn ?? new Date())
    //                         ) < 30
    //                 )
    //             case 'Last 90 Days':
    //                 return leadData.STARTNEW?.filter(
    //                     (lead) =>
    //                         differenceInDays(
    //                             new Date(),
    //                             new Date(lead.createdOn ?? new Date())
    //                         ) < 90
    //                 )
    //             default:
    //                 return leadData.STARTNEW
    //         }
    //     }
    //     const lastInteractedFiltered = () => {
    //         if (!lastInteraction) return
    //         switch (lastInteraction) {
    //             case 'Any Time':
    //                 return leadData.STARTNEW
    //             case 'Last 7 Days':
    //                 return leadData.STARTNEW?.filter(
    //                     (lead) =>
    //                         differenceInDays(
    //                             new Date(),
    //                             new Date(lead.lastInteracted ?? new Date())
    //                         ) < 7
    //                 )
    //             case 'Last 30 Days':
    //                 return leadData.STARTNEW?.filter(
    //                     (lead) =>
    //                         differenceInDays(
    //                             new Date(),
    //                             new Date(lead.lastInteracted ?? new Date())
    //                         ) < 30
    //                 )
    //             case 'Last 90 Days':
    //                 return leadData.STARTNEW?.filter(
    //                     (lead) =>
    //                         differenceInDays(
    //                             new Date(),
    //                             new Date(lead.lastInteracted ?? new Date())
    //                         ) < 90
    //                 )
    //             default:
    //                 return leadData.STARTNEW
    //         }
    //     }
    //     return (
    //         addedOnFiltered() &&
    //         clientTypeFiltered() &&
    //         lastInteractedFiltered()
    //     )
    // }, [addedOn, clientType, lastInteraction, leadData])

    return { searchedLeads, startNewForm }
}
