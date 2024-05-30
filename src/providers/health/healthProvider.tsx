import { yupResolver } from '@hookform/resolvers/yup'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Outlet } from 'react-router-dom'
import { insureGroup } from 'src/modules/healthInsurance/health.constants'
import { IFilterHealthValues, healthFormSetup } from 'src/utilities'
import { useCustomerContext } from '../customer'
import {
    EHealthInsuranceMemberSteps,
    HealthContext,
    IHealthApiSetObjectState,
} from './context'

export const HealthProvider = () => {
    const { customerData } = useCustomerContext()

    const [activeStep, setActiveStep] = useState<EHealthInsuranceMemberSteps>(
        EHealthInsuranceMemberSteps.insureMember
    )

    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])

    const handleCheckboxChange = useCallback(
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

    const [apiHealthData, setApiHealthData] =
        useState<IHealthApiSetObjectState>({
            APIKey: 'E91EF981169447A56C620FA9366A6C73EDECB9CA8555BAC01E41D8599A4E540A0F2EEC134AF82C59BA88A14DCBB87C193E3809F10E42D2C9373115B670A19895',
            PolicyDetails: [
                {
                    key: '@RECOTYPE',
                    value: 'GRID',
                },
                {
                    key: '@PORTABLITY',
                    value: 'Y',
                },
                {
                    key: '@CHANNEL_ID',
                    value: '1',
                },
                {
                    key: '@COVERAGETYPE',
                    value: 'INFF',
                },
                {
                    key: '@PED',
                    value: 'N', // For diseases (N if there is no Disease, Y if the customer has disease)
                },
                {
                    key: '@OPD', // Default N, may change
                    value: 'N',
                },
                {
                    key: '@MATERNITY',
                    value: 'N',
                },
                {
                    key: '@GLOBALCOVER',
                    value: 'N',
                },
                {
                    key: '@ZONE', // Customer Zone
                    value: 'ZONE3', // TODO: Need master
                },
                {
                    key: '@PARENT_AGENCY_ID',
                    value: '1',
                },
                {
                    key: '@PR_PT',
                    value: '1',
                },
                {
                    key: '@IS_INDIAN_NATIONAL',
                    value: 'Y',
                },

                {
                    key: '@FREEZEDATE',
                    value: '25-07-2023', // TODO: Needs to be today's date as (DD-MM-YYYY)
                },
                {
                    key: '@INSURANCETYPE',
                    value: 'INDM',
                    // For :insuranceType
                    // ACC - Accident
                    // CI - Critical Illness
                    // INDM - Indemnity
                },
                // { // TODO: For Custom Sum Assured (filter)
                //     "key": "@PR_SA",
                //     "value": "1000000" // TODO: Custom Sum Assured needs to have minimum value
                // },
            ],
            // PolicyDetails: [
            //     {
            //         key: '@PR_ID', // product id
            //         value: '10006',
            //     },
            //     {
            //         key: '@IS_SINGLE_PRODUCT',
            //         value: 'N',
            //     },
            //     {
            //         key: '@SUGGESTION_SET',
            //         value: 'Set0',
            //     },
            //     {
            //         key: '@IS_WORKSITE',
            //         value: 'N',
            //     },
            //     {
            //         key: '@IS_EMPLOYEE',
            //         value: 'N',
            //     },
            //     {
            //         key: '@IS_STANDINGINSTRUCTION',
            //         value: 'N',
            //     },
            //     {
            //         key: '@PR_PT',
            //         value: '1',
            //     },
            //     {
            //         key: '@INPUT_MODE',
            //         value: '5',
            //     },
            //     {
            //         key: '@GUARCONTINUITY_DC',
            //         value: 'Y',
            //     },
            //     {
            //         key: '@PED_REDUCTION',
            //         value: 'Y',
            //     },
            //     {
            //         key: '@PR_SA',
            //         value: '2000000',
            //     },
            //     {
            //         key: '@PR_DC',
            //         value: '1000000',
            //     },
            //     {
            //         key: '@PARENT_AGENCY_ID',
            //         value: '0',
            //     },
            //     {
            //         key: '@PORTABLITY',
            //         value: 'N',
            //     },
            //     {
            //         key: '@POSP',
            //         value: 'N',
            //     },
            //     {
            //         key: '@SOURCINGTYPE',
            //         value: 'NB',
            //     },
            //     {
            //         key: '@IS_INDIAN_NATIONAL',
            //         value: 'Y',
            //     },
            //     {
            //         key: '@CHANNEL_ID',
            //         value: '0',
            //     },
            //     {
            //         key: '@PINCODE',
            //         value:
            //             customerData?.customerAddresses.find(
            //                 (item) => item.addressType === 'Permanent'
            //             )?.pinCode ?? '',
            //     },
            //     {
            //         key: '@COVERAGETYPE',
            //         value: 'INFF',
            //     },
            // ],
            InsuredDetails: [],
        })

    // Update the PIN code from Customer profile
    useEffect(() => {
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
            waitingPeriod: 'Any',
            insurer: ['Any'],
        })

    const value = useMemo(
        () => ({
            activeStep,
            setActiveStep,
            selectedFeatures,
            handleCheckboxChange,
            apiHealthData,
            setApiHealthData,
            healthFilterValues,
            setHealthFilterValues,
        }),
        [
            activeStep,
            selectedFeatures,
            handleCheckboxChange,
            apiHealthData,
            healthFilterValues,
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
