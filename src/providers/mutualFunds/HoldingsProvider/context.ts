import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseQueryResult } from 'react-query'
import { IHoldingDetailsResp } from 'src/utilities'

export interface IHoldingsContext {
    holdingDetails?: IHoldingDetailsResp
    holdingBySchemeCodeAndFolioNo?: UseQueryResult<AxiosResponse>
}

export const HoldingsContext = createContext<IHoldingsContext>({})

export const useHoldingsContext = () => useContext(HoldingsContext)
