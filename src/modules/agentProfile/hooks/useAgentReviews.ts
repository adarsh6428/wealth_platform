import { yupResolver } from '@hookform/resolvers/yup'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { ITokenDetails, Nullable, yup } from 'src/utilities'

export const useAgentReviews = () => {
    const [transactionDetails, setTransactionDetails] =
        useState<Nullable<IAgentData>>()
    const [searchParams] = useSearchParams()
    const proposalUniqueId = searchParams.get('Propuniqueid')
    const { customerId } = useParams()
    const [openSuccessDialog, setOpenSuccessDialog] = useState(false)
    const [tokenDetails, setTokenDetails] =
        useState<Nullable<ITokenDetails>>(null)

    interface ISaveReviewLogData {
        rating: string
        reviewtext: string | undefined
        idvalue: string
        reviewfor: string
        userid: string
    }
    interface IAgentData {
        productLOB: string
        productName: string
        userId: string
        userName: string
    }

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

    const handleSubmitReview = agentReviewForm.handleSubmit(
        (data) => {
            // console.log(values)
            saveReviewLogData?.mutate({
                rating: data.starRating.toString() ?? '',
                reviewtext: data.remark ?? '',
                idvalue: customerId ?? '',
                reviewfor: 'CUSTOMER',
                userid: transactionDetails?.userId ?? '',
            })
        },
        (err) => console.error(err)
    )

    return {
        transactionDetails,
        handleSubmitReview,
        agentReviewForm,
        openSuccessDialog,
    }
}
