import { yupResolver } from '@hookform/resolvers/yup'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { Outlet, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useClientFamily } from 'src/modules/clientProfile'
import { useInsureGroup } from 'src/modules/healthInsurance/hooks'
import {
    IFeatureList,
    IHealthApiSetObjectState,
    IProductSuggestionLog,
    Nullable,
    healthFormSetup,
} from 'src/utilities'
import { useCustomerContext } from '../customer'
import { EHealthInsuranceMemberSteps, HealthContext } from './context'
import { useHealthInitialApiObject } from './healthApiObject'
import { parseData } from './healthProvider.helper'

export const HealthProvider = () => {
    const insureGroup = useInsureGroup()
    const { customerData } = useCustomerContext()
    const { familyDetails } = useClientFamily()
    const { healthInitialApiObject } = useHealthInitialApiObject()
    const [activeStep, setActiveStep] = useState<EHealthInsuranceMemberSteps>(
        EHealthInsuranceMemberSteps.insureMember
    )

    const [apiHealthData, setApiHealthData] = useState<
        Nullable<IHealthApiSetObjectState>
    >(healthInitialApiObject)

    // Get the Features List
    const [healthFeaturesPreferencesList, setHealthFeaturesPreferencesList] =
        useState<Nullable<IFeatureList[]>>(null)

    const customerPinCode =
        customerData?.customerAddresses.find(
            (item) => item.addressType === 'Permanent'
        )?.pinCode ??
        customerData?.customerAddresses.find(
            (item) => item.addressType === 'Communication'
        )?.pinCode

    const isIndianNational = customerData?.customerAddresses.some(
        (item) => item.countryName.toLowerCase() === 'india'
    )
        ? 'Y'
        : 'N'

    useQuery(
        ['getProductFeaturesList'],
        () => authAxios.get(getApiUrl('getProductFeaturesList')),
        {
            onSuccess: (res) => {
                const featuresData = res.data.response.features.sort(
                    (a: { sequence: string }, b: { sequence: string }) =>
                        parseInt(a.sequence, 10) - parseInt(b.sequence, 10)
                )
                setHealthFeaturesPreferencesList(featuresData)
            },
            enabled: !healthFeaturesPreferencesList,
        }
    )

    const updateProductSuggestionsLog = useMutation(
        ['updateProductSuggestionLog'],
        (values: IProductSuggestionLog) =>
            authAxios.put(getApiUrl('updateProductSuggestionLog'), values)
    )

    // Handle the selected features preference List
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
    const handleFeaturePreferenceChange = useCallback(
        (title: string) => {
            if (selectedFeatures?.includes(title)) {
                setSelectedFeatures(
                    (prevSelected) =>
                        prevSelected?.filter((feature) => feature !== title) ??
                        []
                )
            } else {
                setSelectedFeatures((prevSelected) => [
                    ...(prevSelected ?? []),
                    title,
                ])
            }
        },
        [selectedFeatures]
    )

    const [searchParams] = useSearchParams()

    // To get the data from URL & store in the healthAPI object
    const urlParams = new URLSearchParams(window.location.search)
    const data = parseData(urlParams.toString(), 'insurerData')

    const updatedPolicyDetails = useMemo(() => {
        if (!data || !apiHealthData) return

        const updatedValueCoverage = searchParams?.get('coverType') ?? ''
        const isHavingDiseases = searchParams?.get('diseases') ?? ''
        const sumAssured = searchParams.get('sumAssured') ?? ''
        const details = apiHealthData.PolicyDetails.map((entry) => {
            if (entry.key === '@COVERAGETYPE') {
                return { ...entry, value: updatedValueCoverage }
            }
            if (entry.key === '@PR_SA') {
                return { ...entry, value: sumAssured }
            }
            if (entry.key === '@PED') {
                return { ...entry, value: isHavingDiseases }
            }
            if (entry.key === '@PINCODE' && customerPinCode) {
                return { ...entry, value: customerPinCode }
            }
            if (entry.key === '@IS_INDIAN_NATIONAL') {
                return {
                    ...entry,
                    value: isIndianNational,
                }
            }
            return entry
        }) as IHealthApiSetObjectState['PolicyDetails']

        return details
    }, [data, apiHealthData, customerPinCode, searchParams, isIndianNational])

    const updatedApiHealthData = useMemo(() => {
        if (!apiHealthData || !updatedPolicyDetails) return
        return {
            ...apiHealthData,
            PolicyDetails: updatedPolicyDetails,
            InsuredDetails: data,
        }
    }, [apiHealthData, updatedPolicyDetails, data])

    useEffect(() => {
        if (data && updatedApiHealthData) {
            // Update state only if there's a change
            if (
                JSON.stringify(apiHealthData) !==
                JSON.stringify(updatedApiHealthData)
            ) {
                setApiHealthData(
                    updatedApiHealthData as IHealthApiSetObjectState
                )
            }
        }
    }, [data, updatedApiHealthData, apiHealthData, setApiHealthData])

    const proposerInsuredOptions = useMemo(
        () => [
            {
                label: `${customerData?.firstName} (Self)`,
                value: customerData?.customerId ?? '',
            },
            ...(familyDetails ?? []).flatMap((memberType) =>
                memberType.value.map((memberInfo) => ({
                    label: memberInfo.name,
                    value: memberInfo.customerId,
                }))
            ),
        ],
        [customerData?.customerId, customerData?.firstName, familyDetails]
    )

    const form = useForm({
        defaultValues: {
            insurerMemberGroup: insureGroup,
        },
        resolver: yupResolver(healthFormSetup),
    })

    const value = useMemo(
        () => ({
            activeStep,
            setActiveStep,
            selectedFeatures,
            handleFeaturePreferenceChange,
            apiHealthData,
            setApiHealthData,
            healthFeaturesPreferencesList,
            setHealthFeaturesPreferencesList,
            proposerInsuredOptions,
            updateProductSuggestionsLog,
        }),
        [
            activeStep,
            selectedFeatures,
            handleFeaturePreferenceChange,
            apiHealthData,
            healthFeaturesPreferencesList,
            proposerInsuredOptions,
            updateProductSuggestionsLog,
        ]
    )
    return (
        <HealthContext.Provider value={value}>
            <FormProvider {...form}>
                <Outlet />
            </FormProvider>
        </HealthContext.Provider>
    )
}
