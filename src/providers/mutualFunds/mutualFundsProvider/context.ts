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
    IMFResp,
    ISendOTP,
    IUnselectCart,
    IVerifyOTP,
    Nullable,
} from 'src/utilities'

export interface IMutualFundsContext {
    addToCart: (values: ICartDetails, successCallback?: () => void) => void
    mutualFundsCart: ICart[] | undefined
    MFCartResponse: IMFResp[] | undefined
    removeFromCart: (id: number) => void
    selectMFCartForAuth: (cartId: number) => void
    unSelectMFCartForAuth: (values: IUnselectCart) => void
    sendAuthLink: () => void
    getMutualFundCartDetailsForAuth: () => void
    sendOtpCustomerAuth: (values: ISendOTP) => void
    verifyOtpCustomerAuth: (values: IVerifyOTP) => void
    isMutualFundSetupComplete: boolean
    setIsMutualFundSetupComplete: React.Dispatch<React.SetStateAction<boolean>>
    funds: IFundDetails[]
    sendOTPAPIResponse?: ISendOTP
    verifyOTPAPIResponse?: IVerifyOTP
    setFunds: React.Dispatch<React.SetStateAction<IFundDetails[]>>
    investmentOptionsDetails?: IInvestmentOptionsDetails
    getRecommendedMutualFunds: UseQueryResult<AxiosResponse | null, unknown>
    filterOptions: IFilterOptions
    setFilterOptions: React.Dispatch<React.SetStateAction<IFilterOptions>>
    fundDetails: Nullable<IFundInfo>
}

export const MutualFundsContext = createContext<IMutualFundsContext>({
    fundDetails: null,
    addToCart: () => {},
    mutualFundsCart: [] as ICart[],
    MFCartResponse: [] as IMFResp[],
    removeFromCart: () => {},
    selectMFCartForAuth: () => {},
    unSelectMFCartForAuth: () => {},
    sendAuthLink: () => {},
    getMutualFundCartDetailsForAuth: () => {},
    sendOtpCustomerAuth: () => {},
    verifyOtpCustomerAuth: () => {},
    isMutualFundSetupComplete: false,
    setIsMutualFundSetupComplete: () => {},
    funds: [],
    sendOTPAPIResponse: {},
    verifyOTPAPIResponse: {},
    setFunds: () => {},
    investmentOptionsDetails: {} as IInvestmentOptionsDetails,
    getRecommendedMutualFunds: {} as UseQueryResult<
        AxiosResponse | null,
        unknown
    >,
    filterOptions: {} as IFilterOptions,
    setFilterOptions: () => {},
})

export const useMutualFundsContext = () => useContext(MutualFundsContext)
