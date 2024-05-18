import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseQueryResult } from 'react-query'
import { IHoldingDetailsResp } from 'src/utilities'

export interface IHoldingsContext {
    holdingDetails?: IHoldingDetailsResp
    holdingBySchemeCodeAndFolioNo?: UseQueryResult<AxiosResponse>
    nav: number
}

export const HoldingsContext = createContext<IHoldingsContext>({ nav: 0 })

export const useHoldingsContext = () => useContext(HoldingsContext)
