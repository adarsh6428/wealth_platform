import { emailRegex, indianPhoneNumberRegex, panRegex, yup } from '..'

export const minorDetailsSchema = yup.object().shape({
    name: yup.string().required('Name is required'),
    relationship: yup.string().required('Relationship is required'),
    gender: yup.string().required('Gender is required'),
    dob: yup.date().required('Date of birth is required'),
    phoneNo: yup
        .string()
        .required('Phone number is required')
        .matches(indianPhoneNumberRegex, 'Invalid phone number'),
    phoneNoBelongsTo: yup.string().required('This field is required'),
    email: yup
        .string()
        .required('Email is required')
        .matches(emailRegex, 'Invalid email'),
    emailBelongsTo: yup.string().required('Email belongs to is required'),
    country: yup.string().required('Country is required'),
    docType: yup.string().required('Document type is required'),
    document: yup.string().required('Upload a document'),
    panCardNumber: yup
        .string()
        .required('PAN Card number is required')
        .matches(panRegex, 'Invalid PAN number'),
    taxStatus: yup.string().required('Tax status is required'),
    occupation: yup.string().required('Occupation is required'),
})
