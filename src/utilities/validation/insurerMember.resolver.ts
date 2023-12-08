import { yup } from '..'

const insurerMemberSchema = yup.object().shape({
    isActive: yup.boolean(),
    label: yup.string(),
    ageValue: yup.string().required('Required field'),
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
