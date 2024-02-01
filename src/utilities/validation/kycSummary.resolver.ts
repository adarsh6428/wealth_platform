import { format } from 'date-fns'
import { maxDOB } from 'src/modules/addClient/constant'
import {
    aadhaarRegex,
    addressLineRegex,
    nameRegex,
    panRegex,
    pinCodeRegex,
    yup,
} from '..'

export const kycSummaryResolver = (isSkippingKyc: boolean) => {
    const addressResolver = yup.object().shape({
        line1: yup
            .string()
            .required('Required field')
            .min(3, 'Enter Valid line1')
            .max(100, 'Enter Valid line1')
            .matches(addressLineRegex, 'Enter Valid line1'),
        line2: yup
            .string()
            .required('Required field')
            .min(3, 'Enter Valid line2')
            .max(100, 'Enter Valid line2')
            .matches(addressLineRegex, 'Enter Valid line2'),
        state: yup.string().required('Required field'),
        city: yup
            .string()
            .required('Required field')
            .min(3, 'Enter Valid City')
            .max(50, 'Enter Valid City'),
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

    const PersonalDetailFormSchema = yup.object().shape({
        aadhaarNo: yup
            .string()
            .required('Required field')
            .matches(aadhaarRegex, 'Invalid Aadhaar number'),
        panNo: yup
            .string()
            .required('Required field')
            .matches(panRegex, 'Invalid PAN number'),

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
    })
    return {
        documentResolver,
        PersonalDetailFormSchema,
    }
}
