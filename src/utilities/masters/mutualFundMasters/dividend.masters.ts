export const dividendReinvestmentOptions = [
    {
        label: 'Growth',
        value: 'Z' as const,
    },
    {
        label: 'Dividend Reinvestment',
        value: 'Y' as const,
    },
    {
        label: 'Dividend Payout',
        value: 'N' as const,
    },
]

export type TDividendReinvestmentCode =
    (typeof dividendReinvestmentOptions)[number]['value']
