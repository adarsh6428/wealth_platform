import { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useNavigate } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { EFundSetupSteps } from 'src/providers'
import {
    IActivityDetails,
    ICustomerAllDetails,
    Nullable,
    TakeActionMasters,
} from 'src/utilities'

export const useActivityDetails = ({
    activity,
    handleClose,
}: {
    activity: Nullable<IActivityDetails>
    handleClose: () => void
}) => {
    const [customerData, setCustomerData] =
        useState<Nullable<ICustomerAllDetails>>(null)
    const navigate = useNavigate()
    const getCustomer = useQuery(
        ['getCustomerAllDetails', activity?.uniqueID],
        () =>
            authAxios.get(
                getApiUrl('getCustomerAllDetails', {
                    customerId: activity?.uniqueID ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const resData = res?.data?.response
                setCustomerData(resData)
            },
            onError: (err) => console.log(err),
            enabled:
                !!activity?.uniqueID &&
                activity?.activityName === 'BIRTHDAY_GREETINGS',
        }
    )
    const { takeActionMasters } = useMemo(() => {
        const takeActionMasters: TakeActionMasters = {
            NEW_LEADS_ASSIGNED: [
                {
                    label: 'Redirect to Link',
                    action: () => navigate(`/${activity?.uniqueID}/profile`),
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            PITCH_PRODUCT: [
                {
                    label: 'Redirect to Link',
                    action: () => {
                        navigate('/')
                        handleClose()
                    },
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            RETAKE_FNA_GOAL: [
                {
                    label: 'Redirect to Link',
                    action: () => navigate(`/${activity?.uniqueID}/fna`),
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            COLLECT_PAYMENT: [
                {
                    label: 'Redirect to Link',
                    action: () => {
                        navigate('/')
                        handleClose()
                    },
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            COLLECT_FAILED_PAYMENT: [
                {
                    label: 'Redirect to Link',
                    action: () => {
                        navigate('/')
                        handleClose()
                    },
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            CLIENT_REGISTRATION_FAILED: [
                {
                    label: 'Redirect to Link',
                    action: () =>
                        navigate(
                            `/${activity?.uniqueID}/mutual-funds/setupForm?bseId=${activity?.otherKeyID}`
                        ),
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            REGISTER_MANDATE: [
                {
                    label: 'Redirect to Link',
                    action: () =>
                        navigate(
                            `/${activity?.uniqueID}/mutual-funds/setupForm?bseId=${activity?.otherKeyID}&activeStep=${EFundSetupSteps.mandateRegistration}`
                        ),
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            MANDATE_REGISTRATION_FAILED: [
                {
                    label: 'Redirect to Link',
                    action: () =>
                        navigate(
                            `/${activity?.uniqueID}/mutual-funds/setupForm?bseId=${activity?.otherKeyID}&activeStep=${EFundSetupSteps.mandateRegistration}`
                        ),
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            MUTUAL_FUND_TRANSACTION_FAILED: [
                {
                    label: 'Redirect to Link',
                    action: () =>
                        navigate(
                            `/${activity?.uniqueID}/mutual-funds/setupForm?bseId=${activity?.otherKeyID}`
                        ),
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            UPSELL_CROSS_SELL: [
                {
                    label: 'Redirect to Link',
                    action: () => navigate(`/sell`),
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            COMPLETE_APPLICATION: [
                {
                    label: 'Redirect to Link',
                    action: () => {
                        navigate('/')
                        handleClose()
                    },
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            RENEWAL_PAYMENT_COLLECTION: [
                {
                    label: 'Redirect to Link',
                    action: () => {
                        navigate('/')
                        handleClose()
                    },
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            RENEWAL_PAYMENT_NOTICE: [
                {
                    label: 'Redirect to Link',
                    action: () => {
                        navigate('/')
                        handleClose()
                    },
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            BIRTHDAY_GREETINGS: [
                {
                    label: 'Send Birthday Greetings',
                    action: () => console.log('greeted'),
                },
                {
                    label: 'Send Whatsapp message',
                    action: () => console.log('greeted'),
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            ANNIVERSARY_WISHESH: [
                {
                    label: 'Send ANNIVERSARY Greetings',
                    action: () => console.log('greeted'),
                },
                {
                    label: 'Send Whatsapp message',
                    action: () => console.log('greeted'),
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            MARRIAGE_WISHESH: [
                {
                    label: 'Send MARRIAGE Greetings',
                    action: () => console.log('greeted'),
                },
                {
                    label: 'Send Whatsapp message',
                    action: () => console.log('greeted'),
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            GENERAL_CATCH_UP: [
                {
                    label: 'Redirect to Link',
                    action: () => {
                        navigate('/')
                        handleClose()
                    },
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            REGULATORY_TRAINING: [
                {
                    label: 'Redirect to Link',
                    action: () => {
                        navigate('/')
                        handleClose()
                    },
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            CERTIFICATION_RENEWAL: [
                {
                    label: 'Redirect to Link',
                    action: () => {
                        navigate('/')
                        handleClose()
                    },
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            PRODUCT_TRAINING: [
                {
                    label: 'Redirect to Link',
                    action: () => {
                        navigate('/')
                        handleClose()
                    },
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            SKILL_DEVELOPMENT: [
                {
                    label: 'Redirect to Link',
                    action: () => {
                        navigate('/')
                        handleClose()
                    },
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            ADDITIONAL_INVESTMENT: [
                {
                    label: 'Redirect to Link',
                    action: () => {
                        navigate('/')
                        handleClose()
                    },
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            NFO: [
                {
                    label: 'Redirect to Link',
                    action: () => {
                        navigate('/')
                        handleClose()
                    },
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            APPROVE_MF_TRADE: [
                {
                    label: 'Redirect to Link',
                    action: () => {
                        navigate('/')
                        handleClose()
                    },
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            RENEWAL_OF_SIP: [
                {
                    label: 'Redirect to Link',
                    action: () => {
                        navigate('/')
                        handleClose()
                    },
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
            COMPLETE_FNA_GOAL: [
                {
                    label: 'Redirect to Link',
                    action: () => navigate(`/${activity?.uniqueID}/fna`),
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        handleClose()
                    },
                },
            ],
        }
        return { takeActionMasters }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activity?.uniqueID])
    return { takeActionMasters, customerData, getCustomer }
}
