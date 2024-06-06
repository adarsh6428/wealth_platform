import { yupResolver } from '@hookform/resolvers/yup'
import { useCallback, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useQuery } from 'react-query'
import { Outlet } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useInsureGroup } from 'src/modules/healthInsurance/hooks'
import {
    IFeatureList,
    IProductSuggestionsData,
    Nullable,
    healthFormSetup,
} from 'src/utilities'
import {
    EHealthInsuranceMemberSteps,
    HealthContext,
    IHealthApiSetObjectState,
} from './context'
import { useHealthInitialApiObject } from './healthApiObject'

export const HealthProvider = () => {
    const insureGroup = useInsureGroup()
    const { healthInitialApiObject } = useHealthInitialApiObject()
    const [activeStep, setActiveStep] = useState<EHealthInsuranceMemberSteps>(
        EHealthInsuranceMemberSteps.insureMember
    )
    const [apiHealthData, setApiHealthData] = useState<
        Nullable<IHealthApiSetObjectState>
    >(healthInitialApiObject)

    const [healthProductSuggestionList, setHealthProductSuggestionList] =
        useState<Nullable<IProductSuggestionsData[]>>(null)
    const [selectedProductData, setSelectedProductData] =
        useState<Nullable<IProductSuggestionsData>>(null)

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

    const form = useForm({
        defaultValues: {
            // TODO: To set default values for form
            coverType: apiHealthData?.PolicyDetails.find(
                (item) => item.key === '@COVERAGETYPE'
            )?.value,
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
            healthProductSuggestionList,
            setHealthProductSuggestionList,
            healthFeaturesPreferencesList,
            setHealthFeaturesPreferencesList,
        }),
        [
            activeStep,
            selectedFeatures,
            handleFeaturePreferenceChange,
            apiHealthData,
            selectedProductData,
            healthProductSuggestionList,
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
