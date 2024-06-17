import { yupResolver } from '@hookform/resolvers/yup'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useQuery } from 'react-query'
import { Outlet, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useInsureGroup } from 'src/modules/healthInsurance/hooks'
import {
    ICurrentSelectedProduct,
    IFeatureList,
    IHealthApiSetObjectState,
    ISelectedCheckbox,
    Nullable,
    calculateAge,
    healthFormSetup,
} from 'src/utilities'
import { useCustomerContext } from '../customer'
import { EHealthInsuranceMemberSteps, HealthContext } from './context'
import { useHealthInitialApiObject } from './healthApiObject'
import { parseData } from './healthProvider.helper'

export const HealthProvider = () => {
    const insureGroup = useInsureGroup()
    const { customerData } = useCustomerContext()
    const { healthInitialApiObject } = useHealthInitialApiObject()
    const [activeStep, setActiveStep] = useState<EHealthInsuranceMemberSteps>(
        EHealthInsuranceMemberSteps.insureMember
    )

    const [apiHealthData, setApiHealthData] = useState<
        Nullable<IHealthApiSetObjectState>
    >(healthInitialApiObject)

    const [selectedProductData, setSelectedProductData] =
        useState<Nullable<ICurrentSelectedProduct>>(null)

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

    const getProductFeaturesList = useQuery(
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

    // Handle the selected features preference List
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
    const handleFeaturePreferenceChange = useCallback(
        (title: string) => {
            if (selectedFeatures.includes(title)) {
                setSelectedFeatures((prevSelected) =>
                    prevSelected.filter((feature) => feature !== title)
                )
            } else {
                setSelectedFeatures((prevSelected) => [...prevSelected, title])
            }
        },
        [selectedFeatures]
    )

    const [searchParams] = useSearchParams()

    // To get the data from URL & store in the healthAPI object
    const urlParams = new URLSearchParams(window.location.search)
    const data = parseData(urlParams.toString(), 'serializeData')

    const updatedPolicyDetails = useMemo(() => {
        if (!data || !apiHealthData) return

        const updatedValueCoverage = data.coverType
        let details = apiHealthData.PolicyDetails.map((entry) =>
            entry.key === '@COVERAGETYPE'
                ? { ...entry, value: updatedValueCoverage }
                : entry
        )

        const isHavingDiseases = data.insuredMembersDiseases?.find(
            (item: { diseaseName: string }) =>
                item.diseaseName === 'None of Above'
        )
            ? 'N'
            : 'Y'

        details = details.map((entry) => {
            if (entry.key === '@PR_SA') {
                return { ...entry, value: searchParams.get('sumAssured') ?? '' }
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

    const selectedCheckboxes = useMemo(() => {
        if (!data) return []

        const checkboxes: ISelectedCheckbox[] = []

        ;(data.insurerMemberGroup as typeof insureGroup)?.forEach((group) => {
            group.insurerMember?.forEach((member) => {
                if (member.isActive) {
                    const dob = member.dob ? new Date(member.dob) : null
                    const formattedDOB = dob
                        ? `${dob.getDate()}-${dob.getMonth() + 1}-${dob.getFullYear()}`
                        : ''
                    const gender = [
                        'gmother',
                        'mother',
                        'daughter',
                        'motherinlaw',
                    ].includes(member.memberType ?? '')
                        ? 'F'
                        : 'M'
                    const category =
                        calculateAge(member.dob ?? '') < 18 ? 'C' : 'A'

                    const insuredInputs = [
                        { key: '@INSUREDDOB', value: formattedDOB },
                        { key: '@INSUREDGENDER', value: gender },
                        { key: '@INSUREDCATEGORY', value: category },
                        {
                            key: '@INSURED_RD_CI_SA',
                            value: '',
                        },
                        {
                            key: '@INSUREDRELATIONSHIP',
                            value: member.memberType?.toUpperCase(),
                        },
                    ]

                    checkboxes.push({ InsuredInputs: insuredInputs })
                }
            })
        })

        return checkboxes
    }, [data])

    const updatedApiHealthData = useMemo(() => {
        if (!apiHealthData || !updatedPolicyDetails) return
        return {
            ...apiHealthData,
            PolicyDetails: updatedPolicyDetails,
            InsuredDetails: selectedCheckboxes,
        }
    }, [apiHealthData, updatedPolicyDetails, selectedCheckboxes])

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

    const form = useForm({
        defaultValues: data ?? {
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
            selectedProductData,
            setSelectedProductData,
            healthFeaturesPreferencesList,
            setHealthFeaturesPreferencesList,
        }),
        [
            activeStep,
            selectedFeatures,
            handleFeaturePreferenceChange,
            apiHealthData,
            selectedProductData,
            healthFeaturesPreferencesList,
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
