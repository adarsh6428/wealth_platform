import { createContext, useContext } from 'react'
import { Nullable } from 'src/utilities'

export interface CountryContext {
    country: string
    setCountry: React.Dispatch<React.SetStateAction<string>>
    Icon: Nullable<JSX.Element>
}
export const CountryContext = createContext<CountryContext>({
    country: 'in',
    setCountry: () => {},
    Icon: null,
})
export const useCountryContext = () => useContext(CountryContext)
