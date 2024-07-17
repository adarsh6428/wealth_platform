import { differenceInYears } from 'date-fns'
import { useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    useCustomerContext,
    useLifeInsuranceQuotationContext,
} from 'src/providers'
import { IMultipleQuoteResponse } from '..'

export interface IPlanTypeDetails {
    sachetName: string
    id: string
    sachetDescription: string
    SumAssured: string
    ModalPremium: string
}
export const useMultipleQuotes = () => {
    const { customerData, getCustomer } = useCustomerContext()
    const { reset, watch } = useFormContext()
    const [planTypeDetails, setPlanTypeDetails] = useState<IPlanTypeDetails[]>()
    const [showPlanTypes, setShowPlanTypes] = useState(false)
    const [selectedPolicyType, setSelectedPolicyType] = useState<string>('')
    const { GetModeOnPPT, GetPPTList, inputFieldsMaster } =
        useLifeInsuranceQuotationContext()

    const { productId } = useParams()

    const valuesToOmit = [
        '@PR_PT',
        '@PR_PPT',
        '@PR_SAMF',
        '@PR_ANNPREM',
        '@PR_MI',
        '@PR_MODALPREM',
    ]

    const conditionToOmit = {
        '@PR_PT': inputFieldsMaster?.PT === 0 || inputFieldsMaster?.PT === 2,
        '@PR_PPT': inputFieldsMaster?.PPT === 0 || inputFieldsMaster?.PPT === 2,
        '@PR_SAMF':
            inputFieldsMaster?.SAMF === 0 || inputFieldsMaster?.SAMF === 2,
        '@PR_ANNPREM':
            inputFieldsMaster?.AnnualPremium === 0 ||
            inputFieldsMaster?.AnnualPremium === 2,
        '@PR_MI': inputFieldsMaster?.MI === 0 || inputFieldsMaster?.MI === 2,
        '@PR_MODALPREM':
            inputFieldsMaster?.ModalPremium === 0 ||
            inputFieldsMaster?.ModalPremium === 2,
    }

    const payload = {
        ProductId: productId ?? '',
        Inputs: [
            {
                key: '@LI_ENTRY_AGE',
                value: differenceInYears(
                    new Date(),
                    new Date(customerData?.dob ?? new Date())
                ).toString(),
            },
            {
                key: '@LI_GENDER',
                value: customerData?.gender.toUpperCase() ?? '',
            },
        ],
    }

    const postGenerateMultipleQuote = useQuery(
        ['postGenerateMultipleQuote', productId],
        () => authAxios.post(getApiUrl('postGenerateMultipleQuote'), payload),
        {
            select: (data) => data?.data?.response as IMultipleQuoteResponse[],
            enabled: !!customerData,
            onSuccess: (res) => {
                if (!res) return
                const data = res?.map((policyType) => {
                    const planDetail = {
                        sachetName: policyType.sachetName,
                        sachetDescription: policyType.sachetDescription,
                        SumAssured:
                            policyType.apiResponse.quotationData.find(
                                (data) => data.key === 'SumAssured'
                            )?.value ?? '',
                        ModalPremium:
                            policyType.apiResponse.quotationData.find(
                                (data) => data.key === 'ModalPremium'
                            )?.value ?? '',
                        id: policyType.apiResponse.transactionId.toString(),
                    }

                    return planDetail
                })
                setPlanTypeDetails(data)
            },
        }
    )

    const handleGetPlanTypeDetails = () => {
        setShowPlanTypes(true)
        // if (selectedPolicyType) return setShowPlanTypes(true)
        // if (getCustomer.isFetched) postGenerateMultipleQuote.mutate()
    }

    const handleOnPlanTypeChange = () => {
        const resData = postGenerateMultipleQuote?.data
        if (!resData) return
        const parsedInputFieldValues: {
            key: string
            value: string | number
        }[] = JSON.parse(
            resData.find(
                (plan) =>
                    plan.apiResponse.transactionId.toString() ===
                    selectedPolicyType
            )?.apiResponse.inputJson ?? ''
        )
        const inputFieldValues = parsedInputFieldValues?.reduce(
            (acc, curr) => {
                if (curr.key === '@INPUT_MODE') {
                    acc[curr.key] = Number(curr.value)
                } else if (
                    (valuesToOmit.includes(curr.key) &&
                        conditionToOmit[
                            curr.key as keyof typeof conditionToOmit
                        ]) ||
                    curr.key.includes('@FUND_FLAG')
                ) {
                    return acc
                } else {
                    acc[curr.key] = curr.value
                }
                return acc
            },
            {} as Record<string, string | number>
        )

        setShowPlanTypes(false)
        reset(inputFieldValues)
        const PTValue = inputFieldValues?.['@PR_PT']
        if (PTValue) {
            GetPPTList(Number(PTValue))
            GetModeOnPPT()
        }
        console.log({ form: watch(), inputFieldValues })
    }

    return {
        postGenerateMultipleQuote,
        showPlanTypes,
        setShowPlanTypes,
        planTypeDetails,
        handleGetPlanTypeDetails,
        handleOnPlanTypeChange,
        setSelectedPolicyType,
        selectedPolicyType,
    }
}
