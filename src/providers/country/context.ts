import { createContext, useContext } from 'react'
import { Nullable } from 'src/utilities'

export interface ICountryContext {
    country: string
    setCountry: React.Dispatch<React.SetStateAction<string>>
    Icon: Nullable<JSX.Element>
    symbol: string
    formatCurrency: (
        value: number,
        options?: Intl.NumberFormatOptions
    ) => string
    dialCode: string
}
export const CountryContext = createContext<ICountryContext>({
    country: 'in',
    setCountry: () => {},
    Icon: null,
    symbol: '',
    formatCurrency: () => '',
    dialCode: '',
})
export const useCountryContext = () => useContext(CountryContext)
