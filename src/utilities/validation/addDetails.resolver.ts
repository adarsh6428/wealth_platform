import {
    bankAccountRegex,
    emailRegex,
    ifscRegex,
    nameRegex,
    phoneRegex,
    yup,
} from '..'

const bankAccountSchema = yup.object().shape({
    bankAccountHolder: yup
        .string()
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
})
export const addDetailSchema = yup.object().shape({
    phone: yup
        .string()
        .required('Required field')
        .matches(phoneRegex, 'Invalid phone number'),
    email: yup.string().required().matches(emailRegex, 'Invalid email'),
    bankAccounts: yup.array().of(bankAccountSchema),
    smokingStatus: yup.string().required('Required field'),
    primaryBankAccount: yup.string(),
})
export type TBankAccountSchema = yup.InferType<typeof bankAccountSchema>
export type TAddDetailFormSchema = yup.InferType<typeof addDetailSchema>
