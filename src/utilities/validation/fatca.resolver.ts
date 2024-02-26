import { aadhaarRegex, panRegex, yup } from '..'

const taxCountrySchema = yup.object().shape({
    country: yup.string().required('Select at least one country'),
    identificationDocument: yup
        .string()
        .required('Identification Document is required'),
    identificationNumber: yup
        .string()
        .required('Identification Document Number is required')
        .test((value, { parent, createError, path }) => {
            const idDoc = parent.identificationDocument
            if (idDoc === 'C' && !panRegex.test(value)) {
                return createError({
                    path,
                    message: 'Invalid PAN number',
                })
            }
            if (idDoc === 'G' && !aadhaarRegex.test(value)) {
                return createError({
                    path,
                    message: 'Invalid Aadhaar number',
                })
            }
            return true
        }),
})
export const fatcaRegistrationSchema = yup.object().shape({
    customerId: yup.string().required('Required field'),
    addressType: yup.string().required('Required field'),
    birthPlace: yup.string().required('Required field'),
    birthCountry: yup.string().required('Required field'),
    taxResidenceCountry: yup
        .array()
        .min(1, 'At least one country must be selected')
        .max(4, 'Maximum 4 countries can be selected')
        .of(taxCountrySchema)
        .required('Required field'),
    incomeSlab: yup.string().required('Required field'),
    incomeSource: yup.string().required('Required field'),
    politicalExposure: yup.string().required('Required field'),
    preferredCommunicationMode: yup.string().nullable(),
    dividendPayout: yup.string().nullable(),
})

export type TFatcaRegistrationSchema = yup.InferType<
    typeof fatcaRegistrationSchema
>
