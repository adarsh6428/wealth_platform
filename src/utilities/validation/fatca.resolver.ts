import { yup } from '..'

export const fatcaRegistrationSchema = yup.object().shape({
    addressType: yup.string().required('Required field'),
    birthPlace: yup.string().required('Required field'),
    birthCountry: yup.string().required('Required field'),
    indianRegistration: yup.object().shape({
        identificationDocument: yup.string(),
        identificationNumber: yup.string(),
    }),

    usRegistration: yup.object().shape({
        identificationDocument: yup.string().when('taxResidenceCountry', {
            is: (taxResidenceCountry: string[]) =>
                taxResidenceCountry?.includes('usa'),
            then: (schema) => schema.required('Required field'),
            otherwise: (schema) => schema,
        }),
        identificationNumber: yup.string(),
    }),

    taxResidenceCountry: yup
        .array()
        .min(1, 'At least one country must be selected')
        .required('Required field'),
    incomeSlab: yup.string().required('Required field'),
    incomeSource: yup.string().required('Required field'),
    politicalExposure: yup.string().required('Required field'),
})

export type TFatcaRegistrationSchema = yup.InferType<
    typeof fatcaRegistrationSchema
>
