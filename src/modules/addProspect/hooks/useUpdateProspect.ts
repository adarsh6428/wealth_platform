import { yupResolver } from '@hookform/resolvers/yup'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    useAddClientContext,
    useCustomerContext,
    useLoginStore,
} from 'src/providers'
import { Nullable, yup } from 'src/utilities'

export const useUpdateProspect = () => {
    const { customerId } = useParams()
    const { customerData } = useCustomerContext()
    const navigate = useNavigate()

    const [isInterested, setIsInterested] = useState<boolean>(true)
    const [tabValue, setTabValue] = useState<string>('1')
    const [isParkForLaterOpen, setIsParkForLaterOpen] = useState<boolean>(false)
    const [isDateTimeSaved, setIsDateTimeSaved] = useState<boolean>(false)

    const { userLoggedInData } = useLoginStore()
    const { setIsAddClientOpen } = useAddClientContext()

    const handleTabChange = (event: React.SyntheticEvent, newValue: string) => {
        setTabValue(newValue)
    }

    const handleSaveDateTime = () => setIsDateTimeSaved((p) => !p)
    const handleIsParkForLater = () => setIsParkForLaterOpen((p) => !p)

    const parkLaterForm = useForm({
        defaultValues: {
            date: '',
        },
        resolver: yupResolver(
            yup.object().shape({
                date: yup.string().required(),
            })
        ),
    })

    const prospectInputForm = useForm({
        defaultValues: {
            gaugeInterest: '',
            ReasonNotInterested: null,
            additionalComment: null,
            ReasonUnableToReach: null,
            detailedDiscussions: null,
            ReasonCancelledDetailedDiscussion: null,
            DateScheduledDetailedDiscussion: null,
            TimeScheduledDetailedDiscussion: null,
        },
        resolver: yupResolver(
            yup.object().shape({
                gaugeInterest: yup
                    .string()
                    .required('Select Called Gauge Interest'),
                ReasonNotInterested: yup
                    .string()
                    .notRequired()
                    .nullable()
                    .when('gaugeInterest', {
                        is: (value: string) => value === 'NINT',
                        then: (schema) =>
                            schema.required(
                                'Select reason for Unable to Reach'
                            ),
                    }),
                additionalComment: yup.string().notRequired().nullable(),

                ReasonUnableToReach: yup
                    .string()
                    .notRequired()
                    .nullable()
                    .when('gaugeInterest', {
                        is: (value: string) => value === 'UNTR',
                        then: (schema) =>
                            schema.required(
                                'Select reason for Unable to Reach'
                            ),
                    }),
                detailedDiscussions: yup
                    .string()
                    .notRequired()
                    .nullable()
                    .when('gaugeInterest', {
                        is: (value: string) => value === 'INST',
                        then: (schema) =>
                            schema.required('Select Detailed Discussion'),
                    }),

                ReasonCancelledDetailedDiscussion: yup
                    .string()
                    .notRequired()
                    .nullable()
                    .when(['detailedDiscussions', 'gaugeInterest'], {
                        is: (
                            detailedDiscussions: string,
                            gaugeInterest: string
                        ) =>
                            gaugeInterest === 'INST' &&
                            detailedDiscussions === 'CANC',
                        then: (schema) => schema.required('Select Reason'),
                    }),

                DateScheduledDetailedDiscussion: yup
                    .string()
                    .notRequired()
                    .nullable()
                    .when(['detailedDiscussions', 'gaugeInterest'], {
                        is: (
                            detailedDiscussions: string,
                            gaugeInterest: string
                        ) =>
                            gaugeInterest === 'INST' &&
                            detailedDiscussions === 'MSCH',
                        then: (schema) =>
                            schema.required('Select Discussion Date'),
                    }),
                TimeScheduledDetailedDiscussion: yup
                    .string()
                    .notRequired()
                    .nullable()
                    .when(['detailedDiscussions', 'gaugeInterest'], {
                        is: (
                            detailedDiscussions: string,
                            gaugeInterest: string
                        ) =>
                            gaugeInterest === 'INST' &&
                            detailedDiscussions === 'MSCH',
                        then: (schema) =>
                            schema.required('Select Discussion Time'),
                    }),
            })
        ),
    })

    const handleParkLaterSubmit = parkLaterForm.handleSubmit((values) => {
        saveProspectStatusLog.mutate(
            {
                customerid: customerId ?? '',
                statuscode: 'PARL',
                statusreason: '',
                statusremark: '',
                addedby: `${userLoggedInData?.userid}`,
                nextactivitydate: new Date(values.date).toISOString(),
            },
            {
                onSuccess: () => {
                    navigate(-1)
                },
            }
        )
    })

    const handleProspectInputForm = prospectInputForm.handleSubmit((values) => {
        const dateParts = values.DateScheduledDetailedDiscussion?.split(' ')
        const year = dateParts?.[3] ?? ''
        const month = (
            new Date(Date.parse(`${dateParts?.[1] ?? ''} 1, 2000`)).getMonth() +
            1
        )
            .toString()
            .padStart(2, '0')
        const day = dateParts?.[2] ?? ''

        const timeParts = values.TimeScheduledDetailedDiscussion?.split(' ')
        const time = timeParts?.[4]

        saveProspectStatusLog.mutate(
            {
                customerid: customerId ?? '',
                statuscode:
                    values.gaugeInterest === 'NINT'
                        ? 'NINT'
                        : values.detailedDiscussions ?? values.gaugeInterest,
                statusreason:
                    values.ReasonNotInterested ??
                    values.ReasonUnableToReach ??
                    values.ReasonCancelledDetailedDiscussion ??
                    '',
                statusremark: values.additionalComment ?? '',
                addedby: `${userLoggedInData?.userid}`,
                nextactivitydate:
                    values.detailedDiscussions === 'MSCH' &&
                    values.gaugeInterest === 'INST'
                        ? `${year}-${month}-${day}T${time}.000Z`
                        : null,
            },
            {
                onSuccess: () => {
                    navigate(-1)
                },
            }
        )
    })

    interface ISaveProspectStatus {
        customerid: string
        statuscode: string
        statusremark: string
        addedby: string
        statusreason: string
        nextactivitydate: Nullable<string>
    }

    const saveProspectStatusLog = useMutation(
        ['updateCustomerActionStatus'],
        (values: ISaveProspectStatus) =>
            authAxios.post(getApiUrl('updateCustomerActionStatus'), values)
    )

    // const { form } = useAddKyc()
    const [searchParams, setSearchParams] = useSearchParams()

    const handleSaveProspectAsClient = prospectInputForm.handleSubmit(
        (values) => {
            saveProspectStatusLog.mutate(
                {
                    customerid: customerId ?? '',
                    statuscode:
                        values.detailedDiscussions ?? values.gaugeInterest,
                    statusreason: '',
                    statusremark: values.additionalComment ?? '',
                    addedby: `${userLoggedInData?.userid}`,
                    nextactivitydate: null,
                },
                {
                    onSuccess: () => {
                        navigate(-1)
                        searchParams.set(
                            'aadharNumb',
                            customerData?.aadharNumber ?? ''
                        )
                        searchParams.set(
                            'panNumb',
                            customerData?.panNumber ?? ''
                        )
                        setSearchParams(searchParams)
                        setIsAddClientOpen(true)
                    },
                }
            )
        }
    )

    return {
        isParkForLaterOpen,
        handleIsParkForLater,
        isInterested,
        setIsInterested,
        tabValue,
        handleTabChange,
        prospectInputForm,
        isDateTimeSaved,
        handleSaveDateTime,
        handleProspectInputForm,
        parkLaterForm,
        handleParkLaterSubmit,
        handleSaveProspectAsClient,
        saveProspectStatusLog,
    }
}
