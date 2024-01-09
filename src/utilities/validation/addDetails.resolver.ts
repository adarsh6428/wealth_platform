import { emailRegex, indianPhoneNumberRegex, yup } from '..'

export const addDetailSchema = yup.object().shape({
    occupation: yup.string().required('Required field'),
    taxStatus: yup.string().required('Required field'),
    phoneNoBelongsTo: yup.string().required('Required field'),
    emailBelongsTo: yup
        .string()
        .transform((value) => value || null)
        .nullable(),
    mobileNo: yup
        .string()
        .required('Required field')
        .matches(indianPhoneNumberRegex, 'Invalid phone number'),
    emailId: yup
        .string()
        .test('email', 'Invalid email', (value) => {
            if (!value) {
                return true
            }
            return emailRegex.test(value)
        })
        .nullable()
        .transform((value) => value || null),
    smokingStatus: yup.string().required('Required field'),
    // primaryBankAccount: yup.string(),
})
export type TAddDetailFormSchema = yup.InferType<typeof addDetailSchema>
