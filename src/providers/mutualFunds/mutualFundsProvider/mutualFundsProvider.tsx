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
import { FREQUENCIES_WITHOUT_DATE } from 'src/modules/mutualFunds'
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
    IUnselectCart,
    Nullable,
} from 'src/utilities'
import { MutualFundsContext } from './context'

export const MutualFundsProvider: FC<PropsWithChildren> = () => {
    const [isMutualFundSetupComplete, setIsMutualFundSetupComplete] =
        useState(false)

    const [MFCartResponse, setMFCartResponse] = useState<IMFResp[]>([])
    const [mutualFundsCart, setMutualFundsCart] = useState<ICart[]>([])

    const [productRecommendationId, setProductRecommendationId] =
        useState<number>(0)

    const [searchParam, setSearchParam] = useSearchParams()
    const [investmentOptionsDetails, setInvestmentOptionsDetails] =
        useState<IInvestmentOptionsDetails>()

    const [fundDetails, setFundDetails] = useState<Nullable<IFundInfo>>(null)

    const { loggedInData: userLoggedInData } = useLoginStore()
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
    const searchFundId = searchParam.get('fundId')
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
            authAxios.post(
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
            authAxios.post(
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
            authAxios.post(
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
            authAxios.post(getApiUrl('getRecommendedMutualFunds'), {
                goalId: goalId ?? null,
                customerId: customerId ?? '',
                addedBy: userLoggedInData?.userid ?? '',
            }),
        {
            onSuccess: (res) => {
                const resData = res?.data.response
                //  setFundDetails(resData)
                const fundsData: IFundDetails[] = resData.mFRecommendations
                setFunds(fundsData)
                setProductRecommendationId(resData.productSuggestionLogId)
                const appliedAMCOptions = Array.from(
                    new Set(fundsData?.map((fund) => fund.providerCompanyName))
                )
                const appliedCategoryOptions = Array.from(
                    new Set(fundsData?.map((fund) => fund.broadCategoryGroup))
                )
                const appliedSubCategoryOptions = Array.from(
                    new Set(
                        fundsData?.map((fund) => fund.fundLevelCategoryName)
                    )
                )
                const appliedRatingOptions = Array.from(
                    new Set(
                        fundsData?.map((fund) => Number(fund.ratingOverall))
                    )
                )

                const appliedRiskOptions = Array.from(
                    new Set(fundsData?.map((fund) => fund.indianRiskLevel))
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
                    sipdate: FREQUENCIES_WITHOUT_DATE.includes(
                        values?.formValues?.frequency?.toUpperCase() ?? ''
                    )
                        ? undefined
                        : Number(values?.formValues?.date) || undefined,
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
                    folionumber: values?.folioNumber || null,
                    allRedeem: false,
                },
                {
                    onSuccess: successCallback,
                }
            )
        },
        [customerId, fundId, postToCart, userLoggedInData?.userid]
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
                getApiUrl('getMutualFundDetails', {
                    fundId: fundId ?? searchFundId ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                setFundDetails(res?.data.response)
            },
            onError: (error) => console.log(error),
            enabled: !!fundId || !!searchFundId,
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
            isMutualFundSetupComplete,
            setIsMutualFundSetupComplete,
            funds,
            setFunds,
            investmentOptionsDetails,
            getRecommendedMutualFunds,
            filterOptions,
            setFilterOptions,
            productRecommendationId,
            setProductRecommendationId,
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
            isMutualFundSetupComplete,
            funds,
            investmentOptionsDetails,
            getRecommendedMutualFunds,
            filterOptions,
            productRecommendationId,
        ]
    )

    return (
        <MutualFundsContext.Provider value={value}>
            <Outlet />
        </MutualFundsContext.Provider>
    )
}
