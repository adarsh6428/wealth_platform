import { AttachMoney, CurrencyRupeeSharp } from '@mui/icons-material'
import { FC, PropsWithChildren, useMemo, useState } from 'react'
import { LabelWithValue } from 'src/utilities'
import { ToWords } from 'to-words'
import { CountryContext, ICountryContext } from '.'

export const countryConfig = [
    {
        label: 'INDIA (IN)',
        value: 'in',
        symbol: '₹',
        dialCode: '+91',
        currency: 'Rupees',
        icon: <CurrencyRupeeSharp />,
        currencyOptions: {
            name: 'Rupee',
            plural: 'Rupees',
            symbol: '₹',
            fractionalUnit: {
                name: 'Paisa',
                plural: 'Paise',
                symbol: '',
            },
        },

        formatCurrency: (
            value: number,
            options?: Intl.NumberFormatOptions,
            country: 'IN' | 'US' = 'US'
        ) => {
            const INRupees = new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                minimumFractionDigits: 0,
                maximumFractionDigits: 2,
                ...options,
            })
            const USDollar = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'INR',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
                ...options,
            })
            return country === 'IN'
                ? INRupees.format(value)
                : USDollar.format(value)
        },
    },
    {
        label: 'UNITED STATES (US)',
        value: 'us',
        symbol: '$',
        icon: <AttachMoney />,
        dialCode: '+1',
        currency: 'Dollars',
        currencyOptions: {
            name: 'Dollars',
            plural: 'Dollars',
            symbol: '$',
            fractionalUnit: {
                name: 'cent',
                plural: 'cent',
                symbol: '',
            },
        },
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

    const currencyToWords = useMemo(
        () =>
            new ToWords({
                localeCode: 'en-IN',
                converterOptions: {
                    currency: true,
                    ignoreDecimal: false,
                    ignoreZeroCurrency: false,
                    doNotAddOnly: false,
                    currencyOptions: (
                        countryConfig.find((c) => c.value === country) ??
                        countryConfig[0]
                    )?.currencyOptions,
                },
            }),
        [country]
    )
    const value: ICountryContext = useMemo(
        () => ({
            country,
            setCountry,
            Icon: selectedCountry.icon ?? null,
            symbol: selectedCountry.symbol ?? '',
            formatCurrency: selectedCountry.formatCurrency,
            dialCode: selectedCountry?.dialCode,
            currency: selectedCountry?.currency,
            currencyToWords,
        }),
        [
            country,
            selectedCountry.icon,
            selectedCountry.symbol,
            selectedCountry.formatCurrency,
            selectedCountry?.dialCode,
            selectedCountry?.currency,
            currencyToWords,
        ]
    )

    return (
        <CountryContext.Provider value={value}>
            {children}
        </CountryContext.Provider>
    )
}
