import { SetStateAction, useState } from 'react'
import { useHealthContext } from 'src/providers'
import { IHealthApiSetObjectState } from 'src/utilities'
import { useHealthApiRequest } from './useHealthData'

export const useOffersList = () => {
    const [isSearchExpanded, setIsSearchExpanded] = useState<boolean>(false)
    const [searchValue, setSearchValue] = useState<string>('')
    const [isSortDialogOpen, setIsSortDialogOpen] = useState<boolean>(false)
    const [isFeaturePreferenceDialogOpen, setIsFeaturePreferenceDialogOpen] =
        useState<boolean>(false)
    const [isFilterDialogOpen, setIsFilterDialogOpen] = useState<boolean>(false)
    const [sortCriteria, setSortCriteria] = useState<
        'Sum Assured - High to Low' | 'Premium - Low to High'
    >('Premium - Low to High')
    const {
        apiHealthData,
        selectedFeatures,
        setSelectedProductData,
        handleFeaturePreferenceChange,
        healthFeaturesPreferencesList,
    } = useHealthContext()

    // const customapiHealthData = apiHealthData
    const keysToHold = [
        '@RECOTYPE',
        '@COVERAGETYPE',
        '@PED',
        '@IS_INDIAN_NATIONAL',
        // '@FREEZEDATE',
        // '@PINCODE',
        '@INSURANCETYPE',
        '@AGENT_ID',
        '@CUSTOMER_ID',
        '@PR_SA',
    ]
    const updatedPolicyDetails =
        apiHealthData?.PolicyDetails.filter((item) =>
            keysToHold.includes(item.key)
        ) ?? []

    const updatedInsuredDetails = apiHealthData?.InsuredDetails.map((obj) => ({
        InsuredInputs: obj.InsuredInputs.filter(
            (input) => input.key !== '@INSUREDRELATIONSHIP'
        ),
    }))

    const defaultApiHealthData = {
        ...apiHealthData,
        PolicyDetails: updatedPolicyDetails,
        InsuredDetails: updatedInsuredDetails,
    } as IHealthApiSetObjectState

    const { healthProductDataList, customProductSuggestion } =
        useHealthApiRequest(defaultApiHealthData)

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

    const filteredAndSortedData = healthProductDataList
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
                    (a.finalPremiumTable.find(
                        (item) => item.Keyword === 'BASE_PREM'
                    )?.Value ?? 0) -
                    (b.finalPremiumTable.find(
                        (item) => item.Keyword === 'BASE_PREM'
                    )?.Value ?? 0)
                )
            }
            return 0
        })

    // TODO: test filter offers based on selected filter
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

    return {
        isApiLoading:
            customProductSuggestion.isLoading ||
            customProductSuggestion.isFetching,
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
        handleFeaturePreferenceChange,
        healthFeaturesPreferencesList,
        isFeaturePreferenceDialogOpen,
        handleDialogFeaturePreferences,
    }
}
