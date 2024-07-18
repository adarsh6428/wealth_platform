import { yupResolver } from '@hookform/resolvers/yup'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    IAgentData,
    ISaveReviewLogData,
    ITokenDetails,
    Nullable,
    yup,
} from 'src/utilities'

export const useAgentReviews = () => {
    const [transactionDetails, setTransactionDetails] =
        useState<Nullable<IAgentData>>()
    const [searchParams] = useSearchParams()
    const proposalUniqueId = searchParams.get('Propuniqueid')
    const { customerId } = useParams()
    const [openSuccessDialog, setOpenSuccessDialog] = useState(false)
    const [isReviewGivenByCustomer, setIsReviewGivenByCustomer] =
        useState(false)
    const [errorMessage, setErrorMessage] = useState('')
    const [tokenDetails, setTokenDetails] =
        useState<Nullable<ITokenDetails>>(null)

    const agentReviewForm = useForm({
        mode: 'all',
        // defaultValues:{},
        resolver: yupResolver(
            yup.object({
                starRating: yup
                    .number()
                    .required('Rating is required')
                    .min(1, 'select star'),
                remark: yup.string(),
            })
        ),
    })

    const getToken = useQuery(
        ['getTokenCustomer', customerId],
        () =>
            authAxios.get(
                getApiUrl('getTokenCustomer', {
                    userId: customerId ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const response = res.data?.response as ITokenDetails
                setTokenDetails(response)
            },
            enabled: !!customerId,
        }
    )

    const getTransactionDetails = useQuery(
        ['getTransactionDetails'],
        () =>
            authAxios.get(
                getApiUrl('getTransactionDetails', {
                    Proposaluniqueid: proposalUniqueId ?? '',
                }),
                {
                    ...(tokenDetails && {
                        headers: {
                            Authorization: `Bearer ${tokenDetails?.accessToken}`,
                        },
                    }),
                }
            ),
        {
            onSuccess: (res) => {
                const resData = res.data.response
                setTransactionDetails(resData)
            },
            enabled: !!proposalUniqueId && !!tokenDetails,
        }
    )

    const saveReviewLogData = useMutation(
        ['saveReviewLog'],
        (values: ISaveReviewLogData) =>
            authAxios.post(getApiUrl('saveReviewLog'), values, {
                ...(tokenDetails && {
                    headers: {
                        Authorization: `Bearer ${tokenDetails?.accessToken}`,
                    },
                }),
            }),
        {
            onSuccess: () => {
                setOpenSuccessDialog(true)
            },
            // onError: () => {
            // },
        }
    )

    const isReviewGiven = useQuery(
        ['isReviewGiven'],
        () =>
            authAxios.get(
                getApiUrl('isReviewGiven', {
                    proposalUniqueId: proposalUniqueId ?? '',
                }),
                {
                    ...(tokenDetails && {
                        headers: {
                            Authorization: `Bearer ${tokenDetails?.accessToken}`,
                        },
                    }),
                }
            ),
        {
            onSuccess: (res) => {
                const resData = res.data.response
                setIsReviewGivenByCustomer(resData)
            },
            enabled: !!proposalUniqueId && !!tokenDetails,
        }
    )

    const handleSubmitReview = agentReviewForm.handleSubmit(
        (data) => {
            if (!isReviewGivenByCustomer) {
                saveReviewLogData?.mutate({
                    rating: data?.starRating.toString() ?? '',
                    reviewtext: data?.remark ?? '',
                    idvalue: customerId ?? '',
                    reviewfor: 'CUSTOMER',
                    userid: transactionDetails?.userId ?? '',
                    proposaluniqueid: proposalUniqueId ?? '',
                })
            } else {
                // toast.error('You have already given review for this proposal')
                setErrorMessage(
                    'You have already given review for this proposal'
                )
            }
        },
        (err) => console.error(err)
    )

    return {
        transactionDetails,
        handleSubmitReview,
        agentReviewForm,
        openSuccessDialog,
        errorMessage,
    }
}
