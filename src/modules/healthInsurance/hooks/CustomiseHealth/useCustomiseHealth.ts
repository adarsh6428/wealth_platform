import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { useHealthContext } from 'src/providers'
import {
    ICurrentSelectedOptionsWithId,
    IHealthApiSetObjectState,
    IPolicyKeyword,
    IPolicyKeywordValue,
    IProductRiderMap,
    IRiderInputs,
    Nullable,
    getKeyValue,
} from 'src/utilities'
import {
    useCustomHealthProductRequest,
    useHealthApiRequest,
    useHealthQuotationData,
} from '../useHealthData'

export const useCustomiseHealth = () => {
    // const { quotationId } = useParams()
    const [searchParams] = useSearchParams()
    const quotationId = searchParams.get('quotationId')
    const { apiHealthData } = useHealthContext()
    const [showPremiumBreakup, setShowPremiumBreakup] =
        useState<boolean>(!!quotationId)
    const [
        currentSelectedOptionsKeywordId,
        setCurrentSelectedOptionsKeywordId,
    ] = useState<Nullable<ICurrentSelectedOptionsWithId[]>>(null)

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

    console.log(healthProductInput)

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

    // TODO: fix the condition (getting -1)
    const getCurrentPrPtId =
        healthProductInput?.InputKeywordDefaultValues.find(
            (valueObj) => valueObj.TextField === prPt
        )?.Id ?? -1
    console.log(getCurrentVariantId)

    // const getDependencyValue = (item: string) =>
    //     healthProductInput?.InputKeywordDefaultValues.find(
    //         (valueObj) => valueObj.Id === parseInt(item, 10)
    //     )?.Id
    // console.log(healthProductInput)

    // console.log(currentSelectedOptionsKeywordId)

    const hasMatchingDependency = (dependenciesArr: string[]) =>
        dependenciesArr?.some((item) =>
            currentSelectedOptionsKeywordId
                ?.map((item) => item.id)
                ?.includes(parseInt(item, 10))
        )

    const filterDependencyFields = filteredInputFields?.filter((field) => {
        if (field.Dependencies === '' || field.Dependencies === null) {
            return true // include the field if Dependencies is empty
        }
        const dependenciesArr = field.Dependencies?.split(',')
        // console.log(dependenciesArr, field.Keyword)
        return hasMatchingDependency(dependenciesArr)
    })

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

    // console.log(filterDependencyFields)

    // Custom Input dependency graphs
    // const KeywordAndParentKeywords: {
    //     [key: string]: string[]
    // } = {}
    // const DependentKeywordAndParentKeywordValues: {
    //     DependentKeywordName: string
    //     KeywordName: string
    //     Value: string
    // }[] = []
    // // console.log(KeywordAndParentKeywords)
    // // console.log(DependentKeywordAndParentKeywordValues)
    // const FillKeywordAndParentKeywords = (field: IPolicyKeyword) => {
    //     if (!field.Dependencies) return
    //     const dearr = field.Dependencies.split(',')
    //     const filteredarr =
    //         healthProductInput?.InputKeywordDefaultValues.filter((r) =>
    //             dearr.includes(r.Id.toString())
    //         ) ?? []
    //     const tparent: string[] = []
    //     const tdependent: {
    //         DependentKeywordName: string
    //         KeywordName: string
    //         Value: string
    //     }[] = []

    //     filteredarr.forEach((a) => {
    //         if (!tparent.includes(a.Keyword)) {
    //             tparent.push(a.Keyword)
    //         }
    //         tdependent.push({
    //             DependentKeywordName: field.Keyword,
    //             KeywordName: a.Keyword,
    //             Value: a.ValueField,
    //         })
    //     })

    //     KeywordAndParentKeywords[field.Keyword] = tparent

    //     tdependent.forEach((de) => {
    //         const exists = DependentKeywordAndParentKeywordValues.some(
    //             (x) =>
    //                 x.DependentKeywordName === de.DependentKeywordName &&
    //                 x.KeywordName === de.KeywordName &&
    //                 x.Value === de.Value
    //         )

    //         if (!exists) {
    //             DependentKeywordAndParentKeywordValues.push(de)
    //         }
    //     })
    // }

    // const KeywordValuesAndParentKeywords: {
    //     [key: string]: { [key: string]: string[] }
    // } = {}
    // const DependentKeywordValuesAndParentKeywordValues: {
    //     DependentKeywordName: string
    //     KeywordName: string
    //     Value: string
    //     DependentValue: string
    // }[] = []
    // // console.log(KeywordValuesAndParentKeywords)
    // // console.log(DependentKeywordValuesAndParentKeywordValues)
    // const FillDependentKeywordValuesAndParentKeywordValues = (
    //     field: IPolicyKeyword
    // ) => {
    //     // console.log(field)
    //     // fill KeywordValuesAndParentKeywords and DependentKeywordValuesAndParentKeywordValues
    //     if (field.KeywordValues != null && field.KeywordValues.length > 0) {
    //         const kvdict: {
    //             [key: string]: string[]
    //         } = {}
    //         field.KeywordValues?.forEach((kv) => {
    //             if (kv.Dependencies !== null && kv.Dependencies !== '') {
    //                 const dearr = kv.Dependencies.split(',')
    //                 const filteredarr =
    //                     healthProductInput?.InputKeywordDefaultValues.filter(
    //                         (r) => dearr.includes(r.Id.toString())
    //                     ) ?? []
    //                 const tparent: string[] = []
    //                 const tdependent: {
    //                     DependentKeywordName: string
    //                     DependentValue: string
    //                     KeywordName: string
    //                     Value: string
    //                 }[] = []

    //                 filteredarr.forEach((de) => {
    //                     if (tparent.indexOf(de.Keyword) < 0) {
    //                         tparent.push(de.Keyword)
    //                     }
    //                     const obj = {
    //                         DependentKeywordName: field.Keyword,
    //                         DependentValue: kv.ValueField,
    //                         KeywordName: de.Keyword,
    //                         Value: de.ValueField,
    //                     }
    //                     tdependent.push(obj)
    //                 })

    //                 kvdict[kv.ValueField] = tparent

    //                 tdependent.forEach((de) => {
    //                     if (
    //                         DependentKeywordValuesAndParentKeywordValues.filter(
    //                             (x) =>
    //                                 x.DependentKeywordName ===
    //                                     de.DependentKeywordName &&
    //                                 x.KeywordName === de.KeywordName &&
    //                                 x.Value === de.Value &&
    //                                 x.DependentValue === de.DependentValue
    //                         ).length === 0
    //                     ) {
    //                         DependentKeywordValuesAndParentKeywordValues.push(
    //                             de
    //                         )
    //                     }
    //                 })
    //             }
    //         })

    //         if (Object.keys(kvdict).length > 0)
    //             KeywordValuesAndParentKeywords[field.Keyword] = kvdict
    //     }
    // }

    // const dependencyTable = []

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

    // TODO: Addons
    // console.log(
    //     healthProductInput?.PolicyKeyword.filter(
    //         (item) => item.AddOnsType === 'AddOns'
    //     )
    // )
    const addOnsInputs = healthProductInput?.PolicyKeyword.filter(
        (item) => item.AddOnsType === 'AddOns'
    )

    // Main Addons fields
    const filterAddOnsFields = addOnsInputs?.filter((addOns) => {
        if (addOns.Dependencies === '' && addOns.ParentControl === null) {
            return true
        }
        const dependenciesArr = addOns.Dependencies.split(',')
        return hasMatchingDependency(dependenciesArr)
    })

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
    const filterChildAddOnsFields =
        onlyParentControlAddons?.filter((addOns) => {
            if (addOns.ParentControl === '') {
                return true
            }
            const dependenciesArr = addOns.Dependencies.split(',')
            return hasMatchingDependency(dependenciesArr)
        }) ?? null

    const filterChildAddOnsDependencyFieldsOptions =
        filterChildAddOnsFields?.map((field) => ({
            ...field,
            KeywordValues: filterKeywordValues(field.KeywordValues),
        })) as Nullable<IPolicyKeyword[]>
    // console.log(filterChildAddOnsDependencyFieldsOptions)

    // PR_PT values
    const modalValuesPrPt =
        healthProductDataList?.flatMap((card) => ({
            value:
                card.finalPremiumTable?.filter(
                    (item) => item.Keyword === 'MODAL_PREM'
                )?.[0]?.Value ?? 0,
            // ?.map((item) => item.Value),
            year: card.policyTerm,
        })) ?? []

    // Form Setup
    const customInputsForm = useForm({
        // defaultValues: convertedPolicyDetails, // {}
    })
    console.log(customInputsForm.watch())

    useEffect(() => {
        // Prefill the params Data
        customInputsForm.setValue('@PR_PT', prPt)
        setCurrentSelectedOptionsKeywordId([
            {
                field: '@PR_VARIANT',
                id: getCurrentVariantId,
            },
            {
                field: '@PR_PT',
                id: getCurrentPrPtId,
            },
        ])
        if ((mainProduct?.params?.PolicyDetails?.length ?? 0) > 0) {
            filterDependencyFieldsOptions?.map((item) => {
                const valueItem = mainProduct?.params?.PolicyDetails.find(
                    (field) => field.key === item.Keyword
                )?.value
                customInputsForm.setValue(item.Keyword, valueItem)
                return true
            })

            ridersInputs?.map((item) => {
                const valueItem = mainProduct?.params?.PolicyDetails.find(
                    (field) => field.key === item.Keyword
                )?.value
                customInputsForm.setValue(item.Keyword, valueItem)
                return true
            })

            // TODO: Addons prefill
        }

        // Update data if Quotation is available
        if (quotationData?.PolicyDetails) {
            const policyDetailsValues = quotationData.PolicyDetails.reduce(
                (acc, curr) => {
                    acc[curr.key] = curr.value
                    return acc
                },
                {} as { [key: string]: string }
            )

            // Set the values for all keys in PolicyDetails
            Object.entries(policyDetailsValues).forEach(([key, value]) =>
                customInputsForm.setValue(key, value)
            )
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        // customInputsForm,
        // filterDependencyFieldsOptions,
        getCurrentVariantId,
        mainProduct?.params?.PolicyDetails,
        prPt,
        quotationData,
        sumAssured,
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
        if (!isValid) {
            return false
        }
        // TODO: enable when conditon fixes
        // setShowPremiumBreakup(true)
    }

    const isInputsApiLoading =
        customHealthProductRequest.isFetching ||
        customHealthProductRequest.isLoading ||
        customProductSuggestion?.isLoading ||
        customProductSuggestion.isFetching ||
        isQuotationApiLoading

    return {
        InputKeywordDefaultValues:
            healthProductInput?.InputKeywordDefaultValues ?? null,
        filteredInputFields: filterDependencyFieldsOptions,
        filterAddonsFields: filterAddOnsDependencyFieldsOptions,
        filterChildAddOnsFields: filterChildAddOnsDependencyFieldsOptions,

        quotationId,
        mainProduct,
        ridersInputs,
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
