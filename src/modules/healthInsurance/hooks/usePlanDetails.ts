import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useHealthContext } from 'src/providers'
import { IFeaturestoDisplay, IHealthApiSetObjectState } from 'src/utilities'
import { useHealthApiRequest } from './useHealthData'

export const usePlanDetails = () => {
    const [searchParams] = useSearchParams()
    const [isPlanDetailsTabIndex, setIsPlanDetailsTabIndex] =
        useState<string>('0')
    const { apiHealthData } = useHealthContext()

    // const [open, setOpen] = useState<boolean>(false)

    const handlePlanTabChange = (
        event: React.SyntheticEvent,
        newValue: string
    ) => {
        setIsPlanDetailsTabIndex(newValue)
    }
    const prId = searchParams.get('productID') ?? ''
    const suggestionCode = searchParams.get('suggestionCode') ?? ''
    const prVariant = searchParams.get('prVariant') ?? ''
    const sumAssured = searchParams.get('sumAssured') ?? ''

    const requiredPolicyDetails = [
        // '@PR_SA',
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
        ...(suggestionCode.length > 0
            ? [{ key: '@SUGGESTION_CODE', value: suggestionCode }]
            : []),
        { key: '@IS_SINGLE_PRODUCT', value: 'Y' },
        { key: '@IS_ALLTERM', value: 'Y' },
        ...(prVariant.length > 0
            ? [{ key: '@PR_VARIANT', value: prVariant?.toUpperCase() }]
            : []),
        // { key: '@PR_VARIANT', value: prVariant?.toUpperCase() },
        { key: '@PR_SA', value: sumAssured },
    ]

    const updatedInsuredDetails = apiHealthData?.InsuredDetails.map((obj) => ({
        InsuredInputs: obj.InsuredInputs.filter(
            (input) => input.key !== '@INSURED_RD_CI_SA'
        ),
    }))

    const apiObj = {
        ...apiHealthData,
        PolicyDetails: updatedPolicyDetails,
        InsuredDetails: updatedInsuredDetails,
    } as IHealthApiSetObjectState

    const { healthProductDataList, customProductSuggestion } =
        useHealthApiRequest(apiObj)
    const mainProduct = healthProductDataList?.[0]

    const featuresToDisplayData: IFeaturestoDisplay[] = JSON.parse(
        mainProduct?.featuresToDisplay ?? '[]'
    )

    const topSummaryData = featuresToDisplayData?.filter(
        (feature) => feature.UIHead === 'TopSummary'
    )
    const topFeaturesList = featuresToDisplayData?.filter(
        (feature) => feature.UIHead === 'TopFeatures'
    )
    const additionalFeaturesList = featuresToDisplayData?.filter(
        (feature) => feature.UIHead === 'AddFeatures'
    )
    const valueAddedFeaturesList = featuresToDisplayData?.filter(
        (feature) => feature.UIHead === 'ValueAdded'
    )
    const coveredFeatureList = featuresToDisplayData?.filter(
        (feature) => feature.UIHead === 'Covered'
    )
    const notCoveredFeatureList = featuresToDisplayData?.filter(
        (feature) => feature.UIHead === 'NotCovered'
    )
    const topFeatures = [
        'Room Rent Limit',
        'No Claim Bonus',
        'Waiting Period',
        'Co-Pay',
        'Sum Assured',
    ]

    const basePremium = mainProduct?.finalPremiumTable.find(
        (item) => item.keyword === 'BASE_PREM'
    )

    return {
        basePremium,
        isApiLoading:
            customProductSuggestion.isLoading ||
            customProductSuggestion.isFetching,
        mainProduct,
        topFeatures,
        topSummaryData,
        topFeaturesList,
        coveredFeatureList,
        handlePlanTabChange,
        notCoveredFeatureList,
        isPlanDetailsTabIndex,
        valueAddedFeaturesList,
        additionalFeaturesList,
        healthProductDataList,
    }
}
