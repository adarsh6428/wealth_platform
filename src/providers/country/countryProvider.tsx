import { AttachMoney, CurrencyRupeeSharp } from '@mui/icons-material'
import { FC, PropsWithChildren, useMemo, useState } from 'react'
import { LabelWithValue } from 'src/utilities'
import { CountryContext, ICountryContext } from '.'

export const countryConfig = [
    {
        label: 'INDIA (IN)',
        value: 'in',
        symbol: '₹',
        dialCode: '+91',
        icon: <CurrencyRupeeSharp />,
        formatCurrency: (value: number, options?: Intl.NumberFormatOptions) => {
            const USDollar = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'INR',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
                ...options,
            })
            return USDollar.format(value)
        },
    },
    {
        label: 'UNITED STATES (US)',
        value: 'us',
        symbol: '$',
        icon: <AttachMoney />,
        dialCode: '+1',
        formatCurrency: (value: number, options?: Intl.NumberFormatOptions) => {
            const USDollar = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
                ...options,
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
            dialCode: selectedCountry?.dialCode,
        }),
        [
            country,
            selectedCountry?.formatCurrency,
            selectedCountry?.icon,
            selectedCountry?.symbol,
            selectedCountry?.dialCode,
        ]
    )

    return (
        <CountryContext.Provider value={value}>
            {children}
        </CountryContext.Provider>
    )
}
