import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { differenceInYears, format } from 'date-fns'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { EMinorAccountSetupSteps, useCountryContext } from 'src/providers'
import {
    IMinorClientDetails,
    Nullable,
    minorDetailsSchema,
} from 'src/utilities'

export interface IAddMinorClient {
    title: string
    firstName: string
    lastName: string
    middleName: string
    fullName: string
    emailId: string
    mobileNo: string
    panNumber: string
    aadharNumber: string
    dob: string
    gender: string
    countryCode: string
    smokingStatus: boolean
    assignedTo: string
    occupation: string
    taxStatus: string
    phoneNoBelongsTo: string
    emailBelongsTo: string
    parentCustomer: Nullable<string>
    parentRelationship: Nullable<string>
    countryOfResidence: Nullable<string>
    documents: {
        imagefile: string
        type: string
        subtype: string
        label: string
        contentyype: string
        isOcrchecked: boolean
    }[]
}
export const useMinorDetailsAndDocs = ({
    setActiveStep,
    setMinorDetails,
}: {
    setActiveStep: (step: EMinorAccountSetupSteps) => void
    setMinorDetails: React.Dispatch<
        React.SetStateAction<Nullable<IMinorClientDetails>>
    >
}) => {
    const { dialCode } = useCountryContext()

    const [searchParam, setSearchParam] = useSearchParams()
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
            docType: '',
            document: '',
            panCardNumber: '',
        },
    })

    const addCustomer = useMutation(
        ['addCustomer'],
        (values: IAddMinorClient) =>
            authAxios.post(getApiUrl('addCustomer'), values),
        {
            onSuccess: (res) => {
                const { response } = res.data
                const customerId = response.customerId ?? ''
                const urlParams = new URLSearchParams(searchParam)
                urlParams.set('id', customerId)
                setSearchParam(urlParams)
            },
            onError: (error: AxiosError) => {
                console.log(error)
            },
        }
    )

    const handleMinorDetailsSubmit = minorAccountDetailsForm.handleSubmit(
        (values) => {
            setActiveStep(EMinorAccountSetupSteps.addBankAccount)
            addCustomer.mutate({
                title: '',
                firstName: values?.name ?? '',
                lastName: values?.name ?? '',
                middleName: values?.name ?? '',
                fullName: values.name,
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
                occupation: '',
                taxStatus: '',
                parentCustomer: null,
                parentRelationship: values.relationship,
                countryOfResidence: values?.country,
                documents: [
                    {
                        imagefile: values?.document.slice(
                            values.document.indexOf(',') + 1
                        ),
                        type: values?.docType,
                        subtype: '',
                        label: '',
                        isOcrchecked: true,
                        contentyype: values?.document.substring(
                            values.document.indexOf('data:') + 5,
                            values.document.indexOf(';')
                        ),
                    },
                ],
            })
            setMinorDetails({
                name: values.name,
                country: values.country,
                gender: values.gender,
                idProof: values.docType,
                relationship: values.relationship,
                age: differenceInYears(new Date(), values.dob),
                mobileNo: values.phoneNo,
                isMinorSetupComplete: false,
            })
        }
    )
    return { minorAccountDetailsForm, handleMinorDetailsSubmit }
}
