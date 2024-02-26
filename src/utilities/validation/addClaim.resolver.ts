import { yup } from '..'

export const addClaimFormSchema = yup.object({
    causeOfDeath: yup.string(),
    nameOfNominee: yup
        .string()
        .required('Name of Nominee is Required is a required field'),
    relationshipWithInsured: yup
        .string()
        .required('Relationship With Insured is a required field'),
    phoneNumberNominee: yup
        .string()
        .required('Phone Number of Nominee is a required field'),
})
