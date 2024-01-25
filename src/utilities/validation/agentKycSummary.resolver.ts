import { format } from 'date-fns'
import { maxDOB } from 'src/modules/addClient/constant'
import { emailRegex, nameRegex, phoneRegex, pinCodeRegex, regEx, yup } from '..'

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
    smokingStatus: yup.string().required(' smoking Status isRequired field'),
    occupation: yup.string().required('Occupation is Required field'),
    taxStatus: yup.string().required('Tax Status is Required field'),
    EUIN: yup.string().required('EUIN is Required field'),
    ARN: yup.string().required('ARN is Required field'),
    mobileNo: yup
        .string()
        .matches(phoneRegex, 'Invalid number')
        .required('Mobile Number is Required Field'),
    phoneNoBelongsTo: yup
        .string()
        .required('Phone Belongs To is Required Field'),
    emailId: yup
        .string()
        .matches(emailRegex, 'Invalid email')
        .required('EmailId is Required Field'),
    emailBelongsTo: yup.string().required('Email Belongs To is Required Field'),
    aadhaarNo: yup
        .string()
        .required('Required field')
        .matches(regEx.aadhaar, 'Invalid Aadhaar number'),
    panNo: yup
        .string()
        .required('Required field')
        .matches(regEx.pan, 'Invalid PAN number'),

    gender: yup.string().required('Required field'),
    isCommunicationAddSame: yup.boolean().required('Required field'),
    addresses: yup.array().of(addressResolver),
    docs: yup.array().of(documentResolver),
    title: yup.string().required('Required field'),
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
