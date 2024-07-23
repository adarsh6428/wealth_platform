import { Theme, useMediaQuery } from '@mui/material'
import { AxiosResponse } from 'axios'
import { FC, SetStateAction, useCallback, useMemo, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { Outlet, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    coverageYearsValues,
    lifeCoverValues,
} from 'src/modules/lifeInsurance/dummyData'
import {
    ILifeInsuranceOffer,
    IProductSuggestionLog,
} from 'src/modules/lifeInsurance/lifeInsurance.type'
import { LabelWithValue, Nullable } from 'src/utilities'
import { useLoginStore } from '../authUserLogin'
import { useCountryContext } from '../country'
import { IOnChange, IPolicyProviderProps, PolicyContext } from './context'

const API_KEY = 'F414278F-E6AC-41DE-912E-9D9DB3BC936IA'

export const LifeInsurancePolicyProvider: FC = () => {
    const [searchParams, setSearchparams] = useSearchParams()
    const [lifeCoverValueOptions, setLifeCoverValueOptions] =
        useState<LabelWithValue<number>[]>(lifeCoverValues)
    const [coverageYearsOptionsValues, setCoverageYearsOptionsValues] =
        useState<LabelWithValue<string>[]>(coverageYearsValues)
    const [productRecommendationId, setProductRecommendationId] =
        useState<number>(0)
    const [searchValue, setSearchValue] = useState<string>('')

    // const policyId = searchParams.get('policyId')
    const { customerId, productId } = useParams()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    const [lifeInsuranceOffers, setLifeInsuranceOffers] = useState<
        ILifeInsuranceOffer[]
    >([])
    const [initialDefaultFilters, setInitialDefaultFilters] = useState<{
        coverageYears: null | string | number
        lifeCover: null | string | number
        paymentTerm: null | string | number
    }>({
        coverageYears: null,
        lifeCover: null,
        paymentTerm: null,
    })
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
    const paymentTerm = searchParams.get('paymentTerm')
    const lifeCover = Number(searchParams.get('life-cover'))
    const coverageYears = Number(
        searchParams.get('coverage-years')?.replace('yr', '')
    )
    const sortBy = searchParams.get('sortBy')

    const updateProductSuggestionsLog = useMutation(
        ['updateProductSuggestionLog'],
        (values: IProductSuggestionLog) =>
            authAxios.put(getApiUrl('updateProductSuggestionLog'), values)
    )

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
        lifeCover:
            Number(searchParams?.get('life-cover')) || lifeCoverValues[0].value,
        coverageYears:
            searchParams?.get('coverage-years') || coverageYearsValues[0].value,
        paymentTerm: searchParams?.get('payment') || 'annually',
        returnPremium: searchParams?.get('return-premium') || 'off',
    })
    const { symbol } = useCountryContext()

    const getFriendlyLifeCover = (cover: number) => {
        if (cover >= 10000000) {
            return `${symbol}${cover / 10000000}Cr`
        }
        if (cover >= 100000) {
            return `${symbol}${cover / 100000}Lac`
        }
        return String(cover)
    }

    const postLifeInsuranceOffers = useQuery(
        [
            'postLifeInsuranceRecommendations',
            paymentTerm,
            lifeCover,
            coverageYears,
        ],
        ({ signal }): Promise<AxiosResponse> => {
            const friendlyModeValue = (mode: Nullable<string>) => {
                switch (mode) {
                    case 'annual':
                        return 1
                    case 'semi-annual':
                        return 2
                    case 'quarterly':
                        return 3
                    case 'monthly':
                        return 4
                    case 'single':
                        return 5
                    default:
                        return undefined
                }
            }
            return authAxios.post(
                getApiUrl('postLifeInsuranceRecommendations'),
                {
                    // regId: 225,
                    customerid: String(customerId),
                    addedBy: userLoggedInData?.userid ?? '',
                    apikey: API_KEY,
                    AnnualIncome,
                    Education,
                    IncomeStability,
                    mode: friendlyModeValue(paymentTerm),
                    ...(coverageYears
                        ? { pt: coverageYears, ppt: coverageYears }
                        : {}),
                    ...(lifeCover ? { amount: Number(lifeCover) } : {}),
                },
                { signal }
            )
        },
        {
            onSuccess: (res) => {
                const getUnfriendlyValueForMode = (val: number) => {
                    switch (val) {
                        case 1:
                            return 'annual'
                        case 2:
                            return 'semi-annual'
                        case 3:
                            return 'quarterly'
                        case 4:
                            return 'monthly'
                        case 5:
                            return 'single'
                        default:
                            return 'annual'
                    }
                }
                setProductRecommendationId(
                    res.data.response.productSuggestionLogId
                )
                const requestInput = res?.data.response.requestInput
                const newParams = new URLSearchParams(searchParams.toString())
                newParams.set(
                    'life-cover',
                    newParams.get('life-cover') ?? requestInput.amount
                )
                newParams.set(
                    'coverage-years',
                    newParams.get('coverage-years') ?? requestInput.pt
                )
                newParams.set(
                    'paymentTerm',
                    newParams.get('paymentTerm') ??
                        getUnfriendlyValueForMode(requestInput.mode) ??
                        'annual'
                )

                // Setting the min & max filter state value
                if (
                    res?.data.response.multipleProductDetails &&
                    res.data.response.multipleProductDetails.length > 0
                ) {
                    const {
                        minimumPremium,
                        maximumPremium,
                        minimumCoverage,
                        maximumCoverage,
                    } = res.data.response.multipleProductDetails.reduce(
                        (
                            acc: {
                                minimumPremium: number
                                maximumPremium: number
                                minimumCoverage: number
                                maximumCoverage: number
                            },
                            {
                                modalPremium,
                                sumAssured,
                            }: {
                                modalPremium: number
                                sumAssured: number
                            }
                        ) => ({
                            minimumPremium:
                                modalPremium < acc.minimumPremium
                                    ? modalPremium
                                    : acc.minimumPremium,
                            maximumPremium:
                                modalPremium > acc.maximumPremium
                                    ? modalPremium
                                    : acc.maximumPremium,
                            minimumCoverage:
                                sumAssured < acc.minimumCoverage
                                    ? sumAssured
                                    : acc.minimumCoverage,
                            maximumCoverage:
                                sumAssured > acc.maximumCoverage
                                    ? sumAssured
                                    : acc.maximumCoverage,
                        }),
                        {
                            minimumPremium:
                                res.data.response.multipleProductDetails[0]
                                    .modalPremium,
                            maximumPremium:
                                res.data.response.multipleProductDetails[0]
                                    .modalPremium,
                            minimumCoverage:
                                res.data.response.multipleProductDetails[0]
                                    .sumAssured,
                            maximumCoverage:
                                res.data.response.multipleProductDetails[0]
                                    .sumAssured,
                        }
                    )

                    setFilters({
                        ...filters,
                        lifeCover:
                            newParams.get('life-cover') ?? requestInput.amount,
                        coverageYears:
                            newParams.get('coverage-years') ?? requestInput.pt,
                        paymentTerm:
                            newParams.get('paymentTerm') ??
                            getUnfriendlyValueForMode(requestInput.mode) ??
                            'annual',
                        coverage: [minimumCoverage, maximumCoverage],
                        premiumRange: [minimumPremium, maximumPremium],
                        insurer: 'Any',
                    })
                }

                setLifeCoverValueOptions((prev) => {
                    if (
                        prev.find((item) => item.value === requestInput.amount)
                    ) {
                        return prev
                    }
                    return [
                        {
                            label: getFriendlyLifeCover(requestInput.amount),
                            value: requestInput.amount,
                        },
                        ...prev,
                    ]
                })
                setCoverageYearsOptionsValues((prev) => {
                    if (prev.find((item) => item.value === requestInput.pt)) {
                        return prev
                    }
                    return [
                        {
                            label: `${requestInput.pt} Years`,
                            value: requestInput.pt,
                        },
                        ...prev,
                    ]
                })
                setSearchparams(newParams, { replace: true })
                setLifeInsuranceOffers(
                    res?.data.response.multipleProductDetails
                )
                setInitialDefaultFilters({
                    lifeCover: requestInput.amount,
                    coverageYears: requestInput.pt,
                    paymentTerm: getUnfriendlyValueForMode(requestInput.mode),
                })
            },
            onError: (error) => console.error(error),
            enabled:
                !!IncomeStability &&
                !!Number(AnnualIncome) &&
                !!Education &&
                !!customerId &&
                (initialDefaultFilters.coverageYears !== coverageYears ||
                    initialDefaultFilters.lifeCover !== lifeCover ||
                    initialDefaultFilters.paymentTerm !== paymentTerm),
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
            updatedParams.set('life-cover', String(filters.lifeCover))
            updatedParams.set('coverage-years', filters.coverageYears)
            updatedParams.set('paymentTerm', filters.paymentTerm)
            updatedParams.set('return-premium', filters.returnPremium)
        }
        setSearchparams(updatedParams.toString(), { replace: true })
        setShowFilters(false)
    }, [searchParams, filters, isDesktop, setSearchparams])

    const handleSearchInput = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const filteredLifeOffers = useMemo(
        () =>
            lifeInsuranceOffers
                ?.filter((item) => {
                    const insurerFilter =
                        !insurer ||
                        filters.insurer === item.companyID ||
                        filters.insurer === 'Any'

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

                    const searchFilter = item.productName
                        .toLowerCase()
                        .includes(searchValue.toLowerCase())

                    return (
                        insurerFilter &&
                        premiumFilter &&
                        coverageFilter &&
                        searchFilter
                    )
                })
                .sort((a, b) => {
                    if (sortBy === 'premium-low-to-high') {
                        return a.modalPremium - b.modalPremium
                    }
                    if (sortBy === 'premium-high-to-low') {
                        return b.modalPremium - a.modalPremium
                    }
                    if (sortBy === 'claims-settled-high-to-low') {
                        return (
                            parseFloat(b.claimSettlment) -
                            parseFloat(a.claimSettlment)
                        )
                    }
                    if (sortBy === 'max-tenure-limit-high-to-low') {
                        return b.policyTerm - a.policyTerm
                    }
                    return 0 // Recommendations
                }) ?? [],
        [
            filters.insurer,
            insurer,
            lifeInsuranceOffers,
            maximumCoverage,
            maximumPremium,
            minimumCoverage,
            minimumPremium,
            searchValue,
            sortBy,
        ]
    )

    const selectedProduct = useMemo(
        () =>
            lifeInsuranceOffers.find(
                (product) => product.productId === Number(productId)
            ) ?? null,
        [lifeInsuranceOffers, productId]
    )

    const value: IPolicyProviderProps = useMemo(
        () => ({
            productId,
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
            lifeCoverValueOptions,
            coverageYearsOptionsValues,
            selectedProduct,
            productRecommendationId,
            setProductRecommendationId,
            updateProductSuggestionsLog,
            handleSearchInput,
        }),
        [
            productId,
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
            lifeCoverValueOptions,
            coverageYearsOptionsValues,
            selectedProduct,
            productRecommendationId,
            updateProductSuggestionsLog,
        ]
    )

    return (
        <PolicyContext.Provider value={value}>
            <Outlet />
        </PolicyContext.Provider>
    )
}
