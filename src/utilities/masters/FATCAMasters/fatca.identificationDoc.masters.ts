export const fatcaIdentificationDocType = [
    { label: 'Passport', value: 'A' },
    { label: 'Election ID Card', value: 'B' },
    { label: 'PAN Card', value: 'C' },
    { label: 'ID Card', value: 'D' },
    { label: 'Driving License', value: 'E' },
    { label: 'UIDIA / Aadhar letter', value: 'G' },
    { label: 'NREGA Job Card', value: 'H' },
    { label: 'Others', value: 'O' },
    { label: 'Not categorized', value: 'X' },
    { label: 'TIN [Taxpayer Identification Number]', value: 'T' },
    { label: 'Company Identification Number', value: 'C1' },
    { label: 'US GIIN', value: 'G1' },
    { label: 'Global Entity Identification Number', value: 'E1' },
]

export const fatcaIdentificationById = fatcaIdentificationDocType.reduce(
    (acc, curr) => ({ ...acc, [curr.value]: curr }),
    {} as Record<string, (typeof fatcaIdentificationDocType)[number]>
)
