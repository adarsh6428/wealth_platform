import { format } from 'date-fns'
import { maxDOB } from 'src/modules/addClient/constant'
import { IAgentInfo } from 'src/providers/addAgent'
import {
    Nullable,
    aadhaarRegex,
    addressLineRegex,
    arnRegex,
    euinRegex,
    nameRegex,
    panRegex,
    pinCodeRegex,
    yup,
} from '..'

const addressResolver = yup.object().shape({
    line1: yup
        .string()
        .matches(addressLineRegex, 'Enter Valid line 1')
        .required('Required field'),
    line2: yup.string().matches(addressLineRegex, 'Enter Valid line 2'),
    line3: yup.string().matches(addressLineRegex, 'Enter Valid line 3'),
    state: yup.string().required('Required field'),
    city: yup.string().required('Required field'),
    pinCode: yup
        .string()
        .matches(pinCodeRegex, 'Invalid Pin Code')
        .required('Required field'),
    countryName: yup.string().required('Required field'),
    customerAddressId: yup.string(),
})

export type TAgentAddressSchema = yup.InferType<typeof addressResolver>

const documentResolver = yup.object().shape({
    id: yup.string().required('Required field'),
    type: yup.string().required('Required field'),
    subtype: yup.string(),
})

export const AddAgentKycResolver = (AgentData: Nullable<IAgentInfo>) => {
    const agentKycSchema = yup.object().shape({
        euin: yup
            .string()
            .matches(euinRegex, 'Enter Valid EUIN')
            .nullable()
            .transform((value) => value || null)
            .when({
                is: () => AgentData?.userRole === 'SUBR',
                then: (schema) => schema.required('EUIN is Required field'),
            }),
        arn: yup
            .string()
            .matches(arnRegex, 'Enter Valid ARN')
            .nullable()
            .transform((value) => value || null)
            .when({
                is: () => AgentData?.userRole === 'SUBR',
                then: (schema) =>
                    schema.required('ARN number is Required field'),
            }),
        education: yup.string().required('Education is Required field'),
        aadhaarNo: yup
            .string()
            .required('Required field')
            .matches(aadhaarRegex, 'Invalid Aadhaar number'),
        panNo: yup
            .string()
            .required('Required field')
            .matches(panRegex, 'Invalid PAN number'),

        gender: yup.string().required('Required field'),
        isCommunicationAddSame: yup.boolean().required('Required field'),
        addresses: yup.array().of(addressResolver),
        docs: yup.array().of(documentResolver),
        fullName: yup
            .string()
            .required('Name is required')
            .min(3, 'Name must be at least 3 characters')
            .max(50, 'Name cannot exceed 50 characters')
            .matches(nameRegex, 'Enter valid name'),
        dateOfBirth: yup
            .date()
            .max(
                maxDOB,
                `Date of Birth field must be earlier than ${format(
                    maxDOB,
                    'yyyy'
                )}`
            )
            .required('Required field')
            .typeError('Required field'),
    })
    return agentKycSchema
}
export type TAgentKycSchema = yup.InferType<
    ReturnType<typeof AddAgentKycResolver>
>
