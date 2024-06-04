import { format } from 'date-fns'
import { maxDOB } from 'src/modules/addClient/constant'
import {
    aadhaarRegex,
    addressLineRegex,
    emailRegex,
    indianPhoneNumberRegex,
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
            .max(40, 'Enter Valid line1')
            .matches(addressLineRegex, 'Enter Valid line1'),
        line2: isSkippingKyc
            ? yup
                  .string()
                  .required('Required field')
                  .min(3, 'Enter Valid line2')
                  .max(40, 'Enter Valid line2')
                  .matches(addressLineRegex, 'Enter Valid line2')
            : yup.string().test('min-max', 'Enter Valid line2', (value) => {
                  if (!value?.length) {
                      return true
                  }
                  return !(
                      value?.length < 3 ||
                      value?.length > 40 ||
                      !addressLineRegex.test(value)
                  )
              }),
        line3: yup
            .string()
            .matches(addressLineRegex, 'Enter Valid line3')
            .test('min-max', 'Enter Valid line3', (value) => {
                if (!value?.length) {
                    return true
                }
                return !(
                    value?.length < 3 ||
                    value?.length > 40 ||
                    !addressLineRegex.test(value)
                )
            }),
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

    const PersonalDetailFormSchema = yup.object().shape({
        smokingStatus: yup.string().required('Required field'),
        aadhaar: yup
            .string()
            .required('Required field')
            .matches(aadhaarRegex, 'Invalid Aadhaar number'),
        pan: yup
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
        fullName: yup
            .string()
            .required('Name is required')
            .min(3, 'Name must be at least 3 characters')
            .max(50, 'Name cannot exceed 50 characters')
            .matches(nameRegex, 'Enter valid name'),
        occupation: yup.string().required('Required field'),
        taxStatus: yup.string().required('Required field'),
        phoneNoBelongsTo: yup.string().required('Required field'),
        emailBelongsTo: yup.string().required('Required field'),
        mobileNo: yup
            .string()
            .required('Required field')
            .matches(indianPhoneNumberRegex, 'Invalid phone number'),
        emailId: yup
            .string()
            .required('Required field')
            .matches(emailRegex, 'Invalid email'),
    })
    return PersonalDetailFormSchema
}

export type IPersonalDetailSchema = yup.InferType<
    ReturnType<typeof kycSummaryResolver>
>
