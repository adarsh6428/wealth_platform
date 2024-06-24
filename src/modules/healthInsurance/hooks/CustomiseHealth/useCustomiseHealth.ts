import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useParams, useSearchParams } from 'react-router-dom'
import { useHealthContext } from 'src/providers'
import {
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
    const { quotationId } = useParams()
    const [searchParams] = useSearchParams()
    const { apiHealthData } = useHealthContext()
    // show default when the quotationid is available.
    const [showPremiumBreakup, setShowPremiumBreakup] =
        useState<boolean>(!!quotationId)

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

    // Custom Inputs
    const filteredInputFields = healthProductInput?.PolicyKeyword.filter(
        (keyword) =>
            keyword.IsMapped === false &&
            keyword.KeywordType === 'Aggregate' &&
            (keyword.AddOnsType === null || keyword.AddOnsType === 'NA') &&
            keyword.ControlGivenTo === 'AGNT'
    ) as IPolicyKeyword[]
    console.log(healthProductInput?.PolicyKeyword)

    const getDependencyValue = (item: string) =>
        healthProductInput?.InputKeywordDefaultValues.find(
            (valueObj) => valueObj.Id === parseInt(item, 10)
        )?.ValueField

    const hasMatchingDependency = (dependenciesArr: string[]) =>
        dependenciesArr?.some((item) => {
            const dependencyValue = getDependencyValue(item)
            return dependencyValue?.toLowerCase() === prVariant.toLowerCase()
        })

    const filterDependencyFields = filteredInputFields?.filter((field) => {
        if (field.Dependencies === '') {
            return true
        }
        const dependenciesArr = field.Dependencies?.split(',')
        return hasMatchingDependency(dependenciesArr)
    })

    const filterKeywordValues = (keywordValues: IPolicyKeywordValue[]) =>
        keywordValues
            .filter((value) => {
                if (value.Dependencies === '' || value.Dependencies === null) {
                    return true
                }
                const dependenciesArr = value.Dependencies?.split(',')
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
    const addOnsInputs = healthProductInput?.PolicyKeyword.filter(
        (item) => item.AddOnsType === 'AddOns'
    )

    const filterAddOnsFields =
        addOnsInputs?.filter((addOns) => {
            if (addOns.Dependencies === '') {
                return true
            }
            const dependenciesArr = addOns.Dependencies.split(',')
            return hasMatchingDependency(dependenciesArr)
        }) ?? null
    // console.log(filterAddOnsFields)

    const filterAddOnsDependencyFieldsOptions = filterAddOnsFields?.map(
        (field) => ({
            ...field,
            KeywordValues: filterKeywordValues(field.KeywordValues),
        })
    ) as IPolicyKeyword[]
    // console.log(filterAddOnsDependencyFieldsOptions)

    // PR_PT values
    const modalValuesPrPt =
        healthProductDataList?.flatMap((card) =>
            card.finalPremiumTable
                .filter((item) => item.Keyword === 'MODAL_PREM')
                ?.map((item) => item.Value)
        ) ?? []

    // Form Setup
    const customInputsForm = useForm({
        // defaultValues: {
        //     '@PR_SA': '',
        //     '@PR_PT': prPt,
        // },
    })

    // console.log(quotationData?.PolicyDetails)

    useEffect(() => {
        customInputsForm.setValue('@PR_SA', sumAssured)
        customInputsForm.setValue('@PR_PT', prPt)
        if (quotationData?.PolicyDetails) {
            const policyDetailsValues = quotationData.PolicyDetails.reduce(
                (acc, curr) => {
                    acc[curr.key] = curr.value
                    return acc
                },
                {} as { [key: string]: string }
            )
            // console.log(policyDetailsValues)

            // Set the values for all keys in PolicyDetails
            Object.entries(policyDetailsValues).forEach(([key, value]) => {
                customInputsForm.setValue(key, value)
            })
        }
    }, [customInputsForm, prPt, quotationData, sumAssured])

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
        setShowPremiumBreakup(true)
    }

    const isInputsApiLoading =
        customHealthProductRequest.isFetching ||
        customHealthProductRequest.isLoading ||
        customProductSuggestion?.isLoading ||
        customProductSuggestion.isFetching ||
        isQuotationApiLoading

    return {
        filteredInputFields: filterDependencyFieldsOptions,
        filterAddonsFields: filterAddOnsDependencyFieldsOptions,
        // addOnsData,
        // filterAddOnsFields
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
    }
}
