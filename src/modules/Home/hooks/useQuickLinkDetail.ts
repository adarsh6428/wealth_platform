import { useMemo, useState } from 'react'
import { IQuickLinksData, Nullable } from 'src/utilities'

export const useQuickLinkDetail = ({
    quickLinkData,
}: {
    quickLinkData: Nullable<IQuickLinksData[]>
}) => {
    const [searchValue, setSearchValue] = useState('')

    const searchedLeads = useMemo(() => {
        if (!quickLinkData) return null
        if (!searchValue) return quickLinkData
        return quickLinkData.filter((lead) => {
            const searchByName = lead?.fullName
                .toLowerCase()
                .includes(searchValue.toLowerCase())

            const searchByCustomerId = lead?.customerId
                ?.toLowerCase()
                ?.includes(searchValue.toLowerCase())
            const searchByMobile = lead?.mobile
                ?.toString()
                ?.includes(searchValue.toLowerCase())
            const searchByPan = lead.panNo
                ?.toLowerCase()
                ?.includes(searchValue.toLowerCase())
            return (
                searchByName ||
                searchByCustomerId ||
                searchByMobile ||
                searchByPan
            )
        })
    }, [quickLinkData, searchValue])

    return { searchValue, setSearchValue, searchedLeads }
}
