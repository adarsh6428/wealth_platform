import { SetStateAction, useState } from 'react'
import { useHealthContext } from 'src/providers'

export const useOffersList = () => {
    const [isSearchExpanded, setIsSearchExpanded] = useState<boolean>(false)
    const [searchValue, setSearchValue] = useState<string>('')
    const [isSortDialogOpen, setIsSortDialogOpen] = useState<boolean>(false)
    const [isFeaturePreferenceDialogOpen, setIsFeaturePreferenceDialogOpen] =
        useState<boolean>(false)
    const [isFilterDialogOpen, setIsFilterDialogOpen] = useState<boolean>(false)
    const [showFeaturePrefencesTab, setShowFeaturePrefencesTab] = useState(true)
    const [sortCriteria, setSortCriteria] = useState<
        'Sum Assured - High to Low' | 'Premium - Low to High'
    >('Premium - Low to High')
    const {
        apiHealthData,
        selectedFeatures,
        setSelectedProductData,
        healthProductSuggestionList,
        handleFeaturePreferenceChange,
        healthFeaturesPreferencesList,
    } = useHealthContext()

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

    const filteredAndSortedData = healthProductSuggestionList
        ?.filter((offer) => {
            const matchesSearchValue = offer.productName
                ?.toLowerCase()
                .includes(searchValue.toLowerCase())

            // Check if the offer's features include all selected features
            const matchesSelectedFeatures = selectedFeatures.every((feature) =>
                offer.features.includes(feature)
            )
            // Only include the offer if both conditions are met
            return matchesSearchValue && matchesSelectedFeatures
        })
        .sort((a, b) => {
            if (sortCriteria === 'Sum Assured - High to Low') {
                // TODO: test
                return parseInt(b.sumAssured, 10) - parseInt(a.sumAssured, 10)
            }
            if (sortCriteria === 'Premium - Low to High') {
                return (
                    a.finalPremiumTable[0].BASE_PREM -
                    b.finalPremiumTable[0].BASE_PREM
                )
            }
            return 0
        })
    // TODO: Filter offers based on selected filter

    const insurerList = Array.from(
        new Set(filteredAndSortedData?.map((item) => item.companyName))
    )

    const handleSortCriteria = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSortCriteria(
            event.target.value as
                | 'Sum Assured - High to Low'
                | 'Premium - Low to High'
        )
    }

    const handleShowFeaturePreferencesTab = () => {
        setShowFeaturePrefencesTab(!showFeaturePrefencesTab)
    }

    return {
        insurerList,
        sortCriteria,
        apiHealthData,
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
        setSelectedProductData,
        showFeaturePrefencesTab,
        handleFeaturePreferenceChange,
        healthFeaturesPreferencesList,
        isFeaturePreferenceDialogOpen,
        handleDialogFeaturePreferences,
        handleShowFeaturePreferencesTab,
    }
}
