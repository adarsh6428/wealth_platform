import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseQueryResult } from 'react-query'
import {
    ICart,
    ICartDetails,
    IFilterOptions,
    IFundDetails,
    IFundInfo,
    IInvestmentOptionsDetails,
    IUnselectCart,
    Nullable,
} from 'src/utilities'

export interface IMutualFundsContext {
    addToCart: (values: ICartDetails, successCallback?: () => void) => void
    mutualFundsCart: ICart[] | undefined
    removeFromCart: (id: number) => void
    selectMFCartForAuth: (cartId: number) => void
    unSelectMFCartForAuth: (values: IUnselectCart) => void
    sendAuthLink: () => void
    isMutualFundSetupComplete: boolean
    setIsMutualFundSetupComplete: React.Dispatch<React.SetStateAction<boolean>>
    funds: IFundDetails[]
    setFunds: React.Dispatch<React.SetStateAction<IFundDetails[]>>
    investmentOptionsDetails?: IInvestmentOptionsDetails
    getRecommendedMutualFunds: UseQueryResult<AxiosResponse | null, unknown>
    filterOptions: IFilterOptions
    setFilterOptions: React.Dispatch<React.SetStateAction<IFilterOptions>>
    fundDetails: Nullable<IFundInfo>
    productRecommendationId: number
    setProductRecommendationId: React.Dispatch<React.SetStateAction<number>>
}

export const MutualFundsContext = createContext<IMutualFundsContext>({
    fundDetails: null,
    addToCart: () => {},
    mutualFundsCart: [] as ICart[],
    removeFromCart: () => {},
    selectMFCartForAuth: () => {},
    unSelectMFCartForAuth: () => {},
    sendAuthLink: () => {},
    isMutualFundSetupComplete: false,
    setIsMutualFundSetupComplete: () => {},
    funds: [],
    setFunds: () => {},
    investmentOptionsDetails: {} as IInvestmentOptionsDetails,
    getRecommendedMutualFunds: {} as UseQueryResult<
        AxiosResponse | null,
        unknown
    >,
    filterOptions: {} as IFilterOptions,
    setFilterOptions: () => {},
    productRecommendationId: 0,
    setProductRecommendationId: () => {},
})

export const useMutualFundsContext = () => useContext(MutualFundsContext)
