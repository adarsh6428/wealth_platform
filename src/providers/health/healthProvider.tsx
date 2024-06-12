import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosResponse } from 'axios'
import { useCallback, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { Outlet } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useInsureGroup } from 'src/modules/healthInsurance/hooks'
import { IFeatureList, Nullable, healthFormSetup } from 'src/utilities'
import {
    EHealthInsuranceMemberSteps,
    HealthContext,
    ICurrentSelectedProduct,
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

    // const [searchParams] = useSearchParams()
    function parseData(queryString: string) {
        const urlParams = new URLSearchParams(queryString)
        const data = urlParams.get('serializeData')
        return data ? JSON.parse(decodeURIComponent(data)) : null
    }
    const urlParams = new URLSearchParams(window.location.search)
    const data = parseData(urlParams.toString())
    console.log(data)

    // TODO: Test the insured details not working
    const form = useForm({
        defaultValues: data ?? {
            insurerMemberGroup: insureGroup,
        },
        // {
        //     // TODO: To set default values for form
        //     coverType:
        //         (searchParams.get('coverType') ||
        //             apiHealthData?.PolicyDetails.find(
        //                 (item) => item.key === '@COVERAGETYPE'
        //             )?.value) ??
        //         undefined,
        //     proposerInsured:
        //         searchParams.get('coverType')?.split(',') ?? undefined,
        //     insurerMemberGroup: insureGroup,
        // },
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
