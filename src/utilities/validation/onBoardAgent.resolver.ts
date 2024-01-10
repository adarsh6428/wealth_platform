import { emailRegex, indianPhoneNumberRegex, yup } from '..'

export const onBoardAgentSchema = yup.object().shape({
    name: yup.string().required('Name is required').min(3).max(50),
    phone: yup
        .string()
        .required('Phone is required')
        .matches(indianPhoneNumberRegex, 'Phone number is not valid'),
    email: yup
        .string()
        .required('Email is required')
        .matches(emailRegex, 'Invalid Email'),
    role: yup.string().required('Role is required'),
    loggedUserID: yup.string(),
})

export type TonboardAgentFormSchema = yup.InferType<typeof onBoardAgentSchema>
