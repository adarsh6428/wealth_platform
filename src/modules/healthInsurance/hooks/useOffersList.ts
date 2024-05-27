import { SetStateAction, useState } from 'react'
import { useHealthContext } from 'src/providers'
import { ProductRiderMap } from '../health.constants'

export const useOffersList = () => {
    const [isSearchExpanded, setIsSearchExpanded] = useState<boolean>(false)
    const [searchValue, setSearchValue] = useState<string>('')
    const [isSortDialogOpen, setIsSortDialogOpen] = useState<boolean>(false)
    const [isFeaturePreferenceDialogOpen, setIsFeaturePreferenceDialogOpen] =
        useState<boolean>(false)
    const [isFilterDialogOpen, setIsFilterDialogOpen] = useState<boolean>(false)
    const [showFeaturePrefencesTab, setShowFeaturePrefencesTab] = useState(true)
    const [sortCriteria, setSortCriteria] = useState<string | null>(null)
    const { selectedFeatures } = useHealthContext()

    const handleSearchIconClick = () => {
        setIsSearchExpanded(!isSearchExpanded)
    }

    const handleSearchInput = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const handleSortDialog = () => {
        setIsSortDialogOpen(!isSortDialogOpen)
    }

    const handleDialogFeaturePreferences = (setting: boolean) => {
        setIsFeaturePreferenceDialogOpen(setting)
    }

    const handleFilterDialog = (setting: boolean) => {
        setIsFilterDialogOpen(setting)
    }

    // TODO: Data for Product list, to show data as per the filters
    const filteredAndSortedData = ProductRiderMap.filter((offer) =>
        offer.ProductName?.toLowerCase().includes(searchValue.toLowerCase())
    ).sort((a, b) => {
        if (sortCriteria === 'Sum Assured - High to Low') {
            // TODO: Write logic for sorting data of Sum Assured
        } else if (sortCriteria === 'Premium - Low to High') {
            return a.ProductId - b.ProductId
        }
        return 0
    })

    const handleSortCriteria = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSortCriteria(event.target.value)
    }

    const handleShowFeaturePreferencesTab = () => {
        setShowFeaturePrefencesTab(!showFeaturePrefencesTab)
    }

    return {
        sortCriteria,
        handleSortDialog,
        selectedFeatures,
        isSearchExpanded,
        isSortDialogOpen,
        handleSearchInput,
        handleFilterDialog,
        isFilterDialogOpen,
        handleSortCriteria,
        handleSearchIconClick,
        filteredAndSortedData,
        showFeaturePrefencesTab,
        isFeaturePreferenceDialogOpen,
        handleDialogFeaturePreferences,
        handleShowFeaturePreferencesTab,
    }
}
