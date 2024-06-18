import { useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import useRazorpay from 'react-razorpay'
import { useNavigate, useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useCountryContext } from 'src/providers/country'
import {
    IOptions,
    IQuotationDetailList,
    IQuotationDetails,
    ISavePayment,
} from 'src/utilities'

export const usePoliciesPayment = () => {
    // const { quotationId } = useCustomerStore()
    const { quotationId } = useParams()
    const [quotationDetailsList, setQuotationDetailsList] =
        useState<IQuotationDetailList | null>(null)
    const [Razorpay] = useRazorpay()
    const { symbol, formatCurrency } = useCountryContext()
    // const amount = quotationDetailsList?.grosspremium ?? 1234 * 100
    const amount = Math.round(quotationDetailsList?.netpremium ?? 0) * 100

    const UniqueID = quotationDetailsList?.productid ?? '123456789'
    const [openPaymentDialog, setOpenPaymentDialog] = useState(false)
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

    const savePaymentDetails = useMutation(
        ['savePaymentDetails'],
        (data: ISavePayment) =>
            authAxios.post(getApiUrl('savePaymentDetails'), data),
        {
            onSuccess: (result) => {
                console.log(result)

                if (result.data.statusMsg === 'Success') {
                    setOpenPaymentDialog(true)
                } else {
                    navigate(
                        `/${customerId}/life-insurance/${policyId}/${quotationId}/payment-fail`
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
        // creating a new order
        // const result = await axios.post(
        //     'https://dev.nvest.in:45687/payment/orders'
        // )

        // if (!result) {
        //     alert('Server error. Are you online?')
        //     return
        // }

        // Getting the order details back
        // const { amount, id: orderId, currency } = result.data
        try {
            const options: IOptions = {
                key: 'rzp_test_VQNG64JidAlK8G', // Enter the Key ID generated from the Dashboard
                // key_secret: 'JuLQkhFfm6MTGpe2Cmee1ByX',
                amount: amount?.toString(),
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
                        proposaluniqueid: `${UniqueID}`,
                        requesttranid: response.razorpay_payment_id,
                        requesttranamt: 0,
                        responcetranid: response.razorpay_payment_id,
                        responcetranamt: 0,
                        responcetranstatus: 'SUCCESS',
                        paymentref: 'string',
                        paymentmode: 'RAZORPAY',
                    }
                    console.log(response)

                    savePaymentDetails.mutate(data)
                },
                modal: {
                    ondismiss: () => {
                        // If the payment is dismissed or fails, navigate to failure screen
                        // navigate(
                        //     `/${customerId}/life-insurance/policies/${policyId}/pay-premium/${quotationId}`
                        // )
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
                theme: {
                    color: '#1A2A30',
                },
            }

            const paymentObject = new Razorpay(options)
            paymentObject.open()

            // paymentObject.on('payment.failed', () => {
            //     // const iframe = document.querySelector('#razorpay-container iframe');
            //     // if (iframe) {
            //     //     (iframe as HTMLIFrameElement).style.width = '80%';
            //     //     (iframe as HTMLIFrameElement).style.maxWidth = '500px';
            //     // }

            // const container = document.querySelector(
            //     '.razorpay-container'
            // ) as HTMLElement
            // // if (container && container instanceof HTMLElement) {
            // container.style.display = 'none'
            // // }
            //     console.log('payment failed')

            //     navigate(
            //         `/${customerId}/life-insurance/${policyId}/${quotationId}/payment-fail`
            //     )
            // })

            paymentObject.on('payment.error', () => {
                navigate(
                    `/${customerId}/life-insurance/${policyId}/${quotationId}/payment-fail`
                )
                const container = document.querySelector(
                    '.razorpay-container'
                ) as HTMLElement
                // if (container && container instanceof HTMLElement) {
                container.style.display = 'none'
                // }
            })
        } catch (error) {
            // console.error('Payment API call failed', error);
        }
    }

    return {
        getQuotationDetails,
        quotationDetailsList,
        displayRazorpay,
        openPaymentDialog,
        setOpenPaymentDialog,
    }
}
