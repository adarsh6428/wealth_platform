import { yup } from '..'

export const mandateRegistrationResolver = () =>
    // isAddingNewBankAccount?: boolean
    {
        const mandateRegistrationSchema = yup.object({
            mandatename: yup.string().required('Required field'),
            mandatetype: yup.string().required('Required field'),
            amount: yup
                .number()
                .required('Required field')
                .typeError('Required field')
                .when(['mandatetype'], {
                    is: (val: string) => val === 'N',
                    then: (schema) =>
                        schema.max(
                            1000000,
                            'amount must be less than or equal to 10,00,000 for Netbanking'
                        ), // 10 lac for e-mandate
                    otherwise: (schema) =>
                        schema.max(
                            10000000,
                            'amount must be less than or equal to 1,00,00,000'
                        ), // 1Cr for physical mandate
                }),
            // frequency: yup.string().required('Required field'),
            startdate: yup.date().required('Required field'),
            enddate: yup
                .date()
                .required('Required field')
                .min(new Date(), 'End Date should be more than today')
                .typeError('Required field'),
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
            bseRegisteredMandateid: yup.number().nullable(),
            mandateFormUrl: yup.string().nullable(),
            netBankingAuthUrl: yup.string().nullable(),
            signedCopyUrl: yup.string().nullable(),
            mandateSignedFormUrl: yup.string().nullable(),
        })

        return { mandateRegistrationSchema }
    }

export type TMandateFormSchema = yup.InferType<
    ReturnType<typeof mandateRegistrationResolver>['mandateRegistrationSchema']
>
