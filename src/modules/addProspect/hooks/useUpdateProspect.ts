import { yupResolver } from '@hookform/resolvers/yup'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useCustomerStore } from 'src/modules/addClient/hooks'
import {
    EAddClientSteps,
    useAddClientContext,
    useCustomerContext,
    useLoginStore,
} from 'src/providers'
import { Nullable, yup } from 'src/utilities'
import { detailProspectShortName } from '../addProspect.constants'

interface ISaveProspectStatus {
    customerid: string
    statuscode: string
    statusremark: string
    addedby: string
    statusreason: string
    nextactivitydate: Nullable<string>
}

interface IActivityDetailsFetch {
    activityreason: string
    activityremark: string
    activitystatus: string
    nextactivitydate: string
}

export const useUpdateProspect = () => {
    const { customerId } = useParams()
    const { customerData } = useCustomerContext()
    const navigate = useNavigate()

    const [isInterested, setIsInterested] = useState<boolean>(true)
    const [tabValue, setTabValue] = useState<string>('1')
    const [isParkForLaterOpen, setIsParkForLaterOpen] = useState<boolean>(false)
    const [isDateTimeSaved, setIsDateTimeSaved] = useState<boolean>(false)
    const [searchParams, setSearchParams] = useSearchParams()
    const { setCustomerId, setAddClientStepStore } = useCustomerStore()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const { setIsAddClientOpen, setActiveStep } = useAddClientContext()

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
                    .date()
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
                    .date()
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

    const getDetailsForProspect = useQuery(
        ['GetCustomerDetailsByField', customerId],
        () =>
            authAxios.get(
                getApiUrl('getCustomerDetailsByField', {
                    customerId: customerId ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const resp = res.data.response as IActivityDetailsFetch

                if (
                    [
                        detailProspectShortName.cancelled,
                        detailProspectShortName.scheduled,
                    ].includes(resp.activitystatus)
                ) {
                    prospectInputForm.setValue(
                        'detailedDiscussions',
                        resp.activitystatus
                    )
                    prospectInputForm.setValue(
                        'gaugeInterest',
                        detailProspectShortName.interested
                    )
                    prospectInputForm.setValue(
                        'DateScheduledDetailedDiscussion',
                        new Date(resp.nextactivitydate.split('Z')[0])
                    )
                    prospectInputForm.setValue(
                        'TimeScheduledDetailedDiscussion',
                        new Date(resp.nextactivitydate.split('Z')[0])
                    )
                    setIsDateTimeSaved(true)
                } else {
                    prospectInputForm.setValue(
                        'gaugeInterest',
                        resp.activitystatus
                    )
                }

                if (
                    resp.activitystatus ===
                    detailProspectShortName.notInterested
                ) {
                    prospectInputForm.setValue(
                        'ReasonNotInterested',
                        resp.activityreason
                    )
                } else if (
                    resp.activitystatus ===
                    detailProspectShortName.unableToReach
                ) {
                    prospectInputForm.setValue(
                        'ReasonUnableToReach',
                        resp.activityreason
                    )
                } else if (
                    resp.activitystatus === detailProspectShortName.cancelled
                ) {
                    prospectInputForm.setValue(
                        'ReasonCancelledDetailedDiscussion',
                        resp.activityreason
                    )
                }

                prospectInputForm.setValue(
                    'additionalComment',
                    resp.activityremark
                )
            },
        }
    )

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
        const dateParts =
            values.DateScheduledDetailedDiscussion?.toString().split(' ')
        const year = dateParts?.[3] ?? ''
        const month = (
            new Date(Date.parse(`${dateParts?.[1] ?? ''} 1, 2000`)).getMonth() +
            1
        )
            .toString()
            .padStart(2, '0')
        const day = dateParts?.[2] ?? ''

        const timeParts =
            values.TimeScheduledDetailedDiscussion?.toString().split(' ')
        const time = timeParts?.[4]

        saveProspectStatusLog.mutate(
            {
                customerid: customerId ?? '',
                statuscode:
                    values.gaugeInterest === 'INST'
                        ? values.detailedDiscussions ?? values.gaugeInterest
                        : values.gaugeInterest ?? values.detailedDiscussions,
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

    const saveProspectStatusLog = useMutation(
        ['updateCustomerActionStatus'],
        (values: ISaveProspectStatus) =>
            authAxios.post(getApiUrl('updateCustomerActionStatus'), values)
    )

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
                        // searchParams.set(
                        //     'aadharNumb',
                        //     customerData?.aadharNumber ?? ''
                        // )
                        // searchParams.set(
                        //     'panNumb',
                        //     customerData?.panNumber ?? ''
                        // )
                        setCustomerId(customerId ?? '')
                        setAddClientStepStore(EAddClientSteps.personalDetails)
                        setActiveStep(EAddClientSteps.personalDetails)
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
