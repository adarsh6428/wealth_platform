import { yupResolver } from '@hookform/resolvers/yup'
import { useCallback, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Outlet } from 'react-router-dom'
import { useInsureGroup } from 'src/modules/healthInsurance/hooks'
import {
    Nullable,
    ProductSuggestionsData,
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
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
    const [activeStep, setActiveStep] = useState<EHealthInsuranceMemberSteps>(
        EHealthInsuranceMemberSteps.insureMember
    )
    const [apiHealthData, setApiHealthData] = useState<
        Nullable<IHealthApiSetObjectState>
    >(healthInitialApiObject)
    console.log(apiHealthData)

    const [healthProductSuggestionList, setHealthProductSuggestionList] =
        useState<Nullable<ProductSuggestionsData[]>>(null)

    const [healthFeaturesPreferencesList, setHealthFeaturesPreferencesList] =
        useState('')

    // const [selectedProductData, setSelectedProductData] = useState()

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
