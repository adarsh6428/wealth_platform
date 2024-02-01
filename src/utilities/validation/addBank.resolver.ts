import {
    bankAccountRegex,
    emailRegex,
    ifscRegex,
    micrCodeRegex,
    nameRegex,
    pinCodeRegex,
    yup,
} from '..'

const bankAccountSchema = yup.object().shape({
    bankName: yup
        .string()
        .required('Required field')
        .max(50, 'Bank name cannot exceed 50 Charaters')
        .matches(nameRegex, 'Enter valid Bank name'),
    preferredCommunicationMode: yup.string().required('Required field'),
    bankAccountHolder: yup
        .string()
        .required('Required field')
        .matches(nameRegex, 'Enter valid name')
        .min(3, 'Enter valid name')
        .max(50, 'Enter valid name'),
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
    micrCode: yup
        .string()
        .transform((originalValue) => originalValue || undefined)
        .matches(micrCodeRegex, 'Invalid MICR Code')
        .nullable(),

    accountType: yup.string().required('Required field'),
    bankAddress: yup
        .string()
        .max(250, 'Bank Address cannot exceed 250 Charaters'),

    branchPin: yup
        .string()
        .matches(pinCodeRegex, 'Invalid Branch Pin')
        .nullable()
        .transform((originalValue) => originalValue || undefined),

    country: yup.string(),
    state: yup.string(),
    city: yup
        .string()
        .min(3, 'Enter valid name')
        .max(50, 'Enter valid name')
        .nullable()
        .transform((originalValue) => originalValue || undefined),
    bankEmail: yup
        .string()
        .max(50, 'Bank Email cannot exceed 50 Charaters')
        .matches(emailRegex, 'Invalid Bank Email')
        .nullable()
        .transform((originalValue) => originalValue || undefined),
    id: yup.number().required(),
    bankRegId: yup.string(),
})

export const addBankSchema = yup.object().shape({
    bankAccounts: yup.array().of(bankAccountSchema).min(1),
    primaryBankAccount: yup.number(),
})
export type TBankAccountSchema = yup.InferType<typeof bankAccountSchema>
export type TBankDetailsSchema = yup.InferType<typeof addBankSchema>
