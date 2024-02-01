import { SetStateAction, useCallback, useMemo, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { useNavigate } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { EFundSetupSteps, useLoginStore } from 'src/providers'
import {
    IActivityDetails,
    IComments,
    ICustomerAllDetails,
    IPostComment,
    Nullable,
    TakeActionMasters,
    makeBase64,
} from 'src/utilities'

export interface IDocFormat {
    image: string
    name: string
}
export const useActivityDetails = ({
    activity,
    handleClose,
    setIsAddCommentOpen,
    docs,
    setDocs,
}: {
    activity?: Nullable<IActivityDetails>
    handleClose: () => void
    setIsAddCommentOpen: React.Dispatch<SetStateAction<boolean>>
    docs: Nullable<IDocFormat[]>
    setDocs: React.Dispatch<SetStateAction<Nullable<IDocFormat[]>>>
}) => {
    const { userLoggedInData } = useLoginStore()
    const userId = userLoggedInData?.userid
    const [customerData, setCustomerData] =
        useState<Nullable<ICustomerAllDetails>>(null)
    const [activityComments, setActivityComments] =
        useState<Nullable<IComments[]>>(null)
    const [commentText, setCommentText] = useState('')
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

    const getComments = useQuery(
        ['getActivityComments', activity],
        () =>
            authAxios.get(
                getApiUrl('getActivityComments', {
                    activityId: activity?.id ?? '',
                })
            ),
        {
            enabled: !!activity?.id,
            onSuccess: (res) => {
                const resData: IComments[] = res?.data?.response
                const sortedData = resData?.sort(
                    (c1, c2) =>
                        new Date(c2.createdOn).getTime() -
                        new Date(c1.createdOn).getTime()
                )
                setActivityComments(sortedData)
            },
        }
    )

    const postComment = useMutation(
        ['pushActivityComment'],
        (data: IPostComment) =>
            authAxios.post(getApiUrl('pushActivityComment'), data),
        {
            onSuccess: (res) => {
                const resData = res?.data?.response
                setActivityComments(resData)
                getComments.refetch()
                setCommentText('')
                setIsAddCommentOpen(false)
                setDocs(null)
            },
        }
    )

    const handleDocs = useCallback(
        ({ imgList }: { imgList: FileList }) => {
            const uploaded = Array.from(imgList).map(async (file) => {
                const toBeConvertedFile = file
                const base64File = await makeBase64(toBeConvertedFile)
                return { image: base64File, name: file.name }
            })
            Promise.all(uploaded).then((res) => {
                setDocs(res)
            })
        },
        [setDocs]
    )

    const postActivityComment = () => {
        postComment.mutate({
            comments: commentText,
            activityScheduleId: activity?.id ?? '',
            createdBy: userId ?? '',
            lstdocument: docs?.map((doc) => ({
                docfile: doc.image.slice(doc.image.indexOf(',') + 1),
                docname: doc.name,
                contentyype: doc.image.substring(
                    doc.image.indexOf('data:') + 5,
                    doc.image.indexOf(';')
                ),
            })),
        })
    }

    // MASTERS FOR TAKE ACTION BUTTON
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
                        navigate(`/${activity?.uniqueID}/recommendations`)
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
    return {
        takeActionMasters,
        customerData,
        getCustomer,
        commentText,
        setCommentText,
        postActivityComment,
        activityComments,
        getComments,
        handleDocs,
        postComment,
    }
}
