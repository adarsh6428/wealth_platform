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
import {
    ICart,
    ICartDetails,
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

    const [mutualFundsCart, setMutualFundsCart] = useState<ICart[]>([])
    const activeFundSetupStep = (searchParam.get('activeStep') ??
        EFundSetupSteps.fatcaRegistration) as EFundSetupSteps

    const setActiveFundSetupStep = useCallback(
        (step: EFundSetupSteps) => {
            setSearchParam({ activeStep: step })
        },
        [setSearchParam]
    )
    const navigate = useNavigate()
    const { pathname } = useLocation()

    const [funds, setFunds] = useState<IFundDetails[]>([])
    const { fundId, customerId, goalId } = useParams()

    const getMFCart = useQuery(
        ['getMFCart'],
        (): Promise<AxiosResponse | null> => {
            if (customerId) {
                return authAxios.get(getApiUrl('getMFCart', { customerId }))
            }
            return Promise.resolve(null)
        },
        {
            onSuccess: (res) => {
                setMutualFundsCart(res?.data?.response)
            },
            onError: (error) => console.log(error),
            enabled: pathname.includes('cart'),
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
                navigate(`/${customerId}/mutual-funds/cart`)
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
                toast('Successfully removed from cart')
            },
            onError: (error) => console.log(error),
        }
    )

    const getRecommendedMutualFunds = useQuery(
        ['getRecommendedMutualFunds', { customerId, goalId }],
        (): Promise<AxiosResponse | null> => {
            if (customerId && goalId) {
                return authAxios.get(
                    getApiUrl('getRecommendedMutualFunds', {
                        customerId,
                        goalId,
                    })
                )
            }
            return Promise.resolve(null)
        },
        {
            onSuccess: (res) => {
                const resData = res?.data.response
                //  setFundDetails(resData)
                setFunds(resData)
            },
            onError: (error) => {
                setFunds([])
                console.log(error)
            },
            enabled: !!customerId && !!goalId,
        }
    )

    const [mandateDetails, setMandateDetails] = useState<TMandateFormSchema>({
        name: '',
        maxLimit: '',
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
                noOfInstallments: Number(values?.formValues?.tenure),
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
        (): Promise<AxiosResponse | null> => {
            if (fundId) {
                return authAxios.get(
                    getApiUrl('getSipLumpsumDetails', { fundId: 'F00000PD60' })
                )
            }
            return Promise.resolve(null)
        },
        {
            onSuccess: (res) => {
                setInvestmentOptionsDetails(res?.data?.response)
            },
            onError: (error) => console.log(error),
            enabled: !investmentOptionsDetails,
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
        ]
    )

    return (
        <MutualFundsContext.Provider value={value}>
            <Outlet />
        </MutualFundsContext.Provider>
    )
}
