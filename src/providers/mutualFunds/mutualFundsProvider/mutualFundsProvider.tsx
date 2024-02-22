import { AxiosResponse } from 'axios'
import { FC, PropsWithChildren, useCallback, useMemo, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import {
    Outlet,
    useLocation,
    useNavigate,
    useParams,
    useSearchParams,
} from 'react-router-dom'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import { useLoginStore } from 'src/providers'
import {
    IAddToCartRequest,
    ICart,
    ICartDetails,
    IFilterOptions,
    IFundDetails,
    IFundInfo,
    IInvestmentOptionsDetails,
    IMFResp,
    ISendOTP,
    IUnselectCart,
    IVerifyOTP,
    Nullable,
} from 'src/utilities'
import { getIpAddress } from 'src/utilities/helpers/getIPAddress'
import { MutualFundsContext } from './context'

export const MutualFundsProvider: FC<PropsWithChildren> = () => {
    const [isMutualFundSetupComplete, setIsMutualFundSetupComplete] =
        useState(false)
    const [sendOTPAPIResponse, setSendOTPAPIResponse] = useState<ISendOTP>()
    const [verifyOTPAPIResponse, setVerifyOTPAPIResponse] =
        useState<IVerifyOTP>()
    const [MFCartResponse, setMFCartResponse] = useState<IMFResp[]>([])
    const [mutualFundsCart, setMutualFundsCart] = useState<ICart[]>([])

    const [searchParam, setSearchParam] = useSearchParams()
    const [investmentOptionsDetails, setInvestmentOptionsDetails] =
        useState<IInvestmentOptionsDetails>()

    const [fundDetails, setFundDetails] = useState<Nullable<IFundInfo>>(null)

    const { userLoggedInData } = useLoginStore()
    const navigate = useNavigate()

    const [filterOptions, setFilterOptions] = useState<IFilterOptions>({
        Category: searchParam.get('Category')?.split(',') || [],
        subCategory:
            searchParam
                .get('subCategory')
                ?.split(',')
                .map((subCategory) => ({
                    label: subCategory,
                    value: subCategory,
                })) || [],
        risk: searchParam.get('risk')
            ? searchParam.get('risk')?.split(',')
            : [],
        rating: searchParam.get('rating')
            ? searchParam
                  .get('rating')
                  ?.split(',')
                  .map((rating) => {
                      if (rating === 'null') {
                          return rating
                      }
                      return Number(rating)
                  })
            : [],
        AMC:
            searchParam
                .get('AMC')
                ?.split(',')
                .map((amc) => ({
                    label: amc,
                    value: amc,
                })) || [],
    })

    const { pathname } = useLocation()

    const [funds, setFunds] = useState<IFundDetails[]>([])
    // TODO: Remove BSEStarClientCode from params use bseId instead
    const { fundId, customerId, goalId, BSEStarClientCode } = useParams()
    const urlId = searchParam.get('urlId')
    const bseId = searchParam.get('bseId')

    const getMFCart = useQuery(
        ['getMFCartByBseId', customerId, BSEStarClientCode ?? bseId],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getMFCartByBseId', {
                    BSEStarClientCode: BSEStarClientCode ?? bseId ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                setMutualFundsCart(res?.data?.response)
            },
            onError: (error) => console.log(error),
            enabled:
                pathname.includes('cart') &&
                !!customerId &&
                (!!BSEStarClientCode || !!bseId),
        }
    )

    const sendAuthenticationLink = useQuery(
        ['sendAuthenticationLink', { customerId, bseId }],
        () =>
            authAxios.get(
                getApiUrl('sendAuthenticationLink', {
                    customerId: customerId ?? '',
                    BSEStarClientCode: BSEStarClientCode ?? bseId ?? '',
                })
            ),

        {
            onSuccess: () => {
                // console.log('API hit successfully')
                toast.success('Auth Link Sent Successfully')
            },
            onError: (error) => console.log(error),
            enabled: false,
        }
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
    const postToCart = useMutation(
        ['addToCart'],
        (data: IAddToCartRequest) =>
            authAxios.post(getApiUrl('addToCart'), data),
        {
            onSuccess: () => {
                getMFCart.refetch()
                toast.success('Added to cart')
            },
            onError: (error) => console.log(error),
        }
    )

    const removeFromMFCart = useMutation(
        ['removeFromMFCart'],
        (id: number) =>
            authAxios.patch(
                getApiUrl('removeFromMFCart', { id: id.toString() })
            ),

        {
            onSuccess: () => {
                getMFCart.refetch()
                toast('Successfully Removed from Cart')
            },
            onError: (error) => console.log(error),
        }
    )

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

    const getRecommendedMutualFunds = useQuery(
        ['getRecommendedMutualFunds', { customerId, goalId }],
        (): Promise<AxiosResponse> =>
            authAxios.post(
                getApiUrl('getRecommendedMutualFunds', {
                    customerId: customerId ?? '',
                }),
                {
                    goalId: goalId ?? null,
                }
            ),
        {
            onSuccess: (res) => {
                const resData: IFundDetails[] = res?.data.response
                //  setFundDetails(resData)
                setFunds(resData)
                const appliedAMCOptions = Array.from(
                    new Set(resData?.map((fund) => fund.providerCompanyName))
                )
                const appliedCategoryOptions = Array.from(
                    new Set(resData?.map((fund) => fund.broadCategoryGroup))
                )
                const appliedSubCategoryOptions = Array.from(
                    new Set(resData?.map((fund) => fund.fundLevelCategoryName))
                )
                const appliedRatingOptions = Array.from(
                    new Set(resData?.map((fund) => Number(fund.ratingOverall)))
                )

                const appliedRiskOptions = Array.from(
                    new Set(resData?.map((fund) => fund.indianRiskLevel))
                )

                if (searchParam.get('recommended') === 'true')
                    setFilterOptions({
                        Category: appliedCategoryOptions || [],
                        subCategory:
                            appliedSubCategoryOptions?.map((subCategory) => ({
                                label: subCategory,
                                value: subCategory,
                            })) || [],
                        risk: searchParam.get('risk') ? appliedRiskOptions : [],
                        rating: appliedRatingOptions,
                        AMC:
                            appliedAMCOptions?.map((amc) => ({
                                label: amc,
                                value: amc,
                            })) || [],
                    })
                const params = new URLSearchParams(searchParam)
                params.set('Category', appliedCategoryOptions?.join(',') ?? '')
                params.set(
                    'subCategory',

                    appliedSubCategoryOptions.join(',') ?? ''
                )
                params.set('risk', appliedRiskOptions?.join(',') ?? '')
                params.set('rating', appliedRatingOptions?.join(',') ?? '')
                params.set('AMC', appliedAMCOptions.join(','))
                params.set('sortBy', 'returns')
                setSearchParam(params, { replace: true })
            },
            onError: (error) => {
                setFunds([])
                console.log(error)
            },
            enabled:
                !!customerId &&
                !!goalId && // this condition will be removed in future
                searchParam.get('recommended') === 'true',
        }
    )

    const addToCart = useCallback(
        (values: ICartDetails, successCallback?: () => void) => {
            // setMutualFundsCart((prevCart) => {
            //     const currentCart = prevCart || []
            //     return [...currentCart, values]
            // })
            const agentId = userLoggedInData?.userid ?? ''

            postToCart.mutate(
                {
                    agentId,
                    customerid: customerId,
                    mstarid: fundId,
                    bseregistrationid: values.bseregistrationid,
                    type: values?.investmentType,
                    amount: values?.formValues?.amount,
                    sipdate: Number(values?.formValues?.date) || null,
                    sipfreq: values?.formValues?.frequency,
                    goalorfinancialsecuritylink: values?.formValues?.goal,
                    folioId:
                        values.formValues?.folio.toString() === '0'
                            ? null
                            : values?.formValues?.folio.toString(),
                    mandateid: Number(values?.formValues?.mandate),
                    noOfInstallments: Number(values?.formValues?.installments),
                    dividendreinestmentflag:
                        values.formValues.dividendreinestmentflag,
                    orderType: values?.formValues?.orderType
                        ? values?.formValues?.orderType
                        : 'Purchase',
                    allRedeem: false,
                },
                {
                    onSuccess: successCallback,
                }
            )
        },
        [customerId, fundId, postToCart, userLoggedInData?.userid]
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

    const removeFromCart = useCallback(
        (id: number) => {
            // const updatedCart = mutualFundsCart?.filter(
            //     (item) => item.mstarid !== id
            // )
            // setMutualFundsCart(updatedCart)
            removeFromMFCart.mutate(id)
        },
        [removeFromMFCart]
    )

    const getMutualFundCartDetailsForAuth = useCallback(() => {
        getMFCartDetailsForAuth.refetch()
    }, [getMFCartDetailsForAuth])

    const sendAuthLink = useCallback(() => {
        sendAuthenticationLink.refetch()
    }, [sendAuthenticationLink])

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

    const getMutualFundDetails = useQuery(
        ['getMutualFundDetails'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getMutualFundDetails', { fundId: fundId ?? '' })
            ),
        {
            onSuccess: (res) => {
                setFundDetails(res?.data.response)
            },
            onError: (error) => console.log(error),
            enabled: !!fundId,
        }
    )

    const getInvestmentOptionsDetails = useQuery(
        ['getSipLumpsumDetails', { fundId }],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getSipLumpsumDetails', { fundId: fundId ?? '' })
            ),
        {
            onSuccess: (res) => {
                setInvestmentOptionsDetails(res?.data?.response)
            },
            onError: (error) => console.log(error),
            enabled: !!fundId,
        }
    )

    const value = useMemo(
        () => ({
            fundDetails,
            addToCart,
            mutualFundsCart,
            removeFromCart,
            MFCartResponse,
            selectMFCartForAuth,
            unSelectMFCartForAuth,
            sendAuthLink,
            getMutualFundCartDetailsForAuth,
            sendOtpCustomerAuth,
            verifyOtpCustomerAuth,
            sendOTPAPIResponse,
            verifyOTPAPIResponse,
            isMutualFundSetupComplete,
            setIsMutualFundSetupComplete,
            funds,
            setFunds,
            investmentOptionsDetails,
            getRecommendedMutualFunds,
            filterOptions,
            setFilterOptions,
        }),
        [
            fundDetails,
            addToCart,
            mutualFundsCart,
            removeFromCart,
            MFCartResponse,
            selectMFCartForAuth,
            unSelectMFCartForAuth,
            sendAuthLink,
            getMutualFundCartDetailsForAuth,
            sendOtpCustomerAuth,
            verifyOtpCustomerAuth,
            sendOTPAPIResponse,
            verifyOTPAPIResponse,
            isMutualFundSetupComplete,
            funds,
            investmentOptionsDetails,
            getRecommendedMutualFunds,
            filterOptions,
        ]
    )

    return (
        <MutualFundsContext.Provider value={value}>
            <Outlet />
        </MutualFundsContext.Provider>
    )
}
