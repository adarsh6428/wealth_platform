import { maxDOB } from 'src/modules/addClient/constant'
import { fullNameRegex, panRegex, yup } from '..'

export const nomineeSchema = yup.object().shape({
    name: yup
        .string()
        .required('Name is required')
        .matches(fullNameRegex, 'Name should only contain letters'),
    relation: yup.string().required('Relationship is required'),
    dob: yup.date().required('Date of birth is required'),
    guardianName: yup
        .string()
        .nullable()
        .when(['dob'], {
            is: (dob: Date) => dob > maxDOB,
            then: (schema) =>
                schema
                    .required('Guardian name is required if nominee is minor')
                    .matches(fullNameRegex, 'Name should only contain letters'),
        }),
    guardianPan: yup
        .string()
        .transform((originalValue) => originalValue || undefined)
        .matches(panRegex, 'Invalid PAN number')
        .nullable(),
    pan: yup
        .string()
        .required('PAN Number is required')
        .matches(panRegex, 'Invalid PAN number'),
    share: yup
        .number()
        .required('Share is required')
        .max(100, 'Share cannot be more than 100%')
        .min(1, 'Should be atleast 1%'),
    id: yup.number().required(),
    nomineeId: yup.string().nullable(),
    isActive: yup.boolean(),
})
export const addNomineeSchema = yup.object().shape({
    nominees: yup
        .array()
        .of(nomineeSchema)
        .min(1, 'At least one nominee is required')
        .required('At least one nominee is required')
        .test('shareField', 'Total share should be 100%', (value) => {
            if (!value) return false
            const totalShare = value
                .filter((nominee) => nominee.isActive)
                .reduce((acc, curr) => acc + Number(curr.share), 0)
            return totalShare === 100
        }),
    isAuthenticated: yup.boolean(),
    returnUrl: yup.string().nullable(),
})

export type TNomineeDetailsFormSchema = yup.InferType<typeof addNomineeSchema>
export type TNomineeSchema = yup.InferType<typeof nomineeSchema>
