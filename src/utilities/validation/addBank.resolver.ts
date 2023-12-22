import {
    bankAccountRegex,
    branchPinRegex,
    emailRegex,
    ifscRegex,
    micrCodeRegex,
    nameRegex,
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
        .max(50, 'Name cannot exceed 50 characters')
        .required('Required field')
        .matches(nameRegex, 'Enter valid name'),
    bankAccountNumber: yup
        .string()
        .required('Required field')
        .matches(bankAccountRegex, 'Invalid bank account number'),
    ifscCode: yup
        .string()
        .required('Required field')
        .matches(ifscRegex, 'Invalid IFSC code'),
    isPrimary: yup.boolean(),
    micrCode: yup
        .string()
        .required('Required field')
        .transform((originalValue) => originalValue || undefined)
        .matches(micrCodeRegex, 'Invalid MICR Code')
        .nullable(),

    accountType: yup.string().required('Required field'),
    bankAddress: yup
        .string()
        .required('Required field')
        .max(250, 'Bank Address cannot exceed 250 Charaters'),

    branchPin: yup
        .string()
        .required('Required field')
        .matches(branchPinRegex, 'Invalid Branch Pin'),

    country: yup.string(),
    state: yup.string(),
    city: yup.string(),
    bankEmail: yup
        .string()
        .required('Required field')
        .max(50, 'Bank Email cannot exceed 50 Charaters')
        .matches(emailRegex, 'Invalid Bank Email'),
    id: yup.number().required(),
})

export const addBankSchema = yup.object().shape({
    bankAccounts: yup.array().of(bankAccountSchema).min(1),
    primaryBankAccount: yup.number(),
})
export type TBankAccountSchema = yup.InferType<typeof bankAccountSchema>
export type TBankDetailsSchema = yup.InferType<typeof addBankSchema>
