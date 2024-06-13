import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { IHealthApiSetObjectState, useHealthContext } from 'src/providers'
import { IProductSuggestionsData, Nullable } from 'src/utilities'
import { useHealthApiRequest } from './useHealthData'

export const usePlanDetails = () => {
    const [searchParams] = useSearchParams()
    const [isPlanDetailsTabIndex, setIsPlanDetailsTabIndex] =
        useState<string>('0')
    const {
        apiHealthData,
        healthFeaturesPreferencesList,
        manualCustomProductDetails,
    } = useHealthContext()

    // const [open, setOpen] = useState<boolean>(false)

    const handlePlanTabChange = (
        event: React.SyntheticEvent,
        newValue: string
    ) => {
        setIsPlanDetailsTabIndex(newValue)
    }
    const prId = searchParams.get('productID')
    const suggestionCode = searchParams.get('suggestionCode')
    const prVariant = searchParams.get('prVariant')
    const sumAssured = searchParams.get('sumAssured')

    const [cardInfo, setCardInfo] =
        useState<Nullable<IProductSuggestionsData>>(null)

    const requiredPolicyDetails = [
        '@PR_SA',
        '@IS_INDIAN_NATIONAL',
        '@PINCODE',
        '@COVERAGETYPE',
        '@CUSTOMER_ID',
        '@AGENT_ID',
    ]

    let updatedPolicyDetails = apiHealthData?.PolicyDetails.filter((item) =>
        requiredPolicyDetails.includes(item.key)
    )

    updatedPolicyDetails = [
        ...(updatedPolicyDetails ?? []),
        { key: '@PR_ID', value: prId ?? '' },
        { key: '@SUGGESTION_CODE', value: suggestionCode ?? '' },
        { key: '@IS_SINGLE_PRODUCT', value: 'Y' },
        { key: '@IS_ALLTERM', value: 'Y' },
        { key: 'PR_VARIANT', value: prVariant ?? '' },
        { key: '@PR_SA', value: sumAssured ?? '' },
    ]

    const apiObj = {
        ...apiHealthData,
        PolicyDetails: updatedPolicyDetails,
    } as IHealthApiSetObjectState

    const { healthProductDataList, customProductSuggestion } =
        useHealthApiRequest(apiObj)

    console.log(healthProductDataList)

    // const planBasePremium = selectedProductData?.finalPremiumTable

    // const featuresList = selectedProductData?.features

    // TODO: Check the coverage list
    // const coverageList = selectedProductData?.features

    // TODO: Integrate the ProductInput API

    return {
        featuresList,
        isPlanDetailsTabIndex,
        handlePlanTabChange,
        healthFeaturesPreferencesList,
    }
}
