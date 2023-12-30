import { yup } from '..'

export const mandateRegistrationResolver = (
    isAddingNewBankAccount?: boolean
) => {
    const mandateRegistrationSchema = yup.object().shape({
        name: yup.string().required('Required field'),
        maxLimit: yup
            .number()
            .required('Required field')
            .typeError('Required field'),
        // frequency: yup.string().required('Required field'),
        startDate: yup.date().required('Required field'),
        endDate: yup
            .date()
            .required('Required field')
            .min(new Date(), 'End Date should be more than today')
            .typeError('Required field'),
        paymentMethod: yup.string().required('Required field'),
        bankAccount: yup.string().required('Required field'),
        // newAccount: yup
        //     .object()
        //     .shape({
        //         bankName: yup.string().required('Required field'),
        //         accountNumber: yup
        //             .string()
        //             .required('Required field')
        //             .matches(bankAccountRegex, 'Enter valid Account'),
        //         ifscCode: yup
        //             .string()
        //             .required('Required field')
        //             .matches(ifscRegex, 'Enter valid IFSC Code'),
        //         accHolderName: yup.string().required('Required field'),
        //     })
        //     .nullable()
        //     .when([], (_, schema) =>
        //         isAddingNewBankAccount
        //             ? schema.nonNullable().required('Required field')
        //             : schema
        //     ),
        id: yup.number().nullable(),
        physicalAuthUrl: yup.string().nullable(),
        netBankingAuthUrl: yup.string().nullable(),
        signedCopyUrl: yup.string().nullable(),
        physicalMandateSignedForm: yup.string().nullable(),
    })

    return { mandateRegistrationSchema }
}

export type MandateRegistrationSchemaType = ReturnType<
    typeof mandateRegistrationResolver
>
