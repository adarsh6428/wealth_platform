import { AttachMoney, CurrencyRupeeSharp } from '@mui/icons-material'
import { FC, PropsWithChildren, useMemo, useState } from 'react'
import { LabelWithValue } from 'src/utilities'
import { CountryContext, ICountryContext } from '.'

export const countryConfig = [
    {
        label: 'INDIA (IN)',
        value: 'in',
        symbol: '₹',
        icon: <CurrencyRupeeSharp />,
        formatCurrency: (value: number) => {
            const USDollar = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'INR',
            })
            return USDollar.format(value)
        },
    },
    {
        label: 'UNITED STATES (US)',
        value: 'us',
        symbol: '$',
        icon: <AttachMoney />,
        formatCurrency: (value: number) => {
            const USDollar = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
            })
            return USDollar.format(value)
        },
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
    const selectedCountry =
        countryConfig.find((c) => c.value === country) ?? countryConfig[0]

    const value: ICountryContext = useMemo(
        () => ({
            country,
            setCountry,
            Icon: selectedCountry.icon ?? null,
            symbol: selectedCountry.symbol ?? '',
            formatCurrency: selectedCountry.formatCurrency,
        }),
        [
            country,
            selectedCountry?.formatCurrency,
            selectedCountry?.icon,
            selectedCountry?.symbol,
        ]
    )

    return (
        <CountryContext.Provider value={value}>
            {children}
        </CountryContext.Provider>
    )
}
