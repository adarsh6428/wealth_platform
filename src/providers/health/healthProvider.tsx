import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosResponse } from 'axios'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { Outlet } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useInsureGroup } from 'src/modules/healthInsurance/hooks'
import {
    IFeatureList,
    ISelectedCheckbox,
    Nullable,
    calculateAge,
    healthFormSetup,
} from 'src/utilities'
import {
    EHealthInsuranceMemberSteps,
    HealthContext,
    ICurrentSelectedProduct,
    IHealthApiSetObjectState,
} from './context'
import { useHealthInitialApiObject } from './healthApiObject'
import { parseData } from './healthProvider.helper'

export const HealthProvider = () => {
    const insureGroup = useInsureGroup()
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

    // TODO: Deprecated
    const manualCustomProductDetails = useMutation(
        ['healthGetProductSuggestion'],
        (data: IHealthApiSetObjectState): Promise<AxiosResponse> =>
            authAxios.post(getApiUrl('healthGetProductSuggestion'), data)
    )

    // TODO: Integrate the productInput API, can find the productID from selectedProductData.productID
    // TODO: selectedProductData.productID can be used for enabled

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

        details = details.map((entry) =>
            entry.key === '@PED' ? { ...entry, value: isHavingDiseases } : entry
        ) as IHealthApiSetObjectState['PolicyDetails']

        return details
    }, [data, apiHealthData])

    const selectedCheckboxes = useMemo(() => {
        if (!data) return []
        // console.log('test')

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
                        { key: '@INSURED_RD_CI_SA', value: '' }, // Needs clarification
                    ]

                    checkboxes.push({ InsuredInputs: insuredInputs })
                }
            })
        })

        // console.log(checkboxes)

        return checkboxes
    }, [data])

    const updatedApiHealthData = useMemo(() => {
        // console.log('test')
        if (!apiHealthData || !updatedPolicyDetails) return

        // console.log('test')
        return {
            ...apiHealthData,
            PolicyDetails: updatedPolicyDetails,
            InsuredDetails: selectedCheckboxes,
        }
    }, [updatedPolicyDetails, selectedCheckboxes, apiHealthData])

    useEffect(() => {
        if (data && updatedApiHealthData) {
            // Update state only if there's a change
            // console.log('test')
            // console.log(apiHealthData, updatedApiHealthData)
            if (
                JSON.stringify(apiHealthData) !==
                JSON.stringify(updatedApiHealthData)
            ) {
                // console.log('test')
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
            manualCustomProductDetails,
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
            manualCustomProductDetails,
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
