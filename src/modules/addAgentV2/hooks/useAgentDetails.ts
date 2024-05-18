import { yupResolver } from '@hookform/resolvers/yup'
import { useCallback, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import {
    useCountryContext,
    useGlobalContext,
    useLoginStore,
} from 'src/providers'
import { useAddAgentContext } from 'src/providers/addAgent'
import {
    ESmokingStatus,
    LabelWithValue,
    Nullable,
    TAddDetailFormSchema,
    addDetailSchema,
} from 'src/utilities'
import { TaxStatusMastersToUse } from 'src/utilities/masters'

export interface IAddAgent {
    title: string
    firstName: string
    lastName: string
    middleName: string
    fullName: string
    emailId: Nullable<string>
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
    emailBelongsTo: Nullable<string>
    parentCustomer: Nullable<string>
    parentRelationship: Nullable<string>
    countryOfResidence: Nullable<string>
    customerId?: string
    addedUpdatedBy?: string
}

interface IAddressesProps {
    customerId: string
    isCommunicationAddSame: boolean
    customerAddresses: {
        addressType?: string
        addressLine1?: string
        addressLine2?: string
        addressLine3?: string
        addressLine4?: string
        addressLine5?: string
        cityName?: string
        stateName?: string
        pinCode?: string
        status?: boolean
        countryName?: string
    }[]
}

export const SmokingStatusOption: Array<LabelWithValue<ESmokingStatus>> = [
    {
        label: 'Non-smoker',
        value: ESmokingStatus.nonSmoker,
    },
    {
        label: 'Smoker',
        value: ESmokingStatus.smoker,
    },
]

export const useAgentDetails = () => {
    const { dialCode } = useCountryContext()

    const {
        setActiveStep,
        AgentData,
        updateErrorMessage,
        setIsAddAgentOpen,
        setAgentData,
        setForwardAction,
    } = useAddAgentContext()
    const { confirmBeforeAction } = useGlobalContext()
    const { loggedInData: userLoggedInData } = useLoginStore()

    const agentDetailsForm = useForm<TAddDetailFormSchema>({
        resolver: yupResolver(addDetailSchema),
        defaultValues: {
            occupation: AgentData?.occupation ?? '',
            mobileNo: AgentData?.mobileNo?.toString() ?? '',
            phoneNoBelongsTo: AgentData?.phoneNoBelongsTo ?? '',
            emailId: AgentData?.emailId ?? '',
            emailBelongsTo: AgentData?.emailBelongsTo ?? '',
            taxStatus: AgentData?.taxStatus ?? TaxStatusMastersToUse[0].value, // Individual Status by default
            smokingStatus:
                AgentData?.smokingStatus === true
                    ? ESmokingStatus.smoker
                    : ESmokingStatus.nonSmoker ?? '',
        },
    })
    const [searchParams, setSearchParams] = useSearchParams()
    const custId = searchParams.get('id') ?? undefined

    const onUserDetailsSubmit = useCallback(
        (action: 'exit' | 'next') =>
            agentDetailsForm.handleSubmit((values) => {
                if (!AgentData) return

                const nameArray = [
                    AgentData?.firstName,
                    AgentData?.middleName,
                    AgentData?.lastName,
                ]
                const friendlyNameArray = nameArray.filter((name) => !!name)
                const fullName = friendlyNameArray.join(' ')
            })(),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [AgentData, agentDetailsForm, custId, dialCode]
    )

    const onSaveAndExit = async () => {
        const isValid = await agentDetailsForm.trigger()
        if (!isValid) {
            return confirmBeforeAction(
                () => {
                    setIsAddAgentOpen(false)
                },
                {
                    title: 'Save and Exit?',
                    description:
                        'You have not filled valid details. Your details will not be saved if details are invalid?',
                    confirmText: 'Save and Exit',
                    cancelText: 'Cancel',
                    buttonProps: {
                        confirmation: {
                            variant: 'contained',
                            color: 'error',
                        },
                        cancel: {
                            variant: 'outlined',
                        },
                    },
                    typographyProps: {
                        title: {
                            variant: 'h4',
                        },
                        description: {
                            variant: 'body1',
                        },
                    },
                }
            )
        }
        onUserDetailsSubmit('exit')
    }
    useEffect(() => {
        setForwardAction({
            callback: (action?: 'exit' | 'next') => onUserDetailsSubmit('next'),
        })

        return () => {
            setForwardAction({
                callback: () => {},
            })
        }
    }, [onUserDetailsSubmit, setForwardAction])

    return { agentDetailsForm, onUserDetailsSubmit, onSaveAndExit }
}
