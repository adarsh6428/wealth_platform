import { AxiosResponse } from 'axios'
import { FC, PropsWithChildren, useCallback, useMemo, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import {
    Outlet,
    useLocation,
    useParams,
    useSearchParams,
} from 'react-router-dom'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import {
    ICart,
    ICartDetails,
    IFilterOptions,
    IFundDetails,
    IInvestmentOptionsDetails,
    mandateRegistrationResolver,
    yup,
} from 'src/utilities'
import { EFundSetupSteps, MutualFundsContext } from './context'

type TMandateFormSchema = yup.InferType<typeof mandateRegistrationSchema>

interface IAddToCartRequest {
    customerid?: string
    mstarid?: string
    type: string
    amount: number
    sipdate?: number
    sipfreq?: string
    noOfInstallments: number
    folionumber: string
    mandateid?: number
    goalorfinancialsecuritylink: string
}
const { mandateRegistrationSchema } = mandateRegistrationResolver()
export const MutualFundsProvider: FC<PropsWithChildren> = () => {
    const [isMutualFundSetupComplete, setIsMutualFundSetupComplete] =
        useState(false)
    const [isFundSetupStatusOpen, setIsFundSetupStatusOpen] = useState(true)
    const [searchParam, setSearchParam] = useSearchParams()
    const [investmentOptionsDetails, setInvestmentOptionsDetails] =
        useState<IInvestmentOptionsDetails>()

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

    const [mutualFundsCart, setMutualFundsCart] = useState<ICart[]>([])
    const activeFundSetupStep = (searchParam.get('activeStep') ??
        EFundSetupSteps.accountSetup) as EFundSetupSteps

    const setActiveFundSetupStep = useCallback(
        (step: EFundSetupSteps) => {
            setSearchParam({ activeStep: step })
        },
        [setSearchParam]
    )
    const { pathname } = useLocation()

    const [funds, setFunds] = useState<IFundDetails[]>([])
    const { fundId, customerId, goalId } = useParams()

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

    const getRecommendedMutualFunds = useQuery(
        ['getRecommendedMutualFunds', { customerId, goalId }],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getRecommendedMutualFunds', {
                    customerId: customerId ?? '',
                    goalId: goalId ?? '',
                })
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
                setSearchParam(params, { replace: true })
            },
            onError: (error) => {
                setFunds([])
                console.log(error)
            },
            enabled:
                !!customerId &&
                !!goalId &&
                searchParam.get('recommended') === 'true',
            // onSettled: () => {
            //     setFilterOptions({
            //         Category: searchParam.get('Category')?.split(',') || [],
            //         subCategory:
            //             searchParam
            //                 .get('subCategory')
            //                 ?.split(',')
            //                 .map((subCategory) => ({
            //                     label: subCategory,
            //                     value: subCategory,
            //                 })) || [],
            //         risk: searchParam.get('risk')
            //             ? searchParam.get('risk')?.split(',')
            //             : [],
            //         rating: Number(searchParam.get('rating'))
            //             ? searchParam
            //                   .get('rating')
            //                   ?.split(',')
            //                   .map((rating) => Number(rating))
            //             : [],
            //         AMC:
            //             searchParam
            //                 .get('AMC')
            //                 ?.split(',')
            //                 .map((amc) => ({
            //                     label: amc,
            //                     value: amc,
            //                 })) || [],
            //     })
            // },
        }
    )

    const [mandateDetails, setMandateDetails] = useState<TMandateFormSchema>({
        name: '',
        maxLimit: 0,
        frequency: '',
        startDate: new Date(),
        endDate: new Date(),
        paymentMethod: '',
        bankAccount: '',
        newAccount: {
            bankName: '',
            accountNumber: '',
            ifscCode: '',
            accountHolderName: '',
        },
    })
    const [showMandateResult, setShowMandateResult] = useState(false)

    const addToCart = useCallback(
        (values: ICartDetails) => {
            // setMutualFundsCart((prevCart) => {
            //     const currentCart = prevCart || []
            //     return [...currentCart, values]
            // })
            postToCart.mutate({
                customerid: customerId,
                mstarid: fundId,
                type: values?.investmentType,
                amount: values?.formValues?.amount,
                sipdate: Number(values?.formValues?.date?.slice(-2)),
                sipfreq: values?.formValues?.frequency,
                goalorfinancialsecuritylink: values?.formValues?.goal,
                folionumber: values?.formValues?.folio.toString(),
                mandateid: Number(values?.formValues?.mandate),
                noOfInstallments: Number(values?.formValues?.installments),
            })
        },
        [customerId, fundId, postToCart]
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
            enabled: !investmentOptionsDetails && !!fundId,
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
