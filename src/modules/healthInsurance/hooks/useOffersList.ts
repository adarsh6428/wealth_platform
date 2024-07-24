import { yupResolver } from '@hookform/resolvers/yup'
import { SetStateAction, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { useHealthContext, useLoginStore } from 'src/providers'
import { IHealthApiSetObjectState, yup } from 'src/utilities'
import { useHealthApiValues } from '.'
import { useHealthApiRequest } from './useHealthData'

export const useOffersList = () => {
    const [isSearchExpanded, setIsSearchExpanded] = useState<boolean>(false)
    const [searchValue, setSearchValue] = useState<string>('')
    const [isSortDialogOpen, setIsSortDialogOpen] = useState<boolean>(false)
    const [isFeaturePreferenceDialogOpen, setIsFeaturePreferenceDialogOpen] =
        useState<boolean>(false)
    const [isFilterDialogOpen, setIsFilterDialogOpen] = useState<boolean>(false)
    const [searchParams, setSearchParams] = useSearchParams()
    const [sortCriteria, setSortCriteria] = useState<
        'Sum Assured - High to Low' | 'Premium - Low to High'
    >('Premium - Low to High')
    const { loggedInData: userLoggedInData } = useLoginStore()

    const {
        apiHealthData,
        selectedFeatures,
        handleFeaturePreferenceChange,
        healthFeaturesPreferencesList,
        updateProductSuggestionsLog,
    } = useHealthContext()

    // Filters
    const updateHealthObject = useHealthApiValues()

    const healthFilterForm = useForm({
        defaultValues: {
            sumAssured: searchParams.get('sumAssured') ?? 'Any',
            sumAssuredInput: searchParams.get('sumAssured')
                ? parseInt(searchParams.get('sumAssured') ?? '', 10)
                : 1000000,
            waitingPeriod: 'Any',
            insurer: [],
        },
        resolver: yupResolver(
            yup.object({
                sumAssured: yup.string().required(),
                sumAssuredInput: yup.number().when('sumAssured', {
                    is: (value: string) => value === 'Custom',
                    then: (schema) =>
                        schema
                            .required('Enter Sum Assured')
                            .min(
                                50000,
                                'Sum Assured must be greater than or equal to 50000'
                            )
                            .typeError('Enter Sum Assured'),
                }),
                waitingPeriod: yup.string().required(),
                insurer: yup.array().of(yup.string()),
            })
        ),
    })

    const handleResetValues = () => {
        healthFilterForm.reset()
        searchParams.delete('sumAssured')
        const updatedPolicyDetails = apiHealthData?.PolicyDetails.filter(
            (item) => item.key !== '@PR_SA'
        )
        updateHealthObject('PolicyDetails', updatedPolicyDetails ?? [])
    }

    const handleSaveFilters = healthFilterForm.handleSubmit((values) => {
        const updatePolicyDetails = (
            newPolicyDetails: IHealthApiSetObjectState['PolicyDetails']
        ) => {
            updateHealthObject('PolicyDetails', newPolicyDetails)
        }

        // Sum Assured - start
        let sumAssured = '0'
        const PR_SA_KEY = '@PR_SA'
        const isPRSAPresent = !!apiHealthData?.PolicyDetails.some(
            (item) => item.key === PR_SA_KEY
        )

        if (values.sumAssured === 'Any') {
            if (isPRSAPresent) {
                const updatedPolicyDetails =
                    apiHealthData?.PolicyDetails.filter(
                        (item) => item.key !== PR_SA_KEY
                    ) ?? []
                updatePolicyDetails(updatedPolicyDetails)
            }
        } else {
            sumAssured =
                values.sumAssured === 'Custom'
                    ? values.sumAssuredInput?.toString() ?? ''
                    : values.sumAssured ?? ''

            const updateOrAddPolicyDetail = (
                details: IHealthApiSetObjectState['PolicyDetails'],
                key: string,
                value: string
            ): IHealthApiSetObjectState['PolicyDetails'] => {
                const detailIndex = details.findIndex(
                    (item) => item.key === key
                )
                if (detailIndex !== -1) {
                    return details.map((item, index) =>
                        index === detailIndex ? { ...item, value } : item
                    )
                }
                return [...details, { key, value }]
            }

            searchParams.set('sumAssured', sumAssured)
            setSearchParams(searchParams)

            const updatedPolicyDetails = updateOrAddPolicyDetail(
                apiHealthData?.PolicyDetails ?? [],
                PR_SA_KEY,
                sumAssured
            )

            updatePolicyDetails(updatedPolicyDetails)
        }
        // Sum Assured - end

        // Waiting Period
        // Waiting Period is done on -> filteredAndSortedData

        // Insurer
        // Insurer filter is done on -> filteredAndSortedData
        handleFilterDialog(false)
    })

    const keysToHold = [
        '@RECOTYPE',
        '@COVERAGETYPE',
        '@PED',
        '@IS_INDIAN_NATIONAL',
        // '@FREEZEDATE',
        '@PINCODE',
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

    const { healthProductDataList, customProductSuggestion, completeResp } =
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
            const matchesSelectedFeatures = selectedFeatures?.every((feature) =>
                offer.features.includes(feature)
            )

            // Match the insurer filter
            const isInsurerMataching =
                (healthFilterForm.watch('insurer')?.length ?? 0) > 0
                    ? healthFilterForm
                          .watch('insurer')
                          ?.map((company) => company === offer.companyName)
                          .some((item) => item)
                    : true

            // waiting period filter
            const waiting = healthFilterForm.watch('waitingPeriod')
            const isWaitingPeriodSuccess =
                waiting === 'Any'
                    ? true
                    : offer.waiting <= parseInt(waiting, 10) * 12

            // Only include the offer if all conditions are met
            return (
                matchesSearchValue &&
                matchesSelectedFeatures &&
                isInsurerMataching &&
                isWaitingPeriodSuccess
            )
        })
        .sort((a, b) => {
            if (sortCriteria === 'Sum Assured - High to Low') {
                return parseInt(b.sumAssured, 10) - parseInt(a.sumAssured, 10)
            }
            if (sortCriteria === 'Premium - Low to High') {
                return (
                    (a.finalPremiumTable?.find(
                        (item) => item.Key === 'BASE_PREM'
                    )?.Value ?? 0) -
                    (b.finalPremiumTable?.find(
                        (item) => item.Key === 'BASE_PREM'
                    )?.Value ?? 0)
                )
            }
            return 0
        })

    const insurerList = Array.from(
        new Set(healthProductDataList?.map((item) => item.companyName))
    )

    const handleSortCriteria = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSortCriteria(
            event.target.value as
                | 'Sum Assured - High to Low'
                | 'Premium - Low to High'
        )
    }

    const isApiLoading =
        customProductSuggestion.isLoading || customProductSuggestion.isFetching

    const handleUpdateProductRecommendation = (productId: string) => {
        updateProductSuggestionsLog?.mutate({
            productSuggestionLogId: completeResp?.productSuggestionLogId ?? 0,
            selectedProductId: productId,
            updateby: userLoggedInData?.userid ?? '',
        })
    }

    return {
        insurerList,
        isApiLoading,
        sortCriteria,
        apiHealthData,
        healthFilterForm,
        handleSortDialog,
        selectedFeatures,
        isSearchExpanded,
        isSortDialogOpen,
        handleResetValues,
        handleSaveFilters,
        handleSearchInput,
        handleFilterDialog,
        isFilterDialogOpen,
        handleSortCriteria,
        handleSearchIconClick,
        filteredAndSortedData,
        updateProductSuggestionsLog,
        handleFeaturePreferenceChange,
        healthFeaturesPreferencesList,
        isFeaturePreferenceDialogOpen,
        handleDialogFeaturePreferences,
        handleUpdateProductRecommendation,
    }
}
