import { bankAccountRegex, ifscRegex, yup } from '..'

const bankAccountSchema = yup.object().shape({
    id: yup.number(),
    bankAccountHolder: yup.string(),
    bankName: yup.string().required('Bank Name is required'),
    bankAccountNumber: yup
        .string()
        .required('Required field')
        .matches(bankAccountRegex, 'Invalid bank account number'),
    ifscCode: yup
        .string()
        .required('Required field')
        .matches(ifscRegex, 'Invalid IFSC code'),
    isPrimary: yup
        .boolean()
        .transform((originalValue) => originalValue || false),

    bankRegId: yup.string().nullable(),
    isSaveDisabled: yup.boolean(),
    isVerified: yup.boolean(),
    accType: yup
        .string()
        .required('Required field')
        .transform((value) =>
            value === 'supersecretdefaultvalue' ? null : value
        ),
})

export const addBankSchema = yup.object().shape({
    bankAccounts: yup.array().of(bankAccountSchema).min(1),
    primaryBankAccount: yup.number(),
})
export type TBankAccountSchema = yup.InferType<typeof bankAccountSchema>
export type TBankDetailsSchema = yup.InferType<typeof addBankSchema>
