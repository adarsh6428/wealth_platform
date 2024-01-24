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
    ICart,
    ICartDetails,
    IFilterOptions,
    IFundDetails,
    IInvestmentOptionsDetails,
    IMFResp,
    ISendOTP,
    IUnselectCart,
    IVerifyOTP,
    Nullable,
    mandateRegistrationResolver,
    yup,
} from 'src/utilities'
import { getIpAddress } from 'src/utilities/helpers/getIPAddress'
import { EFundSetupSteps, MutualFundsContext } from './context'

export type TMandateFormSchema = yup.InferType<typeof mandateRegistrationSchema>

interface IAddToCartRequest {
    agentId: string
    customerid?: string
    mstarid?: string
    type: string
    amount: number
    sipdate?: Nullable<number>
    sipfreq?: string
    noOfInstallments: number
    folioId: Nullable<string>
    mandateid?: number
    goalorfinancialsecuritylink: string
    dividendreinestmentflag: string
    orderType: string
    allRedeem: boolean
}
const { mandateRegistrationSchema } = mandateRegistrationResolver()
export const MutualFundsProvider: FC<PropsWithChildren> = () => {
    const [isMutualFundSetupComplete, setIsMutualFundSetupComplete] =
        useState(false)
    const [sendOTPAPIResponse, setSendOTPAPIResponse] = useState<ISendOTP>()
    const [verifyOTPAPIResponse, setVerifyOTPAPIResponse] =
        useState<IVerifyOTP>()
    const [MFCartResponse, setMFCartResponse] = useState<IMFResp[]>([])
    const [mutualFundsCart, setMutualFundsCart] = useState<ICart[]>([])
    const [isFundSetupStatusOpen, setIsFundSetupStatusOpen] = useState(true)
    const [searchParam, setSearchParam] = useSearchParams()
    const [investmentOptionsDetails, setInvestmentOptionsDetails] =
        useState<IInvestmentOptionsDetails>()

    const [mandateDetails, setMandateDetails] = useState<TMandateFormSchema>(
        {} as TMandateFormSchema
    )
    const { userLoggedInData } = useLoginStore()
    const navigate = useNavigate()
    const [showMandateResult, setShowMandateResult] = useState(false)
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

    const activeFundSetupStep = (searchParam.get('activeStep') ??
        EFundSetupSteps.accountSetup) as EFundSetupSteps

    const setActiveFundSetupStep = useCallback(
        (step: EFundSetupSteps) => {
            const param = new URLSearchParams(searchParam)
            param.set('activeStep', step)
            setSearchParam(param)
        },
        [searchParam, setSearchParam]
    )
    const { pathname } = useLocation()

    const [funds, setFunds] = useState<IFundDetails[]>([])
    // TODO: Remove BSEStarClientCode from params use bseId instead
    const { fundId, customerId, goalId, BSEStarClientCode } = useParams()
    const urlId = searchParam.get('urlId')
    const bseId = searchParam.get('bseId')

    const getMFCart = useQuery(
        ['getMFCart'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getMFCart', { customerId: customerId ?? '' })
            ),
        {
            onSuccess: (res) => {
                setMutualFundsCart(res?.data?.response)
            },
            onError: (error) => console.log(error),
            enabled: pathname.includes('cart') && !!customerId,
        }
    )

    const sendAuthenticationLink = useQuery(
        ['sendAuthenticationLink', { customerId, bseId }],
        () =>
            authAxios.get(
                getApiUrl('sendAuthenticationLink', {
                    customerId: customerId ?? '',
                    BSEStarClientCode: bseId ?? '',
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
                (searchParam.get('recommended') === 'true' || !funds.length),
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
            mandateDetails,
            setMandateDetails,
            showMandateResult,
            setShowMandateResult,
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
            activeFundSetupStep,
            setActiveFundSetupStep,
            isFundSetupStatusOpen,
            setIsFundSetupStatusOpen,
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
            mandateDetails,
            showMandateResult,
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
            activeFundSetupStep,
            setActiveFundSetupStep,
            isFundSetupStatusOpen,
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
