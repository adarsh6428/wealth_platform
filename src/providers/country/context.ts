import { createContext, useContext } from 'react'
import { Nullable } from 'src/utilities'

export interface ICountryContext {
    country: string
    setCountry: React.Dispatch<React.SetStateAction<string>>
    Icon: Nullable<JSX.Element>
}
export const CountryContext = createContext<ICountryContext>({
    country: 'in',
    setCountry: () => {},
    Icon: null,
})
export const useCountryContext = () => useContext(CountryContext)
