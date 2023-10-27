import { nameRegex, panRegex, regEx, yup } from '..'

export const kycSummaryResolver = (isSkippingKyc: boolean) => {
    const addressResolver = yup.object().shape({
        line1: yup.string().required('Required field'),
        line2: yup.string().required('Required field'),
        state: yup.string().required('Required field'),
        city: yup.string().required('Required field'),
        pinCode: yup.string().required('Required field'),
    })

    const documentResolver = yup.object().shape({
        id: yup.string().required('Required field'),
        type: yup.string().required('Required field'),
        subtype: yup.string(),
    })

    const PersonalDetailFormSchema = yup.object().shape({
        title: yup.string(),
        aadhaarNo: yup.string().when([], {
            is: () => !isSkippingKyc,
            then: (schema) =>
                schema
                    .required('Required field')
                    .matches(regEx.aadhaar, 'Invalid Aadhaar number'),
            otherwise: (schema) => schema,
        }),
        panNo: yup.string().when([], {
            is: () => !isSkippingKyc,
            then: (schema) =>
                schema
                    .required('Required field')
                    .matches(regEx.pan, 'Invalid PAN number'),
            otherwise: (schema) => schema,
        }),
        dateOfBirth: yup.date().required('Required field'),
        gender: yup.string().required('Required field'),
        permanentCommonAddressSame: yup.boolean().required('Required field'),
        addresses: yup.array().of(addressResolver),
        docs: yup.array().of(documentResolver),
        fullName: yup.string().matches(nameRegex, 'Enter valid name'),
    })

    return {
        documentResolver,
        PersonalDetailFormSchema,
    }
}
