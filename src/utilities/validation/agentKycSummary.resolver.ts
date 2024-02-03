import { format } from 'date-fns'
import { maxDOB } from 'src/modules/addClient/constant'
import {
    aadhaarRegex,
    arnRegex,
    euinRegex,
    nameRegex,
    panRegex,
    pinCodeRegex,
    yup,
} from '..'

const addressResolver = yup.object().shape({
    line1: yup.string().required('Required field'),
    line2: yup.string().required('Required field'),
    state: yup.string().required('Required field'),
    city: yup.string().required('Required field'),
    pinCode: yup
        .string()
        .matches(pinCodeRegex, 'Invalid Pin Code')
        .required('Required field'),
    countryName: yup.string().required('Required field'),
    customerAddressId: yup.string(),
})
const documentResolver = yup.object().shape({
    id: yup.string().required('Required field'),
    type: yup.string().required('Required field'),
    subtype: yup.string(),
})
export const agentKycSchema = yup.object().shape({
    euin: yup
        .string()
        .required('EUIN is Required field')
        .matches(euinRegex, 'Enter Valid EUIN'),
    arn: yup
        .string()
        .required('ARN is Required field')
        .matches(arnRegex, 'Enter Valid ARN'),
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
            `Date of Birth field must be earlier than ${format(maxDOB, 'yyyy')}`
        )
        .required('Required field')
        .typeError('Required field'),
})

export type TAgentKycSchema = yup.InferType<typeof agentKycSchema>
