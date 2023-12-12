import { useCallback, useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { HealthInsuranceSteps, IFilterHealthValues } from 'src/utilities'
import { ApiSetObjectState, HealthContext } from './context'

export const HealthProvider: React.FC = () => {
    const [activeStep, setActiveStep] = useState<HealthInsuranceSteps>(
        HealthInsuranceSteps.offersList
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

    const [healthCoverageSelection, setHealthCoverageSelection] =
        useState<string>('')

    const [apiHeaderData, setApiHeaderData] = useState<ApiSetObjectState>({
        APIKey: 'E91EF981169447A56C620FA9366A6C73EDECB9CA8555BAC01E41D8599A4E540A0F2EEC134AF82C59BA88A14DCBB87C193E3809F10E42D2C9373115B670A19895',
        PolicyDetails: [
            {
                key: '@PR_ID',
                value: '10006',
            },
            {
                key: '@IS_SINGLE_PRODUCT',
                value: 'N',
            },
            {
                key: '@SUGGESTION_SET',
                value: 'Set0',
            },
            {
                key: '@IS_WORKSITE',
                value: 'N',
            },
            {
                key: '@IS_EMPLOYEE',
                value: 'N',
            },
            {
                key: '@IS_STANDINGINSTRUCTION',
                value: 'N',
            },
            {
                key: '@PR_PT',
                value: '1',
            },
            {
                key: '@INPUT_MODE',
                value: '5',
            },
            {
                key: '@GUARCONTINUITY_DC',
                value: 'Y',
            },
            {
                key: '@PED_REDUCTION',
                value: 'Y',
            },
            {
                key: '@PR_SA',
                value: '2000000',
            },
            {
                key: '@PR_DC',
                value: '1000000',
            },
            {
                key: '@PARENT_AGENCY_ID',
                value: '0',
            },
            {
                key: '@PORTABLITY',
                value: 'N',
            },
            {
                key: '@POSP',
                value: 'N',
            },
            {
                key: '@SOURCINGTYPE',
                value: 'NB',
            },
            {
                key: '@IS_INDIAN_NATIONAL',
                value: 'Y',
            },
            {
                key: '@CHANNEL_ID',
                value: '0',
            },
            {
                key: '@PINCODE',
                value: '140402',
            },
            {
                key: '@COVERAGETYPE',
                value: 'INFF',
            },
        ],
        InsuredDetails: [],
    })

    const [healthFilterValues, setHealthFilterValues] =
        useState<IFilterHealthValues>({
            sumAssured: 'Any',
            waitingPeriod: 'Any',
            insurer: [
                {
                    label: 'Any',
                    value: 'Any',
                },
            ],
        })

    const value = useMemo(
        () => ({
            activeStep,
            setActiveStep,
            selectedFeatures,
            handleCheckboxChange,
            healthCoverageSelection,
            setHealthCoverageSelection,
            apiHeaderData,
            setApiHeaderData,
            healthFilterValues,
            setHealthFilterValues,
        }),
        [
            activeStep,
            selectedFeatures,
            handleCheckboxChange,
            healthCoverageSelection,
            apiHeaderData,
            healthFilterValues,
        ]
    )
    return (
        <HealthContext.Provider value={value}>
            <Outlet />
        </HealthContext.Provider>
    )
}
