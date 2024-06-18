import { Theme, useMediaQuery } from '@mui/material'
import { AxiosResponse } from 'axios'
import { FC, useCallback, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { Outlet, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    coverageYearsValues,
    lifeCoverValues,
} from 'src/modules/lifeInsurance/dummyData'
import { ILifeInsuranceOffer } from 'src/modules/lifeInsurance/lifeInsurance.type'
import { IOnChange, IPolicyProviderProps, PolicyContext } from './context'

export const LifeInsurancePolicyProvider: FC = () => {
    const [searchParams, setSearchparams] = useSearchParams()

    const policyId = searchParams.get('policyId')
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    const [lifeInsuranceOffers, setLifeInsuranceOffers] = useState<
        ILifeInsuranceOffer[]
    >([])
    console.log(lifeInsuranceOffers)

    const [openSortDialog, setOpenSortDialog] = useState(false)
    const [openPremiumBreakDialog, setOpenPremiumBreakDialog] = useState(false)
    const [showFilters, setShowFilters] = useState(isDesktop)

    const IncomeStability = searchParams.get('financial-stability')
    const AnnualIncome = Number(searchParams.get('annual-income'))
    const Education = searchParams.get('educational-qualification')

    const insurer = searchParams.get('insurer')
    const minimumPremium = searchParams.get('minimum-premium')
    const maximumPremium = searchParams.get('maximum-premium')
    const minimumCoverage = searchParams.get('minimum-coverage')
    const maximumCoverage = searchParams.get('maximum-coverage')

    const [filters, setFilters] = useState({
        premiumRange: [
            parseInt(minimumPremium || '0', 10) || 0,
            parseInt(maximumPremium || '0', 10) || 0,
        ],
        coverage: [
            parseInt(minimumCoverage || '0', 10) || 0,
            parseInt(maximumCoverage || '0', 10) || 0,
        ],
        insurer: searchParams?.get('insurer'),
        lifeCover: searchParams?.get('life-cover') || lifeCoverValues[0].value,
        coverageYears:
            searchParams?.get('coverage-years') || coverageYearsValues[0].value,
        paymentTerm: searchParams?.get('payment') || 'annually',
        returnPremium: searchParams?.get('return-premium') || 'off',
    })

    const postLifeInsuranceOffers = useQuery(
        ['postLifeInsuranceRecommendations'],
        (): Promise<AxiosResponse> =>
            authAxios.post(getApiUrl('postLifeInsuranceRecommendations'), {
                // regId: 225,
                apikey: 'F414278F-E6AC-41DE-912E-9D9DB3BC936IA',
                pt: 10, // from coverage filter
                ppt: 10, // from coverage filter
                amount: 10000000, // from life cover filter
                AnnualIncome,
                Education,
                IncomeStability,
                // mode: from duration filter annual - 1, semi-annual - 2, quarterly - 3, monthly - 4, single - 5
            }),
        {
            onSuccess: (res) =>
                setLifeInsuranceOffers(
                    res?.data.response.multipleProductDetails
                ),
            onError: (error) => console.log(error),
            enabled:
                !!IncomeStability && !Number.isNaN(AnnualIncome) && !!Education,
        }
    )

    const getLifeOffers = useCallback(() => {
        postLifeInsuranceOffers.refetch()
    }, [postLifeInsuranceOffers])

    const handleApplyFilterOnChange = useCallback(
        ({ event, value, range = [] }: IOnChange) => {
            if (value === 'premium-range') {
                const updatedParams = new URLSearchParams(
                    searchParams.toString()
                )
                updatedParams.set(
                    'minimum-premium',
                    (range as number[])[0].toString()
                )
                updatedParams.set(
                    'maximum-premium',
                    (range as number[])[1].toString()
                )

                setSearchparams(updatedParams.toString())
            } else if (value === 'coverage') {
                const updatedParams = new URLSearchParams(
                    searchParams.toString()
                )
                updatedParams.set(
                    'minimum-coverage',
                    (range as number[])[0].toString()
                )
                updatedParams.set(
                    'maximum-coverage',
                    (range as number[])[1].toString()
                )

                setSearchparams(updatedParams.toString())
            } else {
                const nsp = new URLSearchParams(searchParams.toString())
                nsp.set(value as string, event?.target?.value as string)
                setSearchparams(nsp)
            }
        },
        [searchParams, setSearchparams]
    )

    const handleApplyFilters = useCallback(() => {
        const updatedParams = new URLSearchParams({
            ...searchParams,
        })
        updatedParams.set('minimum-premium', filters.premiumRange[0].toString())
        updatedParams.set('maximum-premium', filters.premiumRange[1].toString())
        updatedParams.set('minimum-coverage', filters.coverage[0].toString())
        updatedParams.set('maximum-coverage', filters.coverage[1].toString())
        if (filters.insurer) updatedParams.set('insurer', filters.insurer)
        if (isDesktop) {
            updatedParams.set('life-cover', filters.lifeCover)
            updatedParams.set('coverage-years', filters.coverageYears)
            updatedParams.set('paymentTerm', filters.paymentTerm)
            updatedParams.set('return-premium', filters.returnPremium)
        }
        setSearchparams(updatedParams.toString(), { replace: true })
        setShowFilters(false)
    }, [searchParams, filters, isDesktop, setSearchparams])

    const filteredLifeOffers = useMemo(
        () =>
            lifeInsuranceOffers.filter((item) => {
                const insurerFilter =
                    !insurer || filters.insurer === item.companyID
                const premiumFilter =
                    minimumPremium === null ||
                    maximumPremium === null ||
                    (item.modalPremium >= Number(minimumPremium) &&
                        item.modalPremium <= Number(maximumPremium))
                const coverageFilter =
                    minimumCoverage === null ||
                    maximumCoverage === null ||
                    (item.sumAssured >= Number(minimumCoverage) &&
                        item.sumAssured <= Number(maximumCoverage))

                return insurerFilter && premiumFilter && coverageFilter
            }),
        [
            filters.insurer,
            insurer,
            lifeInsuranceOffers,
            maximumCoverage,
            maximumPremium,
            minimumCoverage,
            minimumPremium,
        ]
    )

    const value: IPolicyProviderProps = useMemo(
        () => ({
            policyId,
            isDesktop,
            handleApplyFilterOnChange,
            handleApplyFilters,
            searchParams,
            setSearchparams,
            openSortDialog,
            setOpenSortDialog,
            showFilters,
            setShowFilters,
            filters,
            setFilters,
            getLifeOffers,
            lifeInsuranceOffers,
            filteredLifeOffers,
            postLifeInsuranceOffers,
            setOpenPremiumBreakDialog,
            openPremiumBreakDialog,
        }),
        [
            policyId,
            isDesktop,
            handleApplyFilterOnChange,
            handleApplyFilters,
            searchParams,
            setSearchparams,
            openSortDialog,
            showFilters,
            filters,
            getLifeOffers,
            lifeInsuranceOffers,
            filteredLifeOffers,
            postLifeInsuranceOffers,
            openPremiumBreakDialog,
        ]
    )

    return (
        <PolicyContext.Provider value={value}>
            <Outlet />
        </PolicyContext.Provider>
    )
}
