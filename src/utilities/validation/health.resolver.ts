import { yup } from '..'

// const diseaseSchema = yup.object().shape({
//     name: yup.string(),
// })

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

export const healthFormSetup = yup.object().shape({
    proposerInsured: yup
        .array()
        .of(yup.string())
        .required('Proposer & Insured is required'),
    insuredMembersDiseases: yup
        .array()
        .of(
            yup.object().shape({
                diseaseName: yup.string(),
                diseaseStartMonth: yup
                    .date()
                    .nullable()
                    .typeError('Select Start sdaMonth')
                    .when('diseaseName', {
                        is: (value: string) =>
                            value && value !== 'None of Above',
                        then: (schema) => schema.required('Select Start Month'),
                    }),
                dieasesPrescriptionDetails: yup.string().when('diseaseName', {
                    is: (value: string) => value && value !== 'None of Above',
                    then: (schema) =>
                        schema.required('Select Diseases Prescriptions'),
                }),
            })
        )
        .required('Member diseases is required')
        .min(1),
    insurerMemberGroup: yup
        .array()
        .of(insurerGroupSchema)
        .test(
            'atLeastOneActiveCheckbox',
            'At least 1 Member needs to be Selected',
            (value) => {
                if (!value || value.length === 0) {
                    return false
                }

                return value.every((group) => {
                    if (
                        !group.isActive ||
                        !group.insurerMember ||
                        group.insurerMember.length === 0
                    ) {
                        return true
                    }

                    return group.insurerMember.some((member) => member.isActive)
                })
            }
        ),
    coverType: yup.string().required('Cover Type is required'),
})

export type THealthFormSetup = yup.InferType<typeof healthFormSetup>
