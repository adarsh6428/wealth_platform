import {
    bankAccountRegex,
    emailRegex,
    ifscRegex,
    nameRegex,
    phoneRegex,
    yup,
} from '..'

export const addDetailSchema = yup.object().shape({
    phone: yup
        .string()
        .required('Required field')
        .matches(phoneRegex, 'Invalid phone number'),
    email: yup.string().required().matches(emailRegex, 'Invalid email'),
    bankAccountHolder: yup
        .string()
        .required()
        .matches(nameRegex, 'Enter valid name'),
    bankAccountNumber: yup
        .string()
        .required()
        .matches(bankAccountRegex, 'Invalid bank account number'),
    bankIfscCode: yup
        .string()
        .required()
        .matches(ifscRegex, 'Invalid IFSC code'),
    smokingStatus: yup.string().required('Required field'),
})
