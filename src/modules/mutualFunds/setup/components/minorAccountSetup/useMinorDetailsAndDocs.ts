import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { format } from 'date-fns'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { EMinorAccountSetupSteps, useCountryContext } from 'src/providers'
import { Nullable, minorDetailsSchema } from 'src/utilities'

export interface IAddMinorClient {
    customerDetails: CustomerDetails
    documents: Document[]
}

export interface CustomerDetails {
    title: Nullable<string>
    firstName: string
    lastName: string
    middleName: string
    fullName: string
    emailId: string
    mobileNo: string
    panNumber: string
    aadharNumber: Nullable<string>
    dob: string
    gender: string
    countryCode: string
    smokingStatus: boolean
    assignedTo: string
    occupation: Nullable<string>
    taxStatus: Nullable<string>
    parentCustomerId: string
    parentRelationship: string
    phoneNoBelongsTo: string
    emailBelongsTo: string
    countryOfResidence: string
}

export interface Document {
    imagefile: string
    type: string
    subtype: string
    label: string
    contentyype: string
    isOcrchecked: boolean
}

export const useMinorDetailsAndDocs = () => {
    const { dialCode } = useCountryContext()
    const { customerId } = useParams()
    const [searchParam, setSearchParam] = useSearchParams()
    const [document, setDocument] = useState<string>('')
    const minorAccountDetailsForm = useForm({
        resolver: yupResolver(minorDetailsSchema),
        defaultValues: {
            name: '',
            relationship: '',
            gender: '',
            dob: new Date(),
            phoneNo: '',
            phoneNoBelongsTo: '',
            email: '',
            emailBelongsTo: '',
            country: '',
            taxStatus: '',
            docType: '',
            document: '',
            panCardNumber: '',
            occupation: '',
        },
    })

    const addMinorCustomer = useMutation(
        ['addMinorClient'],
        (values: IAddMinorClient) =>
            authAxios.post(getApiUrl('addMinorClient'), values),
        {
            onSuccess: (res) => {
                const { response } = res.data
                const customerId = response.customerId ?? ''
                const urlParams = new URLSearchParams(searchParam)
                urlParams.set('minorClientId', customerId)
                urlParams.set(
                    'minorSetupStep',
                    EMinorAccountSetupSteps.addBankAccount
                )
                setSearchParam(urlParams)
                // setActiveStep(EMinorAccountSetupSteps.addBankAccount)
            },
            onError: (error: AxiosError) => {
                console.log(error)
            },
        }
    )

    const handleMinorDetailsSubmit = minorAccountDetailsForm.handleSubmit(
        (values) => {
            if (addMinorCustomer.isLoading) return
            const nameParts = values?.name?.split(' ') ?? []

            addMinorCustomer.mutate({
                customerDetails: {
                    title: '',
                    firstName: nameParts[0],
                    lastName:
                        nameParts.length > 1
                            ? nameParts[nameParts.length - 1]
                            : '',
                    middleName:
                        nameParts.length > 2
                            ? nameParts.slice(1, -1).join(' ')
                            : '',
                    fullName: values.name ?? '',
                    emailId: values?.email,
                    mobileNo: values?.phoneNo,
                    panNumber: values?.panCardNumber,
                    aadharNumber: '',
                    dob: format(
                        new Date(values?.dob),
                        "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"
                    ),
                    gender: values?.gender ?? '',
                    countryCode: dialCode ?? '',
                    smokingStatus: false,
                    assignedTo: '',
                    phoneNoBelongsTo: values?.phoneNoBelongsTo,
                    emailBelongsTo: values?.emailBelongsTo,
                    occupation: values?.occupation,
                    taxStatus: values?.taxStatus,
                    parentRelationship: values.relationship,
                    countryOfResidence: values?.country,
                    parentCustomerId: customerId ?? '',
                },
                documents: [
                    {
                        imagefile: document.slice(document.indexOf(',') + 1),
                        type: values?.docType,
                        subtype: values?.docType,
                        label: '',
                        isOcrchecked: true,
                        contentyype: document.substring(
                            document.indexOf('data:') + 5,
                            document.indexOf(';')
                        ),
                    },
                ],
            })
            // setMinorDetails({
            //     name: values.name,
            //     country: values.country,
            //     gender: values.gender,
            //     idProof: values.docType,
            //     relationship: values.relationship,
            //     age: differenceInYears(new Date(), values.dob),
            //     mobileNo: values.phoneNo,
            //     isMinorSetupComplete: false,
            // })
        }
    )
    return {
        minorAccountDetailsForm,
        handleMinorDetailsSubmit,
        addMinorCustomer,
        setDocument,
    }
}
