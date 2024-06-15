import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { useHealthContext } from 'src/providers'
import {
    IHealthApiSetObjectState,
    IPolicyKeyword,
    IPolicyKeywordValue,
    IProductRiderMap,
    IRiderInputs,
    Nullable,
} from 'src/utilities'
import {
    useCustomHealthProductRequest,
    useHealthApiRequest,
} from '../useHealthData'

export const useCustomiseHealth = () => {
    // const { customerId } = useParams()
    // const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const { apiHealthData } = useHealthContext()
    const productID = searchParams.get('productID') ?? ''
    const productSuggestionName = searchParams.get('prVariant') ?? ''
    const [showPremiumBreakup, setShowPremiumBreakup] = useState<boolean>(false)

    const { healthProductInput, customHealthProductRequest } =
        useCustomHealthProductRequest(productID)

    // Custom Inputs
    const filteredInputFields = healthProductInput?.PolicyKeyword.filter(
        (keyword) =>
            keyword.IsMapped === false &&
            keyword.KeywordType === 'Aggregate' &&
            (keyword.AddOnsType === null || keyword.AddOnsType === 'NA') &&
            keyword.ControlGivenTo === 'AGNT'
    ) as IPolicyKeyword[]

    const getDependencyValue = (item: string) =>
        healthProductInput?.InputKeywordDefaultValues.find(
            (valueObj) => valueObj.Id === parseInt(item, 10)
        )?.ValueField

    const hasMatchingDependency = (dependenciesArr: string[]) =>
        dependenciesArr.some((item) => {
            const dependencyValue = getDependencyValue(item)
            return (
                dependencyValue?.toLowerCase() ===
                productSuggestionName.toLowerCase()
            )
        })

    const filterDependencyFields = filteredInputFields?.filter((field) => {
        if (field.Dependencies === '') {
            return true
        }
        const dependenciesArr = field.Dependencies.split(',')
        return hasMatchingDependency(dependenciesArr)
    })

    const filterKeywordValues = (keywordValues: IPolicyKeywordValue[]) =>
        keywordValues
            .filter((value) => {
                if (value.Dependencies === '') {
                    return true
                }
                const dependenciesArr = value.Dependencies.split(',')
                return hasMatchingDependency(dependenciesArr)
            })
            .sort((a, b) => {
                const numA = parseFloat(a.ValueField)
                const numB = parseFloat(b.ValueField)

                const isNumA = !Number.isNaN(numA)
                const isNumB = !Number.isNaN(numB)

                return isNumA && isNumB ? numA - numB : 0
            })

    const filterDependencyFieldsOptions = filterDependencyFields?.map(
        (field) => ({
            ...field,
            KeywordValues: filterKeywordValues(field.KeywordValues),
        })
    )

    // Get the Product Info
    const prId = searchParams.get('productID') ?? ''
    const suggestionCode = searchParams.get('suggestionCode') ?? ''
    const prVariant = searchParams.get('prVariant') ?? ''
    const sumAssured = searchParams.get('sumAssured') ?? ''
    const insuranceType = searchParams.get('insuranceType') ?? ''

    const requiredPolicyDetails = [
        '@PR_SA',
        '@IS_INDIAN_NATIONAL',
        '@PINCODE',
        // '@COVERAGETYPE',
        '@CUSTOMER_ID',
        '@AGENT_ID',
    ]

    let updatedPolicyDetails = apiHealthData?.PolicyDetails.filter((item) =>
        requiredPolicyDetails.includes(item.key)
    )

    updatedPolicyDetails = [
        ...(updatedPolicyDetails ?? []),
        { key: '@PR_ID', value: prId },
        { key: '@SUGGESTION_CODE', value: suggestionCode },
        { key: '@IS_SINGLE_PRODUCT', value: 'Y' },
        { key: '@IS_ALLTERM', value: 'Y' },
        { key: '@PR_VARIANT', value: prVariant?.toUpperCase() },
        { key: '@PR_SA', value: sumAssured },
        { key: '@COVERAGETYPE', value: insuranceType },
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

    // Riders
    const ridersInputs: Nullable<IRiderInputs[]> =
        healthProductInput?.RiderInputs ?? null
    const coverageType =
        apiHealthData?.PolicyDetails.find(
            (item) => item.key === '@COVERAGETYPE'
        )?.value ?? ''

    const getUniqueRiderIds = (
        data: IProductRiderMap[],
        coverageType: string
    ): IProductRiderMap[] => {
        const filteredData = data.filter(
            (item) => item.CoverageType === coverageType
        )
        const riderIds = Array.from(new Set(filteredData.map((item) => item)))
        return riderIds
    }

    let uniqueRiderCover: Nullable<IProductRiderMap[]> = null

    if (healthProductInput) {
        uniqueRiderCover = getUniqueRiderIds(
            healthProductInput?.ProductRiderMap,
            coverageType
        )
    }

    // TODO: Addons
    // console.log(
    //     healthProductInput?.PolicyKeyword.filter(
    //         (item) => item.AddOnsType === 'AddOns'
    //     )
    // )
    // const addOnsInputs = healthProductInput?.PolicyKeyword.filter(
    //     (item) => item.AddOnsType === 'AddOns'
    // )

    // const filterAddOnsFields =
    //     addOnsInputs?.filter((addOns) => {
    //         if (addOns.Dependencies === '') {
    //             return true
    //         }
    //         const dependenciesArr = addOns.Dependencies.split(',')
    //         return hasMatchingDependency(dependenciesArr)
    //     }) ?? null

    // console.log(filterAddOnsFields)

    // PR_PT values
    const modalValuesPrPt =
        healthProductDataList?.flatMap((card) =>
            card.finalPremiumTable
                .filter((item) => item.Keyword === 'MODAL_PREM')
                ?.map((item) => item.Value)
        ) ?? []

    // Form Setup
    const customInputsForm = useForm({
        // set the default values from API resp
        defaultValues: {
            '@PR_SA': sumAssured,
            '@PR_PT': '1',
        },
    })

    // Object for API call procutid
    // const premiumBreakupData = apiHealthData
    // console.log(premiumBreakupData)

    const getQuotationFormData = () => {
        const keysToHold = [
            '@INSURANCETYPE',
            '@AGENT_ID',
            '@CUSTOMER_ID',
            '@IS_INDIAN_NATIONAL',
            '@PED',
            '@COVERAGETYPE',
            '@PINCODE',
        ]

        const healthAdditionalData =
            apiHealthData?.PolicyDetails.filter((item) =>
                keysToHold.includes(item.key)
            ) ?? []

        const formData = customInputsForm.getValues()

        // remove non required things from form data
        Object.keys(formData).forEach((key) => {
            if (
                formData[key as keyof typeof formData] === undefined ||
                formData[key as keyof typeof formData] ===
                    'supersecretdefaultvalue'
            ) {
                delete formData[key as keyof typeof formData]
            }
        })

        // convert the form data
        const convertedFormArray: {
            key: string
            value: string
        }[] =
            Object.keys(formData).map((key: string) => ({
                key,
                value: formData[key as keyof typeof formData] ?? '',
            })) ?? []

        const getFinalPolicyData: { key: string; value: string }[] = [
            { key: '@PR_ID', value: prId },
            ...(suggestionCode.length > 0
                ? [{ key: '@SUGGESTION_CODE', value: suggestionCode }]
                : []),
            { key: '@IS_SINGLE_PRODUCT', value: 'Y' },
            { key: '@PR_VARIANT', value: prVariant.toUpperCase() },
            // { key: '@PR_PT', value: customInputsForm.getValues('@PR_PT') },  // Will get from Form
            // { key: '@PR_SA', value: sumAssured },
            ...healthAdditionalData,
            ...convertedFormArray,
        ]

        const apiObj = {
            ...apiHealthData,
            PolicyDetails: getFinalPolicyData,
        } as IHealthApiSetObjectState

        return apiObj
    }

    // const formData = getQuotationFormData()

    // console.log(formData)

    const handleCustomiseSubmit = () => {
        // const PolicyDetails = getQuotationFormData()
        // const params = encodeURIComponent(JSON.stringify(PolicyDetails))
        setShowPremiumBreakup(true)
        // navigate(`/${customerId}/health-insurance/premium-breakup?${params}`)

        // console.log(PolicyDetails)
    }

    const isInputsApiLoading =
        customHealthProductRequest.isFetching ||
        customHealthProductRequest.isLoading ||
        customProductSuggestion?.isLoading ||
        customProductSuggestion.isFetching

    return {
        filteredInputFields: filterDependencyFieldsOptions,
        customInputsForm,
        isInputsApiLoading,
        mainProduct,
        uniqueRiderCover,
        ridersInputs,
        // filterAddOnsFields,
        modalValuesPrPt,
        getQuotationFormData,
        handleCustomiseSubmit,
        showPremiumBreakup,
        setShowPremiumBreakup,
    }
}
