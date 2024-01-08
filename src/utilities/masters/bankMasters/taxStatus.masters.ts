export const AllTaxStatusMasters = [
    { label: 'Individual', value: '01', key: 'P' },
    { label: 'On behalf of minor', value: '02', key: 'P' },
    { label: 'HUF', value: '03', key: 'H' },
    { label: 'Company', value: '04', key: 'B/C' },
    { label: 'AOP', value: '05', key: 'A/T' },
    { label: 'Partnership Firm', value: '06', key: 'F' },
    { label: 'Body Corporate', value: '07', key: 'C' },
    { label: 'Trust', value: '08', key: 'A/T' },
    { label: 'Society', value: '09', key: 'A/T' },
    { label: 'Others', value: '10', key: 'Any' },
    { label: 'NRI-Others', value: '11', key: 'Any' },
    { label: 'DFI', value: '12', key: 'Any' },
    { label: 'Sole Proprietorship', value: '13', key: 'H/P' },
    { label: 'NRI - REPATRIABLE (NRE)', value: '21', key: 'P' },
    { label: 'OCB', value: '22', key: 'Any' },
    { label: 'FII', value: '23', key: 'Any' },
    { label: 'NRI - REPATRIABLE (NRO)', value: '24', key: 'A/P' },
    { label: 'Overseas Corp. Body - Others', value: '25', key: 'Any' },
    { label: 'NRI Child', value: '26', key: 'P' },
    { label: 'NRI - HUF (NRO)', value: '27', key: 'H' },
    { label: 'NRI - Minor (NRO)', value: '28', key: 'P' },
    { label: 'NRI - HUF (NRE)', value: '29', key: 'H' },
    { label: 'Provident Fund', value: '31', key: 'Any' },
    { label: 'Superannuation Fund', value: '32', key: 'Any' },
    { label: 'Gratuity Fund', value: '33', key: 'Any' },
    { label: 'Pension Fund', value: '34', key: 'Any' },
    { label: 'Mutual Funds FOF Schemes', value: '36', key: 'Any' },
    { label: 'NPS Trust', value: '37', key: 'Any' },
    { label: 'Global Development Network', value: '38', key: 'Any' },
    { label: 'FCRA', value: '39', key: 'Any' },
    { label: 'QFI - Individual', value: '41', key: 'Any' },
    { label: 'QFI - Minors', value: '42', key: 'Any' },
    { label: 'QFI - Corporate', value: '43', key: 'Any' },
    { label: 'QFI - Pension Funds', value: '44', key: 'Any' },
    { label: 'QFI - Hedge Funds', value: '45', key: 'Any' },
    { label: 'QFI - Mutual Funds', value: '46', key: 'Any' },
    { label: 'LLP', value: '47', key: 'F' },
    { label: 'Non-Profit Organization [NPO]', value: '48', key: 'Any' },
    { label: 'Public Limited Company', value: '51', key: 'Any' },
    { label: 'Private Limited Company', value: '52', key: 'Any' },
    { label: 'Unlisted Company', value: '53', key: 'Any' },
    { label: 'Mutual Funds', value: '54', key: 'Any' },
    { label: 'FPI - Category I', value: '55', key: 'Any' },
    { label: 'FPI - Category II', value: '56', key: 'Any' },
    { label: 'FPI - Category III', value: '57', key: 'Any' },
    { label: 'Financial Institutions', value: '58', key: 'Any' },
    { label: 'Body of Individuals', value: '59', key: 'B' },
    { label: 'Insurance Company', value: '60', key: 'Any' },
    { label: 'OCI - Repatriation', value: '61', key: 'Any' },
    { label: 'OCI - Non-Repatriation', value: '62', key: 'Any' },
    { label: 'Person of Indian Origin', value: '70', key: 'Any' },
    { label: 'Government Body', value: '72', key: 'G' },
    { label: 'Defence Establishment', value: '73', key: 'Any' },
    { label: 'Non-Government Organisation', value: '74', key: 'Any' },
    { label: 'BANK/CO-OPERATIVE BANK', value: '75', key: 'Any' },
    { label: 'Artificial Juridical Person', value: '76', key: 'J' },
    { label: 'Seafarer NRE', value: '77', key: 'P' },
    { label: 'Seafarer NRO', value: '78', key: 'P' },
    { label: 'Local Authority', value: '79', key: 'L' },
]

export const TaxStatusMastersToUse = [
    { label: 'Individual', value: '01', key: 'P' },
    { label: 'On behalf of minor', value: '02', key: 'P' },
    { label: 'NRI Child', value: '26', key: 'P' },
    { label: 'NRI - Minor (NRO)', value: '28', key: 'P' },
]

export const minorTaxStatusMasters = [
    { label: 'On behalf of minor', value: '02', key: 'P' },
    { label: 'NRI Child', value: '26', key: 'P' },
    { label: 'NRI - Minor (NRO)', value: '28', key: 'P' },
]

export const filterTaxStatusMasters = (ch: string) => {
    const filteredTaxStatusMasters = TaxStatusMastersToUse.filter(
        (item) => item.key === ch || item.key === 'Any' || item.key.includes(ch)
    )
    const filteredTaxStatusMastersWithoutKey = filteredTaxStatusMasters.map(
        ({ key, ...rest }) => rest
    )
    return filteredTaxStatusMastersWithoutKey
}
