import { yup } from '..'

export const insurerDetailsSchema = yup.object().shape({
    name: yup.string(),
    relationshipWithYou: yup.string(),
    relationName: yup.string(),
    motherName: yup.string(),
    maritalStatus: yup.string(),
})

export const nomineeDetailsSchema = yup.object().shape({
    name: yup.string(),
    phone: yup.string(),
    email: yup.string(),
    dob: yup.string(),
    gender: yup.string(),
    share: yup.string(),
})

export const personalDetailsSchema = yup.object().shape({
    insurerDetails: insurerDetailsSchema,
    nomineeDetails: nomineeDetailsSchema,
})

export type TPersonalDetailsSchema = yup.InferType<typeof personalDetailsSchema>
