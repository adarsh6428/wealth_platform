import { useMemo, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import useRazorpay, { RazorpayOptions } from 'react-razorpay'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useUpdateJourneyStatus } from 'src/modules/lifeInsurance/hooks/useUpdateJourneyStatus'
import { useLoginStore } from 'src/providers/authUserLogin'
import {
    IQuotationDetailList,
    IQuotationDetails,
    ISavePayment,
} from 'src/utilities'

export const usePoliciesPayment = () => {
    const { customerId, productId, insuranceType, quotationId } = useParams()
    const updateJourneyStatusMutation = useUpdateJourneyStatus()
    const [quotationDetailsList, setQuotationDetailsList] =
        useState<IQuotationDetailList | null>(null)
    const [Razorpay] = useRazorpay()
    const amount = Math.round(quotationDetailsList?.grosspremium ?? 0) * 100

    const { loggedInData: userLoggedInData } = useLoginStore()
    const userId = userLoggedInData?.userid

    const [productValuePairs, setProductValuePairs] = useState<
        Array<{ Key: string; Value: string }>
    >([])
    const [searchParams, setSearchParams] = useSearchParams()
    const { proposalId } = useParams()
    const isPFSubmitted = searchParams.get('isPFSubmitted')
    const isPaying = searchParams.get('isPaying')
    const isPayedVia = searchParams.get('isPayedVia')

    const navigate = useNavigate()

    useQuery(
        ['quotationdetails', quotationId],
        () =>
            authAxios.get(
                getApiUrl('getAllBIValuesByQuotationId', {
                    quotationId: quotationId ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const response = res.data.response as IQuotationDetails
                const formattedResult = response
                    ?.quotationdetailList?.[0] as IQuotationDetailList
                setQuotationDetailsList(formattedResult)
            },
            onError: (error) => console.error(error),
            enabled: !!quotationId,
        }
    )

    const savePaymentDetails = useMutation(
        ['savePaymentDetails'],
        (data: ISavePayment) =>
            authAxios.post(getApiUrl('savePaymentDetails'), data),
        {
            onSuccess: (result) => {
                if (result.data.statusMsg === 'Success') {
                    searchParams.delete('isPaying')
                    updateJourneyStatusMutation.mutate({
                        proposalUniqueId: proposalId ?? 'proposalUniqueId',
                        stage: 'PYMT',
                        status: 'CMPL',
                    })

                    searchParams.set('isPaymentDone', 'true')
                    if (searchParams.get('isPFSubmitted') === 'true') {
                        searchParams.set('isPayedVia', 'later')
                    }
                    setSearchParams(searchParams)
                } else {
                    navigate(
                        `/${customerId}/${insuranceType}/${productId}/${quotationId}/payment-fail/${proposalId}`
                    )
                }
            },
            onError: (error) => {
                console.error('Error creating order:', error)
            },
        }
    )

    useQuery(
        ['getAllProductValuesByProposalUniqueId'],
        () =>
            authAxios.get(
                getApiUrl('getAllProductValuesByProposalUniqueId', {
                    proposalUniqueId: String(proposalId),
                })
            ),
        {
            onSuccess: (res) => {
                const outputString: string = res.data.response?.outputstring
                const outputData = JSON.parse(outputString)
                setProductValuePairs(outputData)
                searchParams.set('paymentId', res.data.response?.paymentid)
                setSearchParams(searchParams)
            },
            onError: (error) => console.error(error),
            enabled:
                !!proposalId && searchParams.get('isPaymentDone') === 'true',
        }
    )

    // razor pay code

    async function displayRazorpay() {
        try {
            const options: RazorpayOptions = {
                key: 'rzp_test_VQNG64JidAlK8G', // Enter the Key ID generated from the Dashboard
                // key_secret: 'JuLQkhFfm6MTGpe2Cmee1ByX',
                amount: Math.min(amount, 4980000)?.toString(),
                // amount: '5000',
                currency: 'INR',
                name: 'Wealth Right',
                description: 'Test Transaction',
                image: '/assets/images/logo.svg ',
                // order_id: 'order_9A33XWu170gUtm',
                order_id: '',
                async handler(response: {
                    razorpay_payment_id: string
                    razorpay_order_id: string
                    razorpay_signature: string
                }) {
                    const data = {
                        // orderCreationId: orderId,
                        // razorpayPaymentId: response.razorpay_payment_id,
                        // razorpayOrderId: response.razorpay_orderId,
                        // razorpaySignature: response.razorpay_signature,
                        proposaluniqueid: proposalId ?? '0',
                        requesttranid: response.razorpay_payment_id,
                        requesttranamt: 0,
                        responcetranid: response.razorpay_payment_id,
                        responcetranamt: 0,
                        responcetranstatus: 'SUCCESS',
                        paymentref: 'string',
                        paymentmode: 'RAZORPAY',
                        createdby: userId ?? '',
                    }

                    savePaymentDetails.mutate(data)
                },
                modal: {
                    // ondismiss: () => {
                    //     // If the payment is dismissed or fails, navigate to failure screen
                    //     navigate(
                    //         `/${customerId}/${insuranceType}/${productId}/${quotationId}/payment-fail/${proposalId}`
                    //     )
                    // },
                },
                prefill: {
                    name: 'test',
                    email: 'test@example.com',
                    contact: '9999999999',
                },
                notes: {
                    address: 'orion business park thane office',
                },
                // timeout: 100,
                theme: {
                    color: '#1A2A30',
                    backdrop_color: '#3d3c3c',
                },
                retry: {
                    enabled: false,
                    // max_count: true,
                },
            }
            const paymentObject = new Razorpay(options)

            paymentObject.on(
                'payment.failed',
                (response: {
                    razorpay_payment_id: string
                    razorpay_order_id: string
                    razorpay_signature: string
                }) => {
                    const data = {
                        proposaluniqueid: proposalId ?? '0',
                        requesttranid: response.razorpay_payment_id,
                        requesttranamt: 0,
                        responcetranid: response.razorpay_payment_id,
                        responcetranamt: 0,
                        responcetranstatus: 'FAILED',
                        paymentref: 'string',
                        paymentmode: 'RAZORPAY',
                        createdby: userId ?? '',
                    }

                    savePaymentDetails.mutate(data, {
                        onSuccess: () => {
                            const params = new URLSearchParams({
                                ...(isPFSubmitted && { isPFSubmitted }),
                                ...(isPaying && { isPaying }),
                            })
                            navigate(
                                `/${customerId}/${insuranceType}/${productId}/${quotationId}/payment-fail/${proposalId}?${params.toString()}`
                            )
                        },
                    })
                }
            )

            paymentObject.open()
        } catch (error) {
            console.error('Payment API call failed', error)
        }
    }

    const quotationDataOutputStringObj: Record<string, string> = useMemo(() => {
        if (insuranceType === 'motor-insurance')
            return JSON.parse(quotationDetailsList?.outputstring ?? '{}') ?? {}
        return (
            JSON.parse(quotationDetailsList?.outputstring ?? '[]') as Array<{
                Key: string
                Value: string
            }>
        )?.reduce(
            (acc, { Key, Value }) => {
                acc[Key] = Value
                return acc
            },
            {} as Record<string, string>
        )
    }, [insuranceType, quotationDetailsList?.outputstring])

    return {
        quotationDetailsList,
        displayRazorpay,
        productValuePairs,
        quotationDataOutputStringObj,
    }
}
