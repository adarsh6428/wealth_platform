import { useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import useRazorpay from 'react-razorpay'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useCustomerStore } from 'src/modules/addClient/hooks'
import {
    IOptions,
    IQuotationDetailList,
    IQuotationDetails,
    ISaveApplication,
    ISavePayment,
    Nullable,
} from 'src/utilities'
import { useLifeInsuranceQuotationContext } from '../context'

export const usePoliciesPayment = () => {
    // const { quotationId } = useCustomerStore()
    const { insuranceType, quotationId } = useParams()
    const { setPaymentStatus } = useCustomerStore()
    const { generatedBI } = useLifeInsuranceQuotationContext()
    const [quotationDetailsList, setQuotationDetailsList] =
        useState<IQuotationDetailList | null>(null)
    const [Razorpay] = useRazorpay()
    // const amount = quotationDetailsList?.grosspremium ?? 1234 * 100
    const amount = Math.round(quotationDetailsList?.netpremium ?? 0) * 100

    // const UniqueID = quotationDetailsList?.productid ?? '123456789'
    const [openPaymentDialog, setOpenPaymentDialog] = useState(false)
    const [openPaymenSuccessDialog, setOpenPaymenSuccessDialog] =
        useState(false)
    const [openMotorPaymenSuccessDialog, setOpenMotorPaymenSuccessDialog] =
        useState(false)
    const [openHealthPaymenSuccessDialog, setOpenHealthPaymenSuccessDialog] =
        useState(false)
    const [productValuePairs, setProductValuePairs] = useState()
    const [searchParams] = useSearchParams()
    const isProposalFormSubmitted = searchParams.get('isProposalFormSubmitted')
    const [proposalUniqueId, setproposalUniqueId] = useState<
        Nullable<string> | undefined
    >(null)
    const navigate = useNavigate()
    const { customerId, policyId } = useParams()

    const getQuotationDetails = useQuery(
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
    const getProposalUniqueId = useQuery(
        ['postSaveApplication', quotationId],
        () =>
            authAxios.post(
                getApiUrl('postSaveApplication', {
                    quotationId: quotationId ?? generatedBI?.quotationId ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const response = res.data?.response as ISaveApplication[]
                const proposalId = response?.find(
                    ({ proposaluniqueid }) => !!proposaluniqueid
                )?.proposaluniqueid
                setproposalUniqueId(proposalId)
            },
            enabled: !!quotationId,
        }
    )

    // const getAllProductValuesByProposalUniqueid = useQuery(
    //     ['getAllProductValuesByProposalUniqueid', proposalUniqueId],
    //     () =>
    //         authAxios.post(
    //             getApiUrl('getAllProductValuesByProposalUniqueid', {
    //                 Proposaluniqueid: proposalUniqueId ?? '',
    //             })
    //         ),
    //     {
    //         onSuccess: (res) => {
    //             const response = res.data.response as IBIValuesByQuotaionId
    //             console.log(response)

    //             // const formattedResult = JSON.parse(
    //             //     response?.quotationdetailList?.[0]?.inputstring
    //             // ).reduce(
    //             //     (
    //             //         acc: Record<string, string>,
    //             //         { key, value }: { key: string; value: string }
    //             //     ) => {
    //             //         acc[key] = value
    //             //         return acc
    //             //     },
    //             //     {} as Record<string, string>
    //             // )
    //             // setProductValuePairs(formattedResult)
    //         },
    //         onError: (error) => console.error(error),
    //         enabled: !!proposalUniqueId,
    //     }
    // )

    const savePaymentDetails = useMutation(
        ['savePaymentDetails'],
        (data: ISavePayment) =>
            authAxios.post(getApiUrl('savePaymentDetails'), data),
        {
            onSuccess: (result) => {
                if (result.data.statusMsg === 'Success') {
                    if (insuranceType === 'life-insurance') {
                        if (isProposalFormSubmitted === 'true') {
                            setOpenPaymenSuccessDialog(true)
                        } else {
                            setOpenPaymentDialog(true)
                        }
                    }
                    if (insuranceType === 'motor-insurance') {
                        if (isProposalFormSubmitted === 'true') {
                            setOpenMotorPaymenSuccessDialog(true)
                        }
                        setOpenMotorPaymenSuccessDialog(true)
                    }
                    if (insuranceType === 'health-insurance') {
                        setOpenHealthPaymenSuccessDialog(true)
                    }
                    setPaymentStatus('paid')
                } else {
                    navigate(
                        `/${customerId}/${insuranceType}/${policyId}/${quotationId}/payment-fail`
                    )
                }
            },
            onError: (error) => {
                console.error('Error creating order:', error)
            },
        }
    )

    // razor pay code

    async function displayRazorpay() {
        try {
            const options: IOptions = {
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
                        proposaluniqueid: proposalUniqueId ?? '0',
                        requesttranid: response.razorpay_payment_id,
                        requesttranamt: 0,
                        responcetranid: response.razorpay_payment_id,
                        responcetranamt: 0,
                        responcetranstatus: 'SUCCESS',
                        paymentref: 'string',
                        paymentmode: 'RAZORPAY',
                    }

                    savePaymentDetails.mutate(data)
                },
                modal: {
                    ondismiss: () => {
                        // If the payment is dismissed or fails, navigate to failure screen
                        navigate(
                            `/${customerId}/life-insurance/${policyId}/${quotationId}/payment-fail`
                        )
                    },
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

            paymentObject.on('payment.failed', () => {
                navigate(
                    `/${customerId}/life-insurance/${policyId}/${quotationId}/payment-fail`
                )
            })

            paymentObject.open()
        } catch (error) {
            console.error('Payment API call failed', error)
        }
    }

    return {
        getQuotationDetails,
        quotationDetailsList,
        displayRazorpay,
        openPaymentDialog,
        setOpenPaymentDialog,
        openPaymenSuccessDialog,
        setOpenPaymenSuccessDialog,
        openMotorPaymenSuccessDialog,
        setOpenMotorPaymenSuccessDialog,
    }
}
