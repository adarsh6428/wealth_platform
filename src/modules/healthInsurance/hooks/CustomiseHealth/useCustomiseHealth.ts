import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { useHealthContext } from 'src/providers'
import {
    ICurrentSelectedOptionsWithId,
    IHealthApiSetObjectState,
    IKeyValue,
    IPolicyKeyword,
    IPolicyKeywordValue,
    IProductRiderMap,
    IRiderInputs,
    Nullable,
    getKeyValue,
    updateDependencyArr,
} from 'src/utilities'
import {
    useCustomHealthProductRequest,
    useHealthApiRequest,
    useHealthQuotationData,
} from '../useHealthData'

export const useCustomiseHealth = () => {
    // const { quotationId } = useParams()
    const [searchParams, setSearchParams] = useSearchParams()
    const quotationId = searchParams.get('quotationId')
    const { apiHealthData } = useHealthContext()
    const [showPremiumBreakup, setShowPremiumBreakup] =
        useState<boolean>(!!quotationId)
    const [
        currentSelectedOptionsKeywordId,
        setCurrentSelectedOptionsKeywordId,
    ] = useState<Nullable<ICurrentSelectedOptionsWithId[]>>(null)
    // console.log(currentSelectedOptionsKeywordId)

    const { quotationData, isQuotationApiLoading, quotationPremiumData } =
        useHealthQuotationData(quotationId ?? '')
    // console.log(quotationData)

    // get the quotation data & store in variables
    const { productID, prVariant, prId, suggestionCode, sumAssured, prPt } =
        useMemo(() => {
            const productID =
                getKeyValue(quotationData?.PolicyDetails ?? [], '@PR_ID') ??
                searchParams.get('productID') ??
                ''
            const prVariant =
                getKeyValue(
                    quotationData?.PolicyDetails ?? [],
                    '@PR_VARIANT'
                ) ??
                searchParams.get('prVariant')?.toUpperCase() ??
                ''
            const prId =
                getKeyValue(quotationData?.PolicyDetails ?? [], '@PR_ID') ??
                searchParams.get('productID') ??
                ''
            const suggestionCode =
                getKeyValue(
                    quotationData?.PolicyDetails ?? [],
                    '@SUGGESTION_CODE'
                ) ??
                searchParams.get('suggestionCode') ??
                ''
            const sumAssured =
                getKeyValue(quotationData?.PolicyDetails ?? [], '@PR_SA') ??
                searchParams.get('sumAssured') ??
                ''
            const prPt =
                getKeyValue(quotationData?.PolicyDetails ?? [], '@PR_PT') ?? '1'
            return {
                productID,
                prVariant,
                prId,
                suggestionCode,
                sumAssured,
                prPt,
            }
        }, [quotationData?.PolicyDetails, searchParams])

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
    // console.log(filteredInputFields)

    const getCurrentVariantId =
        healthProductInput?.InputKeywordDefaultValues.find(
            (valueObj) =>
                valueObj.TextField?.toUpperCase() === prVariant.toUpperCase()
        )?.Id ?? -1

    const getCurrentPrPtId =
        healthProductInput?.InputKeywordDefaultValues.filter(
            (valueObj) => valueObj.Keyword === '@PR_PT'
        )?.find((item) => item.ValueField === prPt)?.Id ?? -1

    // const hasMatchingDependency = (dependenciesArr: string[]) =>
    //     dependenciesArr?.some((item) =>
    //         currentSelectedOptionsKeywordId
    //             ?.map((item) => item.id)
    //             ?.includes(parseInt(item, 10))
    //     )

    const filterDependencyFields = filteredInputFields
    // const filterDependencyFields = filteredInputFields?.filter((field) => {
    //     if (field.Dependencies === '' || field.Dependencies === null) {
    //         return true // include the field if Dependencies is empty
    //     }
    //     const dependenciesArr = field.Dependencies?.split(',')
    //     return hasMatchingDependency(dependenciesArr)
    // })

    const filterKeywordValues = (keywordValues: IPolicyKeywordValue[]) =>
        keywordValues
            // filtering the options in their respective component
            // .filter((value) => {
            //     if (value.Dependencies === '' || value.Dependencies === null) {
            //         return true
            //     }
            //     const dependenciesArr = value.Dependencies?.split(',')
            //     return hasMatchingDependency(dependenciesArr)
            // })
            ?.sort((a, b) => {
                const numA = parseFloat(a.ValueField)
                const numB = parseFloat(b.ValueField)

                const isNumA = !Number.isNaN(numA)
                const isNumB = !Number.isNaN(numB)

                return isNumA && isNumB ? numA - numB : 0
            })

    const filterDependencyFieldsOptions = filterDependencyFields
        ?.map((field) => ({
            ...field,
            KeywordValues: filterKeywordValues(field.KeywordValues),
        }))
        ?.sort((a, b) => a.Sequence - b.Sequence)

    // Product Data
    const getDataCustomInput = () => {
        const requiredPolicyDetails = [
            // '@PR_SA',
            '@IS_INDIAN_NATIONAL',
            '@PINCODE',
            '@COVERAGETYPE', // This is not present in when flow from CoverageType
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
            ...(prVariant.length > 0
                ? [{ key: '@PR_VARIANT', value: prVariant }]
                : []),
            { key: '@PR_SA', value: sumAssured },
            // { key: '@COVERAGETYPE', value: insuranceType },
        ]

        const updatedInsuredDetails = apiHealthData?.InsuredDetails.map(
            (obj) => ({
                InsuredInputs: obj.InsuredInputs.filter(
                    (input) => input.key !== '@INSURED_RD_CI_SA'
                ),
            })
        )

        const apiObj = {
            ...apiHealthData,
            PolicyDetails: updatedPolicyDetails,
            InsuredDetails: updatedInsuredDetails,
        } as IHealthApiSetObjectState

        return apiObj
    }

    const { healthProductDataList, customProductSuggestion } =
        useHealthApiRequest(getDataCustomInput())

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

    // Addons
    const addOnsInputs = healthProductInput?.PolicyKeyword.filter(
        (item) => item.AddOnsType === 'AddOns'
    )

    // Main Addons fields
    const filterAddOnsFields = addOnsInputs
    // ?.filter((addOns) => {
    //     if (addOns.Dependencies === '' && addOns.ParentControl === null) {
    //         return true
    //     }
    //     const dependenciesArr = addOns.Dependencies.split(',')
    //     return hasMatchingDependency(dependenciesArr)
    // })

    const filterAddOnsDependencyFieldsOptions = filterAddOnsFields?.map(
        (field) => ({
            ...field,
            KeywordValues: filterKeywordValues(field.KeywordValues),
        })
    ) as Nullable<IPolicyKeyword[]>

    // Child Addon Fields
    const onlyParentControlAddons = addOnsInputs?.filter(
        (addOns) => addOns.ParentControl !== null
    )
    const filterChildAddOnsFields = onlyParentControlAddons
    // ?.filter((addOns) => {
    //     if (addOns.ParentControl === '') {
    //         return true
    //     }
    //     const dependenciesArr = addOns.Dependencies.split(',')
    //     return hasMatchingDependency(dependenciesArr)
    // }) ?? null

    const filterChildAddOnsDependencyFieldsOptions =
        filterChildAddOnsFields?.map((field) => ({
            ...field,
            KeywordValues: filterKeywordValues(field.KeywordValues),
        })) as Nullable<IPolicyKeyword[]>

    // PR_PT values
    const modalValuesPrPt =
        healthProductDataList?.flatMap((card) => ({
            value:
                card.finalPremiumTable?.filter(
                    (item) => item.keyword === 'MODAL_PREM'
                )?.[0]?.value ?? 0,
            // ?.map((item) => item.Value),
            year: card.policyTerm,
        })) ?? []

    // Form Setup
    const customInputsForm = useForm({
        // defaultValues: convertedPolicyDetails, // {} - Empty Initial State
    })
    // console.log(customInputsForm.watch())

    useEffect(() => {
        customInputsForm.setValue('@PR_PT', prPt)

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const getOptionId = (fieldName: string, OptionValue: any) =>
            healthProductInput?.InputKeywordDefaultValues?.find(
                (item) =>
                    item.Keyword === fieldName &&
                    item.ValueField === OptionValue
            )?.Id ?? -1

        const updateFormValues = (keyWordsList: IKeyValue[]) => {
            filterDependencyFieldsOptions?.map((item) => {
                const valueItem =
                    keyWordsList.find((field) => field.key === item.Keyword)
                        ?.value ?? 0
                customInputsForm.setValue(item.Keyword, valueItem)
                currentDependencyArr = updateDependencyArr(
                    item.Keyword,
                    currentDependencyArr,
                    getOptionId(item.Keyword, valueItem)
                )
                return true
            })
            // riders
            ridersInputs?.map((item) => {
                const valueItem = keyWordsList.find(
                    (field) => field.key === item.Keyword
                )?.value
                customInputsForm.setValue(item.Keyword, valueItem)
                currentDependencyArr = updateDependencyArr(
                    item.Keyword,
                    currentDependencyArr,
                    getOptionId(item.Keyword, valueItem)
                )
                return true
            })

            // addons
            filterAddOnsDependencyFieldsOptions?.map((item) => {
                const valueItem = keyWordsList.find(
                    (field) => field.key === item.Keyword
                )?.value
                customInputsForm.setValue(item.Keyword, valueItem)
                currentDependencyArr = updateDependencyArr(
                    item.Keyword,
                    currentDependencyArr,
                    getOptionId(item.Keyword, valueItem)
                )
                return true
            })
            filterChildAddOnsDependencyFieldsOptions?.map((item) => {
                const valueItem = keyWordsList.find(
                    (field) => field.key === item.Keyword
                )?.value
                customInputsForm.setValue(item.Keyword, valueItem)
                currentDependencyArr = updateDependencyArr(
                    item.Keyword,
                    currentDependencyArr,
                    getOptionId(item.Keyword, valueItem)
                )
                return true
            })

            //  optionalpackage
            const optionalpackage = mainProduct?.params?.PolicyDetails.find(
                (field) => field.key === '@OPTIONALPACKAGE'
            )?.value
            if (optionalpackage) {
                customInputsForm.setValue('@OPTIONALPACKAGE', optionalpackage)
            }
        }

        // ...(activeComment && { id: activeComment }),
        let currentDependencyArr: ICurrentSelectedOptionsWithId[] = [
            ...(getCurrentVariantId !== -1
                ? [
                      {
                          field: '@PR_VARIANT',
                          id: getCurrentVariantId,
                      },
                  ]
                : []),
            ...(getCurrentPrPtId !== -1
                ? [
                      {
                          field: '@PR_PT',
                          id: getCurrentPrPtId,
                      },
                  ]
                : []),
        ]

        // Update data if PolicyDetails is loaded
        if ((mainProduct?.params?.PolicyDetails?.length ?? 0) > 0) {
            updateFormValues(mainProduct?.params?.PolicyDetails ?? [])
        }

        // Update data if Quotation is available
        if (
            quotationData?.PolicyDetails &&
            (mainProduct?.params?.PolicyDetails?.length ?? 0) > 0
        ) {
            updateFormValues(quotationData?.PolicyDetails)
        }

        setCurrentSelectedOptionsKeywordId(currentDependencyArr)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        healthProductDataList,
        getCurrentPrPtId,
        getCurrentVariantId,
        healthProductInput?.InputKeywordDefaultValues,
        mainProduct?.params?.PolicyDetails,
        quotationData?.PolicyDetails,
    ])

    const getQuotationFormData = () => {
        const keysToHold: string[] = [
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
            ...(quotationData
                ? [...convertedFormArray]
                : [
                      { key: '@PR_ID', value: prId },
                      ...(suggestionCode.length > 0
                          ? [{ key: '@SUGGESTION_CODE', value: suggestionCode }]
                          : []),
                      { key: '@IS_SINGLE_PRODUCT', value: 'Y' },
                      ...(prVariant.length > 0
                          ? [{ key: '@PR_VARIANT', value: prVariant }]
                          : []),
                      ...healthAdditionalData,
                      ...convertedFormArray,
                  ]),
        ]

        const apiObj = {
            ...apiHealthData,
            PolicyDetails: getFinalPolicyData,
            InsuredDetails:
                quotationData?.InsuredDetails || apiHealthData?.InsuredDetails,
        } as IHealthApiSetObjectState

        return apiObj
    }

    const handleCustomiseSubmit = async () => {
        const isValid = await customInputsForm.trigger()
        const isHavingQuotationIDUpdate =
            !!quotationId &&
            Object.keys(customInputsForm.formState?.dirtyFields).length === 0
        if (isHavingQuotationIDUpdate) {
            console.log('test')
            searchParams.delete('quotationId')
            setSearchParams(searchParams)
        }
        // console.log(customInputsForm.formState)
        if (!isValid) {
            return false
        }
        setShowPremiumBreakup(true)
    }

    console.log(filterChildAddOnsDependencyFieldsOptions)

    const isInputsApiLoading =
        customHealthProductRequest.isFetching ||
        customHealthProductRequest.isLoading ||
        customProductSuggestion?.isLoading ||
        customProductSuggestion.isFetching ||
        isQuotationApiLoading

    const defaultValues = healthProductDataList?.[0]?.params?.PolicyDetails
    return {
        InputKeywordDefaultValues:
            healthProductInput?.InputKeywordDefaultValues ?? null,
        filteredInputFields: filterDependencyFieldsOptions,
        filterAddonsFields: filterAddOnsDependencyFieldsOptions,
        filterChildAddOnsFields: filterChildAddOnsDependencyFieldsOptions,

        quotationId,
        mainProduct,
        ridersInputs,

        defaultValues,
        modalValuesPrPt,
        uniqueRiderCover,
        customInputsForm,
        showPremiumBreakup,
        isInputsApiLoading,
        quotationPremiumData,
        getQuotationFormData,
        handleCustomiseSubmit,
        setShowPremiumBreakup,
        currentSelectedOptionsKeywordId,
        setCurrentSelectedOptionsKeywordId,
    }
}
