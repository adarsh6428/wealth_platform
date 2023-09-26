import { AttachMoney, CurrencyRupeeSharp } from '@mui/icons-material'
import { FC, PropsWithChildren, useMemo, useState } from 'react'
import { LabelWithValue } from 'src/utilities'
import { CountryContext, ICountryContext } from '.'

export const countryConfig = [
    {
        label: 'INDIA (IN)',
        value: 'in',
        icon: <CurrencyRupeeSharp />,
    },
    {
        label: 'UNITED STATES (US)',
        value: 'us',
        icon: <AttachMoney />,
    },
]
export const countryOptions: LabelWithValue<string>[] = countryConfig.map(
    ({ label, value }) => ({
        label,
        value,
    })
)

export const CountryProvider: FC<PropsWithChildren> = ({ children }) => {
    const [country, setCountry] = useState('in')

    const value: ICountryContext = useMemo(
        () => ({
            country,
            setCountry,
            Icon: countryConfig.find((c) => c.value === country)?.icon ?? null,
        }),
        [country]
    )

    return (
        <CountryContext.Provider value={value}>
            {children}
        </CountryContext.Provider>
    )
}
