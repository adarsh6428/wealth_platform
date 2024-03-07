import { useCallback, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import {
    useLocation,
    useNavigate,
    useParams,
    useSearchParams,
} from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    IMFResp,
    ISendOTP,
    IUnselectCart,
    IVerifyOTP,
    getIpAddress,
} from 'src/utilities'

export const useCustomerAuth = () => {
    const { customerId, BSEStarClientCode } = useParams()
    const [searchParams] = useSearchParams()
    const urlId = searchParams.get('urlId')
    const [sendOTPAPIResponse, setSendOTPAPIResponse] = useState<ISendOTP>()
    const [verifyOTPAPIResponse, setVerifyOTPAPIResponse] =
        useState<IVerifyOTP>()
    const navigate = useNavigate()

    const { pathname } = useLocation()

    const [MFCartResponse, setMFCartResponse] = useState<IMFResp[]>([])

    const selectMFCart = useMutation(
        ['selectMFCart'],
        (cartId: number) =>
            authAxios.patch(
                getApiUrl('selectMFCart', { cartId: cartId.toString() })
            ),

        {
            onSuccess: (res) => {
                // console.log('res', res)
            },
            onError: (error) => {
                console.log(error)
            },
        }
    )

    const unselectMFCart = useMutation(
        ['unselectMFCart'],
        (data: IUnselectCart) =>
            authAxios.patch(
                getApiUrl('unselectMFCart', {
                    cartId: data.cartId,
                    user: data.user,
                })
            ), //  check the Syntax issue later
        {
            onSuccess: (res) => {
                // console.log('res', res)
            },
            onError: (error) => {
                console.log(error)
            },
        }
    )

    const selectMFCartForAuth = useCallback(
        (cartId: number) => {
            selectMFCart.mutate(cartId)
        },
        [selectMFCart]
    )

    const unSelectMFCartForAuth = useCallback(
        (values: IUnselectCart) => {
            unselectMFCart.mutate({
                cartId: values.cartId.toString(),
                user: values.user,
            })
        },
        [unselectMFCart]
    )

    const getMFCartDetailsForAuth = useQuery(
        ['getMFCartDetailsForAuth', { customerId, urlId }],
        () =>
            authAxios.get(
                getApiUrl('getMFCartDetailsForAuth', {
                    customerId: customerId ?? '',
                    urlId: urlId ?? '',
                })
            ),

        {
            onSuccess: (res) => {
                setMFCartResponse(res.data.response)
            },
            onError: (error) => console.log(error),
            enabled:
                pathname.includes('CustomerAuthorisation') &&
                !!customerId &&
                !!urlId,
        }
    )

    const sendOtp = useMutation(
        ['sendOtp'],
        (data: ISendOTP) => authAxios.post(getApiUrl('sendOtp'), data),
        {
            onSuccess: (res) => {
                if (res.data.statusMsg === 'Success') {
                    setSendOTPAPIResponse(res.data.response)
                }
            },
            onError: (error) => console.log(error),
        }
    )

    const VerifyOtp = useMutation(
        ['VerifyOtp'],
        (data: IVerifyOTP) => authAxios.post(getApiUrl('VerifyOtp'), data),
        {
            onSuccess: (res) => {
                setVerifyOTPAPIResponse(res.data)
                navigate(
                    `/CustomerAuthorisation/TransactionSuccess/${customerId}/${BSEStarClientCode}`
                )
            },
            onError: (error) => console.log(error),
        }
    )

    const sendOtpCustomerAuth = useCallback(
        async (values: ISendOTP) => {
            const ipAddress = await getIpAddress()

            sendOtp.mutate({
                customerId: customerId ?? '',
                cartIds: values.cartIds,
                emailId: values.emailId,
                phoneNo: values.phoneNo,
                ipAddress,
            })
        },
        [customerId, sendOtp]
    )

    const verifyOtpCustomerAuth = useCallback(
        (values: IVerifyOTP) => {
            VerifyOtp.mutate({
                type: values.type ?? '',
                otp: values.otp ?? '',
                otpRefId: values.otpRefId ?? 0,
                cartIds: values.cartIds,
                bseStarClientCode: values.bseStarClientCode,
                emailId: values.emailId,
                phoneNo: values.phoneNo,
            })
        },
        [VerifyOtp]
    )
    return {
        sendOtpCustomerAuth,
        verifyOtpCustomerAuth,
        MFCartResponse,
        selectMFCartForAuth,
        unSelectMFCartForAuth,
        sendOTPAPIResponse,
    }
}
