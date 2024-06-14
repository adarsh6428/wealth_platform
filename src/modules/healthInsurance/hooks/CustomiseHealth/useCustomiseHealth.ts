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
    const [searchParams] = useSearchParams()
    const { apiHealthData } = useHealthContext()
    const productID = searchParams.get('productID') ?? ''
    const productSuggestionName = searchParams.get('prVariant') ?? ''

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
        { key: '@PR_ID', value: prId },
        { key: '@SUGGESTION_CODE', value: suggestionCode },
        { key: '@IS_SINGLE_PRODUCT', value: 'Y' },
        { key: '@IS_ALLTERM', value: 'Y' },
        { key: '@PR_VARIANT', value: prVariant?.toUpperCase() },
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

    const customInputsForm = useForm({
        // TODO: set the default values from API resp
        defaultValues: {
            '@PR_SA': sumAssured,
            '@PR_PT': '1',
        },
    })

    // Object for API call procutid
    // Todo: Create a function to get all the data rather than creating the data on file load
    const premiumBreakupData = apiHealthData
    // console.log(premiumBreakupData)
    const keysToHold = [
        '@INSURANCETYPE',
        '@AGENT_ID',
        '@CUSTOMER_ID',
        '@IS_INDIAN_NATIONAL',
        '@PED',
    ]
    const healthAdditionalData =
        apiHealthData?.PolicyDetails.filter((item) =>
            keysToHold.includes(item.key)
        ) ?? []

    const getFormData = () => {
        const data = customInputsForm.getValues()
        Object.keys(data).forEach((key) => console.log(key))
        console.log()

        const freshData = Object.keys(data).forEach((key) => {
            if (
                data[key as keyof typeof data] === undefined ||
                data[key as keyof typeof data] === 'supersecretdefaultvalue'
            ) {
                delete data[key as keyof typeof data]
            }
        })

        // TODO: test
        // const convertedArray: {
        //     key: string
        //     value: string
        // }[] = Object.keys(freshData).map((key: string) => ({
        //     key,
        //     value: freshData[key as keyof typeof freshData] ?? '',
        // }))

        console.log(freshData)
        return freshData
    }

    const formData = getFormData()

    const getFinalPolicyData: { key: string; value: string }[] = [
        { key: '@PR_ID', value: prId },
        ...(suggestionCode.length > 0
            ? [{ key: '@SUGGESTION_CODE', value: suggestionCode }]
            : []),
        { key: '@IS_SINGLE_PRODUCT', value: 'Y' },
        // { key: '@PR_PT', value: customInputsForm.getValues('@PR_PT') },
        { key: '@PR_VARIANT', value: prVariant.toUpperCase() },
        // { key: '@PR_SA', value: sumAssured },
        ...healthAdditionalData,
    ]

    console.log(formData)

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
    }
}
