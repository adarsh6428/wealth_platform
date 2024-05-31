import { yupResolver } from '@hookform/resolvers/yup'
import { useCallback, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Outlet } from 'react-router-dom'
import { useInsureGroup } from 'src/modules/healthInsurance/hooks'
import {
    IFilterHealthValues,
    Nullable,
    ProductSuggestionsData,
    healthFormSetup,
} from 'src/utilities'
import { useCustomerContext } from '../customer'
import {
    EHealthInsuranceMemberSteps,
    HealthContext,
    IHealthApiSetObjectState,
} from './context'
import { healthInitialApiObject } from './healthApiObject'

export const HealthProvider = () => {
    const insureGroup = useInsureGroup()
    const { customerData } = useCustomerContext()
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
    const [activeStep, setActiveStep] = useState<EHealthInsuranceMemberSteps>(
        EHealthInsuranceMemberSteps.insureMember
    )
    const [apiHealthData, setApiHealthData] =
        useState<IHealthApiSetObjectState>(healthInitialApiObject)

    const [healthProductSuggestionList, setHealthProductSuggestionList] =
        useState<Nullable<ProductSuggestionsData[]>>(null)

    const [healthFeaturesPreferencesList, setHealthFeaturesPreferencesList] =
        useState('')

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

    // Update the PIN code from Customer profile
    useMemo(() => {
        const updatedPolicyDetails = apiHealthData.PolicyDetails.map(
            (detail) => {
                if (detail.key === '@PINCODE') {
                    return {
                        ...detail,
                        value:
                            customerData?.customerAddresses.find(
                                (item) => item.addressType === 'Permanent'
                            )?.pinCode ?? '400001',
                    }
                }
                return detail
            }
        )
        setApiHealthData((prevState) => ({
            ...prevState,
            PolicyDetails: updatedPolicyDetails,
        }))
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [customerData])

    const form = useForm({
        defaultValues: {
            // TODO: To set default values for form
            coverType: apiHealthData.PolicyDetails.find(
                (item) => item.key === '@COVERAGETYPE'
            )?.value,
            insurerMemberGroup: insureGroup,
        },
        resolver: yupResolver(healthFormSetup),
    })

    const [healthFilterValues, setHealthFilterValues] =
        useState<IFilterHealthValues>({
            sumAssured: 'Any',
            sumAssuredInput: '1000000',
            waitingPeriod: 'Any',
            insurer: ['Any'],
        })

    const value = useMemo(
        () => ({
            activeStep,
            setActiveStep,
            selectedFeatures,
            handleFeaturePreferenceChange,
            apiHealthData,
            setApiHealthData,
            healthFilterValues,
            setHealthFilterValues,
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
            healthFilterValues,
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
