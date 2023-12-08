import * as yup from 'yup'

const insurerMemberSchema = yup.object().shape({
    isActive: yup.boolean(),
    label: yup.string(),
    dob: yup.string().when(['isActive'], {
        is: (isActive: boolean) => isActive,
        then: (schema) => schema.required('Required Field'),
    }),
    memberType: yup.string(),
})

const insurerGroupSchema = yup.object().shape({
    insurerCategory: yup.string(),
    label: yup.string(),
    isActive: yup.boolean(),
    insurerMember: yup.array().of(insurerMemberSchema),
})

export const insurerCoverMemberSchema = yup.object().shape({
    insurerMemberGroup: yup.array().of(insurerGroupSchema),
})

export type TInsurerMemberFormSchema = yup.InferType<
    typeof insurerCoverMemberSchema
>
