import { createContext, useContext } from 'react'
import { IHoldingDetailsResp } from 'src/utilities'

export interface IHoldingsContext {
    holdingDetails?: IHoldingDetailsResp
}

export const HoldingsContext = createContext<IHoldingsContext>({})

export const useHoldingsContext = () => useContext(HoldingsContext)
