import { AxiosResponse } from 'axios'
import { useCallback, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { useLocation, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { TokenResponse } from 'src/providers'
import {
    IMFResp,
    IPurchaseOrderPayload,
    ISendOTP,
    ITokenDetails,
    IUnselectCart,
    IVerifyOTP,
    Nullable,
    getIpAddress,
} from 'src/utilities'

export const useCustomerAuth = () => {
    const { customerId, BSEStarClientCode } = useParams()
    const [searchParams] = useSearchParams()
    const urlId = searchParams.get('urlId')
    const [sendOTPAPIResponse, setSendOTPAPIResponse] = useState<ISendOTP>()
    const [verifyOTPAPIResponse, setVerifyOTPAPIResponse] =
        useState<IVerifyOTP>()
    const [openTransactionDialog, setOpenTransactionDialog] = useState(false)
    const [timeRemaining, setTimeRemaining] = useState(0)
    const [isOtpSent, setIsOtpSent] = useState<boolean>(false)
    const { pathname } = useLocation()

    const [MFCartResponse, setMFCartResponse] = useState<IMFResp[]>([])

    const [selectedCarts, setSelectedCarts] = useState<number[]>([])
    const [selectedTab, setSelectedTab] = useState<string>('0')
    const [tokenDetails, setTokenDetails] =
        useState<Nullable<TokenResponse>>(null)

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

    const selectMFCart = useMutation(
        ['selectMFCart'],
        (cartId: number) =>
            authAxios.patch(
                getApiUrl('selectMFCart', { cartId: cartId.toString() }),
                undefined,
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
                }),
                undefined,
                {
                    ...(tokenDetails && {
                        headers: {
                            Authorization: `Bearer ${tokenDetails?.accessToken}`,
                        },
                    }),
                }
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
                setMFCartResponse(res.data.response)
            },
            onError: (error) => console.log(error),
            enabled:
                !!tokenDetails &&
                pathname?.toLowerCase().includes('customerauthorisation') &&
                !!customerId &&
                !!urlId,
        }
    )

    const otpSuccessCallback = (res: AxiosResponse) => {
        if (res.data.response) {
            setIsOtpSent(true)
            setSendOTPAPIResponse(res.data.response)
            setTimeRemaining(res.data.response.expiryTimer)
            // setTimeRemaining(60)
            const remainingTimeTimer = setInterval(() => {
                setTimeRemaining((prevTime) => {
                    if (prevTime - 1 === 0) {
                        clearInterval(remainingTimeTimer)
                        return 0
                    }
                    return prevTime - 1
                })
            }, 1000)
        }
    }

    const sendOtp = useMutation(
        ['sendOtp'],
        (data: ISendOTP) =>
            authAxios.post(getApiUrl('sendOtp'), data, {
                ...(tokenDetails && {
                    headers: {
                        Authorization: `Bearer ${tokenDetails?.accessToken}`,
                    },
                }),
            }),
        {
            onSuccess: otpSuccessCallback,
            onError: (error) => console.log(error),
        }
    )

    const VerifyOtp = useMutation(
        ['VerifyOtp'],
        (data: IVerifyOTP) =>
            authAxios.post(getApiUrl('VerifyOtp'), data, {
                ...(tokenDetails && {
                    headers: {
                        Authorization: `Bearer ${tokenDetails?.accessToken}`,
                    },
                }),
            }),
        {
            onSuccess: (res) => {
                setVerifyOTPAPIResponse(res.data)
                setOpenTransactionDialog(true)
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

    const purchaseOrder = useMutation(
        'purchaseOrder',
        () =>
            authAxios.post(
                getApiUrl('purchaseOrder'),
                {
                    cartIds: selectedCarts,
                    emailId:
                        MFCartResponse?.[parseInt(selectedTab, 10)]?.emailId,
                    phoneNo:
                        MFCartResponse?.[parseInt(selectedTab, 10)]?.mobile,
                    bseStarClientCode: BSEStarClientCode ?? '',
                } satisfies IPurchaseOrderPayload,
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
                setVerifyOTPAPIResponse(res.data)
                setOpenTransactionDialog(true)
            },
            onError: (error) => console.log(error),
        }
    )

    return {
        sendOtpCustomerAuth,
        verifyOtpCustomerAuth,
        MFCartResponse,
        selectMFCartForAuth,
        unSelectMFCartForAuth,
        sendOTPAPIResponse,
        verifyOTPAPIResponse,
        openTransactionDialog,
        timeRemaining,
        isOtpSent,
        purchaseOrder,
        selectedTab,
        setSelectedTab,
        selectedCarts,
        setSelectedCarts,
    }
}
