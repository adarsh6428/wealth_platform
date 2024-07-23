import { SelectChangeEvent } from '@mui/material'
import { AxiosResponse } from 'axios'
import { createContext, SetStateAction, useContext } from 'react'
import { UseMutationResult, UseQueryResult } from 'react-query'
import { SetURLSearchParams } from 'react-router-dom'
import {
    ILifeInsuranceOffer,
    IProductSuggestionLog,
} from 'src/modules/lifeInsurance/lifeInsurance.type'
import { LabelWithValue, Nullable } from 'src/utilities'

export interface IOnChange {
    event?: SelectChangeEvent<string | number | null>
    value: string | null
    range?: number | number[] | undefined
}
export interface IPolicyProviderProps {
    productId: string | undefined | null
    isDesktop: boolean
    handleApplyFilterOnChange: ({ event, value, range }: IOnChange) => void
    handleApplyFilters: () => void
    searchParams: URLSearchParams
    setSearchparams: SetURLSearchParams
    openSortDialog: boolean
    setOpenSortDialog: React.Dispatch<React.SetStateAction<boolean>>
    showFilters: boolean
    setShowFilters: React.Dispatch<React.SetStateAction<boolean>>
    setOpenPremiumBreakDialog: React.Dispatch<React.SetStateAction<boolean>>
    openPremiumBreakDialog: boolean
    filters: {
        premiumRange: number[]
        coverage: number[]
        insurer: Nullable<string>
        lifeCover: number
        coverageYears: string
        paymentTerm: string
        returnPremium: string
    }
    setFilters: React.Dispatch<
        React.SetStateAction<{
            premiumRange: number[]
            coverage: number[]
            insurer: Nullable<string>
            lifeCover: number
            coverageYears: string
            paymentTerm: string
            returnPremium: string
        }>
    >
    getLifeOffers: () => void
    postLifeInsuranceOffers?: UseQueryResult<AxiosResponse, unknown>
    lifeInsuranceOffers: ILifeInsuranceOffer[]
    filteredLifeOffers: ILifeInsuranceOffer[]
    lifeCoverValueOptions: LabelWithValue<number>[]
    coverageYearsOptionsValues: LabelWithValue<string>[]
    selectedProduct: null | ILifeInsuranceOffer
    productRecommendationId: number
    setProductRecommendationId: React.Dispatch<React.SetStateAction<number>>
    updateProductSuggestionsLog?: UseMutationResult<
        AxiosResponse,
        unknown,
        IProductSuggestionLog,
        unknown
    >
    handleSearchInput: (event: {
        target: { value: SetStateAction<string> }
    }) => void
}

export const PolicyContext = createContext<IPolicyProviderProps>({
    productId: null,
    isDesktop: false,
    handleApplyFilterOnChange: () => {},
    handleApplyFilters: () => {},
    searchParams: new URLSearchParams(),
    setSearchparams: () => {},
    openSortDialog: false,
    setOpenSortDialog: () => {},
    showFilters: false,
    setShowFilters: () => {},
    filters: {
        premiumRange: [0, 0],
        coverage: [0, 0],
        insurer: '',
        lifeCover: 0,
        coverageYears: '',
        paymentTerm: '',
        returnPremium: '',
    },
    setFilters: () => {},
    getLifeOffers: () => {},
    lifeInsuranceOffers: [],
    filteredLifeOffers: [],
    setOpenPremiumBreakDialog: () => {},
    openPremiumBreakDialog: false,
    lifeCoverValueOptions: [],
    coverageYearsOptionsValues: [],
    selectedProduct: null,
    productRecommendationId: 0,
    setProductRecommendationId: () => {},
    handleSearchInput: () => {},
})
export const useLifePolicyContext = () => useContext(PolicyContext)
