import { AxiosResponse } from 'axios'
import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { PLACEHOLDER_VALUE } from 'src/components'
import { authAxios, getApiUrl } from 'src/http'
import { useHealthContext } from 'src/providers'
import {
    ICompleteHealthProductResp,
    ICurrentSelectedOptionsWithId,
    IHealthApiSetObjectState,
    IKeyValue,
    IPolicyKeyword,
    IPolicyKeywordValue,
    IProductRiderMap,
    IProductSuggestionsData,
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
    const { apiHealthData } = useHealthContext()
    const [searchParams, setSearchParams] = useSearchParams()
    const [healthProductQuotationDataList, setHealthProductQuotationDataList] =
        useState<Nullable<IProductSuggestionsData[]>>(null)
    const [completeResp, setCompleteResp] =
        useState<Nullable<ICompleteHealthProductResp>>(null)
    const [customErrors, setCustomErros] = useState<Nullable<IKeyValue[]>>(null)

    const quotationId =
        searchParams.get('quotationId') ?? completeResp?.quotationId

    // premium breakup table (initially active if we have quotationId in URL)
    const [showPremiumBreakup, setShowPremiumBreakup] =
        useState<boolean>(!!quotationId)

    // storing the dependency data
    const [
        currentSelectedOptionsKeywordId,
        setCurrentSelectedOptionsKeywordId,
    ] = useState<Nullable<ICurrentSelectedOptionsWithId[]>>(null)

    const { quotationData, isQuotationApiLoading, quotationPremiumData } =
        useHealthQuotationData(quotationId ?? '')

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

    const getCurrentVariantId =
        healthProductInput?.InputKeywordDefaultValues.find(
            (valueObj) =>
                valueObj.TextField?.toUpperCase() === prVariant.toUpperCase()
        )?.Id ?? -1

    const getCurrentPrPtId =
        healthProductInput?.InputKeywordDefaultValues.filter(
            (valueObj) => valueObj.Keyword === '@PR_PT'
        )?.find((item) => item.ValueField === prPt)?.Id ?? -1

    // Custom Inputs
    const filterDependencyFields = healthProductInput?.PolicyKeyword.filter(
        (keyword) =>
            keyword.IsMapped === false &&
            keyword.KeywordType === 'Aggregate' &&
            (keyword.AddOnsType === null || keyword.AddOnsType === 'NA') &&
            keyword.ControlGivenTo === 'AGNT'
    ) as IPolicyKeyword[]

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

    const optionalPackage = useMemo(() => {
        const data =
            getKeyValue(
                quotationData?.PolicyDetails ?? [],
                '@OPTIONALPACKAGE'
            ) ??
            getKeyValue(
                mainProduct?.params?.PolicyDetails ?? [],
                '@OPTIONALPACKAGE'
            )
        return data
    }, [mainProduct?.params?.PolicyDetails, quotationData?.PolicyDetails])

    // Riders
    const ridersInputs: Nullable<IRiderInputs[]> =
        healthProductInput?.RiderInputs ?? null

    const coverageType =
        getKeyValue(apiHealthData?.PolicyDetails ?? [], '@COVERAGETYPE') ?? ''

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
    )?.map((field) => ({
        ...field,
        KeywordValues: filterKeywordValues(field.KeywordValues),
    })) as Nullable<IPolicyKeyword[]>

    // Main Addons fields
    const filterAddOnsFields = addOnsInputs?.filter(
        (addOns) => addOns.ParentControl === null
    )

    // Child Addon Fields
    const filterChildAddOnsFields = addOnsInputs?.filter(
        (addOns) => addOns.ParentControl !== null
    )

    // PR_PT values
    const modalValuesPrPt =
        healthProductDataList?.flatMap((card) => ({
            value:
                card.finalPremiumTable?.filter(
                    (item) => item.Key === 'MODAL_PREM'
                )?.[0]?.Value ?? 0,
            // ?.map((item) => item.Value),
            year: card.policyTerm,
        })) ?? []

    // Form Setup
    const customInputsForm = useForm({
        // defaultValues: convertedPolicyDetails, // {} - Empty Initial State
    })
    const formData = customInputsForm.watch()

    // API values
    const defaultValues =
        quotationData?.PolicyDetails ||
        healthProductDataList?.[0]?.params?.PolicyDetails

    useEffect(() => {
        customInputsForm.setValue('@PR_PT', prPt)
        // customInputsForm.setValue('@OPTIONALPACKAGE', optionalPackage)

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const getOptionId = (fieldName: string, OptionValue: any) =>
            healthProductInput?.InputKeywordDefaultValues?.find(
                (item) =>
                    item.Keyword === fieldName &&
                    item.ValueField === OptionValue
            )?.Id ?? -1

        const updateFormValues = (keyWordsList: IKeyValue[]) => {
            filterDependencyFieldsOptions?.map((item) => {
                const valueItem = getKeyValue(keyWordsList, item.Keyword) ?? 0
                customInputsForm.setValue(item.Keyword, valueItem)
                currentDependencyArr = updateDependencyArr(
                    item.Keyword,
                    currentDependencyArr,
                    getOptionId(item.Keyword, valueItem)
                )
                return true
            })

            // Set the flag values
            uniqueRiderCover?.map((rider) => {
                if (
                    !mainProduct?.riders.some(
                        (item) => item.key === rider.ProductName
                    )
                )
                    return null

                const riderFlag = `@RD_${rider.ShortForm}_FLAG`
                const valueItem = getKeyValue(keyWordsList, riderFlag)
                customInputsForm.setValue(riderFlag, valueItem)

                return true
            })

            uniqueRiderCover
                ?.filter((rider) =>
                    mainProduct?.riders.find(
                        (item) => item.key === rider.ProductName
                    )
                )
                ?.map((rider) => {
                    const childRiderFields = ridersInputs?.filter(
                        (input) => input.ProductId === rider.RiderId
                    )
                    childRiderFields?.map((subRider) => {
                        const valueItem = getKeyValue(
                            keyWordsList,
                            subRider.Keyword
                        )
                        customInputsForm.setValue(
                            subRider.Keyword,
                            valueItem ?? PLACEHOLDER_VALUE
                        )
                        currentDependencyArr = updateDependencyArr(
                            subRider.Keyword,
                            currentDependencyArr,
                            getOptionId(subRider.Keyword, valueItem)
                        )

                        return true
                    })
                    return true
                })

            // addons
            filterAddOnsFields?.map((item) => {
                const valueItem = getKeyValue(keyWordsList, item.Keyword)

                customInputsForm.setValue(item.Keyword, valueItem)
                currentDependencyArr = updateDependencyArr(
                    item.Keyword,
                    currentDependencyArr,
                    getOptionId(item.Keyword, valueItem)
                )
                return true
            })

            // bind the values for fields that are to be binded on screen
            filterAddOnsFields
                ?.filter(
                    (field) =>
                        field.FieldCaption ===
                        mainProduct?.addOns?.find(
                            (item) => item.key === field.FieldCaption
                        )?.key
                )
                .map((addOn) => {
                    const subChildAddonFields = filterChildAddOnsFields?.filter(
                        (field) => field.ParentControl === addOn.Keyword
                    )
                    subChildAddonFields?.map((subChild) => {
                        const valueItem = getKeyValue(
                            keyWordsList,
                            addOn.Keyword
                        )
                        customInputsForm.setValue(
                            subChild.Keyword,
                            valueItem ?? PLACEHOLDER_VALUE
                        )
                        currentDependencyArr = updateDependencyArr(
                            subChild.Keyword,
                            currentDependencyArr,
                            getOptionId(subChild.Keyword, valueItem)
                        )

                        return true
                    })

                    return true
                })
        }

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

        // check for if there is some data on form missing to fill
        Object.keys(formData).forEach((key) => {
            if (
                formData[key as keyof typeof formData] === undefined ||
                formData[key as keyof typeof formData] === PLACEHOLDER_VALUE
            ) {
                return false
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
            ...[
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
            ],
        ]

        const apiObj = {
            ...apiHealthData,
            PolicyDetails: getFinalPolicyData,
            InsuredDetails:
                quotationData?.InsuredDetails || apiHealthData?.InsuredDetails,
        } as IHealthApiSetObjectState

        return apiObj
    }

    const isQuoteGenerated =
        !!quotationId &&
        Object.keys(formData).every(
            (field) =>
                getKeyValue(defaultValues ?? [], field) ===
                formData[field as keyof typeof formData]
        )

    const handleCustomiseSubmit = async () => {
        const formData = customInputsForm.watch()

        const isValid =
            (await customInputsForm.trigger()) &&
            !Object.keys(formData).some(
                (key) =>
                    formData[key as keyof typeof formData] ===
                        PLACEHOLDER_VALUE || !formData[key]
            )

        if (!isValid) {
            // setting errors for blank inputs
            Object.keys(formData)
                .filter(
                    (val) =>
                        formData[val] === PLACEHOLDER_VALUE || !formData[val]
                )
                .forEach((field) => {
                    customInputsForm.setError(field, {
                        message: `Field is required`,
                    })
                })
            return false
        }

        if (!isQuoteGenerated) {
            // Delete the previous quotation Id from URL & reset the form
            const params = new URLSearchParams(searchParams)
            params.delete('quotationId')
            setSearchParams(params)
            searchParams.delete('quotationId')

            // reset the form but hold values
            customInputsForm.reset({}, { keepValues: true })

            // setShowPremiumBreakup(true)
            generateQuotationId.mutate(getQuotationFormData(), {
                onSuccess: (res) => {
                    const cardsData = res.data.response.card
                    const filteredCardsData: IProductSuggestionsData[] =
                        cardsData.filter(
                            (card: { status: string }) =>
                                card.status !== 'Success'
                        ) ?? []

                    if (filteredCardsData?.length > 0) {
                        let customErr: IKeyValue[] = []
                        filteredCardsData[0].errorMessage?.map((err) => {
                            const keywordValue = customInputsForm.watch(
                                `@${err.key}`
                            )

                            // setting error on the field
                            if (
                                keywordValue !== undefined &&
                                keywordValue !== null
                            ) {
                                customInputsForm.setError(keywordValue, {
                                    message: err.value,
                                })
                            } else {
                                // setting the custom error
                                customErr = [...(customErr ?? []), err]
                            }

                            return false
                        })

                        if (customErr.length > 0) {
                            // bind the rest errors at last
                            setCustomErros(customErr)
                            window.scrollTo(0, document.body.scrollHeight)
                        }

                        return
                    }

                    const updatedFinalPremiumTableParseCardsData =
                        cardsData?.map(
                            (card: {
                                finalPremiumTable: {
                                    key: string
                                    name: string
                                    section: string
                                    value: string
                                }[]
                            }) => ({
                                ...card,
                                finalPremiumTable: card.finalPremiumTable.map(
                                    (premium: {
                                        key: string
                                        name: string
                                        section: string
                                        value: string
                                    }) => ({
                                        Key: premium.key,
                                        Name: premium.name,
                                        Section: premium.section,
                                        Value: premium.value,
                                    })
                                ),
                            })
                        )

                    setCustomErros([])
                    setShowPremiumBreakup(true)
                    setHealthProductQuotationDataList(
                        updatedFinalPremiumTableParseCardsData
                    )
                    setCompleteResp(res.data.response)

                    searchParams.set(
                        'quotationId',
                        res.data.response?.quotationId
                    )
                    setSearchParams(searchParams)
                },
            })

            return
        }

        setShowPremiumBreakup(true)
    }

    const generateQuotationId = useMutation(
        ['healthGetProductSuggestion1'],
        (data: IHealthApiSetObjectState): Promise<AxiosResponse> =>
            authAxios.post(getApiUrl('healthGetProductSuggestion'), data)
    )

    const premiumData = searchParams.get('quotationId')
        ? quotationPremiumData
        : healthProductQuotationDataList?.[0]?.finalPremiumTable

    const filteredData =
        premiumData
            ?.filter((item) => item.Value !== 0)
            ?.filter((item) => item.Section !== 'NotToDisplay') ?? []

    const premiumTableData = {
        productData:
            filteredData.filter((item) => item.Section === 'Product') ?? [],
        taxData: filteredData.filter((item) => item.Section === 'Tax') ?? [],
        riderData:
            filteredData.filter((item) => item.Section === 'Rider') ?? [],
        addonsData:
            filteredData.filter((item) => item.Section === 'AddOns') ?? [],
        optionalPackage:
            filteredData.filter(
                (item) => item.Section === 'Optional Package'
            ) ?? [],
    }

    const calculateTotal = (filteredData: { Value: number }[]) => {
        let total = 0
        filteredData.forEach((item) => {
            total += item.Value
        })
        return total
    }

    // Get total value
    const totalValue = calculateTotal(filteredData)

    const isInputsApiLoading =
        customHealthProductRequest.isFetching ||
        customHealthProductRequest.isLoading ||
        customProductSuggestion?.isLoading ||
        customProductSuggestion.isFetching ||
        isQuotationApiLoading

    const currentSelectPlanTerm = getKeyValue(
        defaultValues ?? [],
        '@INPUT_MODE'
    )

    const currentSelectPlanTermMode =
        currentSelectPlanTerm === '5'
            ? 'Lumpsum'
            : healthProductInput?.PolicyKeyword.find(
                  (item) => item.Keyword === '@INPUT_MODE'
              )?.KeywordValues?.find(
                  (item) => item.ValueField === currentSelectPlanTerm
              )?.TextField

    return {
        InputKeywordDefaultValues:
            healthProductInput?.InputKeywordDefaultValues ?? null,
        filteredInputFields: filterDependencyFieldsOptions,
        genrateQuotationLoading: generateQuotationId.isLoading,
        optionalPackageDefaultValue: optionalPackage,

        filterAddOnsFields,
        filterChildAddOnsFields,
        currentSelectPlanTermMode,

        mainProduct,
        ridersInputs,
        customErrors,
        productID,

        defaultValues,
        isQuoteGenerated,
        modalValuesPrPt,
        uniqueRiderCover,
        customInputsForm,
        showPremiumBreakup,
        isInputsApiLoading,
        handleCustomiseSubmit,
        setShowPremiumBreakup,
        currentSelectedOptionsKeywordId,
        setCurrentSelectedOptionsKeywordId,

        totalValue,
        quotationId,
        premiumTableData,
    }
}
