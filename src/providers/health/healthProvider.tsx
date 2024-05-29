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

    // TODO : Update Initial Health API Obj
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
                    value: 'Y',
                },
                {
                    key: '@OPD',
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
                    key: '@ZONE',
                    value: 'ZONE3',
                },
                {
                    key: '@PARENT_AGENCY_ID',
                    value: '1',
                },
                {
                    key: '@PR_PT',
                    value: '2',
                },
                {
                    key: '@IS_INDIAN_NATIONAL',
                    value: 'Y',
                },
                {
                    key: '@FREEZEDATE',
                    value: '25-07-2023',
                },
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
            coverType: 'INFF',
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
