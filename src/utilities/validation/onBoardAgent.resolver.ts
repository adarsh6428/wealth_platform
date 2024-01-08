import { indianPhoneNumberRegex, yup } from '..'

export const onBoardAgentSchema = yup.object().shape({
    name: yup.string().required('Name is required'),
    phone: yup
        .string()
        .matches(indianPhoneNumberRegex, 'Phone number is not valid')
        .required('Phone is required'),
    email: yup.string().email('Invalid email').required('Email is required'),
    role: yup.string().required('Role is required'),
    loggedUserID: yup.string(),
})

export type TonboardAgentFormSchema = yup.InferType<typeof onBoardAgentSchema>
