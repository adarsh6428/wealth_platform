import { createContext, useContext } from 'react'
import { Nullable } from 'src/utilities'
import { ToWords } from 'to-words'

export interface ICountryContext {
    country: string
    setCountry: React.Dispatch<React.SetStateAction<string>>
    Icon: Nullable<JSX.Element>
    symbol: string
    formatCurrency: (
        value: number,
        options?: Intl.NumberFormatOptions,
        country?: 'IN' | 'US'
    ) => string
    dialCode: string
    currency: string
    currencyToWords: ToWords
}
export const CountryContext = createContext<ICountryContext>({
    country: 'in',
    setCountry: () => {},
    Icon: null,
    symbol: '',
    formatCurrency: () => '',
    dialCode: '',
    currency: '',
    currencyToWords: new ToWords(),
})
export const useCountryContext = () => useContext(CountryContext)
