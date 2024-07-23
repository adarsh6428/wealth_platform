import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosResponse } from 'axios'
import { useCallback, useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    useHoldingsContext,
    useLoginStore,
    useMutualFundsContext,
} from 'src/providers'
import {
    IAddToCartRequest,
    IExitLoadDetail,
    IFundDetails,
    IFundInfo,
    Nullable,
    switchResolver,
} from 'src/utilities'
import {
    IMFFiltersRequest,
    ORDER_TYPE_MAP,
    useExitLoad,
    useExitLoadData,
} from '../..'

const LIMIT = 50
export const useSwitch = () => {
    const [fundDetails, setFundDetails] = useState<Nullable<IFundInfo>>(null)
    const [selectedFundId, setSelectedFundId] =
        useState<Nullable<IFundDetails['mStarID']>>(null)
    const [activeStep, setActiveStep] = useState<
        'initial' | 'selection' | 'review'
    >('initial')
    const [isUnitSelectedState, setIsUnitSelected] = useState(false)
    const [exitLoadDetails, setExitLoadDetails] =
        useState<Nullable<IExitLoadDetail[]>>(null)
    const [funds, setFunds] = useState<IFundDetails[]>([])
    const [search, setSearch] = useState<string>('')
    const [page, setPage] = useState<number>(1)
    const [productRecommendationId, setProductRecommendationId] =
        useState<number>(0)

    const { sendAuthLink } = useMutualFundsContext()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const { holdingDetails, nav } = useHoldingsContext()
    const { BSEStarClientCode, schemeCode, folioNumber, customerId } =
        useParams()
    const { exitLoadData } = useExitLoadData({
        exitLoadDetails,
    })

    const { isAllowed, isUnitSelected } = useMemo(() => {
        const unit =
            holdingDetails?.bseschememaster?.minimumredemptionquantity !==
            999999

        const amount =
            holdingDetails?.bseschememaster?.redemptionamountminimum !== 999999

        const isUnitSelected = unit && amount ? isUnitSelectedState : unit
        return { isAllowed: { unit, amount }, isUnitSelected }
    }, [
        holdingDetails?.bseschememaster?.minimumredemptionquantity,
        holdingDetails?.bseschememaster?.redemptionamountminimum,
        isUnitSelectedState,
    ])

    const form = useForm({
        mode: 'all',
        resolver: yupResolver(
            switchResolver({
                isUnitSelected,
                // amountMultiplier:
                //     holdingDetails?.bseschememaster?.redemptionamountmultiple ??
                //     0,
                // unitsMultiplier:
                //     holdingDetails?.bseschememaster?.redemptionqtymultiplier ??
                //     0,
                maxAmount:
                    Math.trunc(
                        (exitLoadData?.totalAvailableUnits ?? 0) * nav * 100
                    ) / 100,
                minAmount:
                    holdingDetails?.bseschememaster?.redemptionamountminimum ??
                    0,
                maxUnits: exitLoadData?.totalAvailableUnits ?? 1,
                minUnits:
                    holdingDetails?.bseschememaster
                        ?.minimumredemptionquantity ?? 0,
            })
        ),
    })

    const [units, amount] = useWatch({
        control: form.control,
        name: ['units', 'amount'],
    })

    const { exitLoad } = useExitLoad({
        units: units ?? 0,
        amount: amount ?? 0,
        isUnitSelected,
        setExitLoadDetails,
        exitLoadDetails,
    })

    const getMutualFundDetails = useQuery(
        ['getMutualFundDetails'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getMutualFundDetails', {
                    fundId: holdingDetails?.mstarId ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                setFundDetails(res?.data.response)
            },
            onError: (error) => console.log(error),
            enabled: !!holdingDetails?.mstarId,
        }
    )

    const postToCart = useMutation(
        ['addToCart'],
        (data: IAddToCartRequest) =>
            authAxios.post(getApiUrl('addToCart'), data),
        {
            onSuccess: () => {
                sendAuthLink()
                // getExitLoad.refetch()
                // holdingBySchemeCodeAndFolioNo.refetch()
            },
            onError: (error) => console.log(error),
        }
    )

    const currentFund:
        | Pick<
              IFundDetails,
              | 'mStarID'
              | 'fundName'
              | 'netExpenseRatio'
              | 'dividendReinvestmentFlag'
              | 'ratingOverall'
              | 'return1Yr'
          >
        | undefined = useMemo(() => {
        if (!fundDetails) return
        return {
            mStarID: fundDetails.mStarID,
            fundName:
                holdingDetails?.bseschememaster?.schemename ??
                fundDetails?.fundName ??
                '',
            netExpenseRatio: fundDetails.netExpenseRatio?.toString() ?? '',
            return1Yr: fundDetails.return1Yr?.toString() ?? '',
            ratingOverall: fundDetails.ratingOverall?.toString() ?? '',
            dividendReinvestmentFlag: fundDetails.dividendReInvestmentOptions,
        }
    }, [fundDetails, holdingDetails?.bseschememaster?.schemename])

    const switchFund = useMemo(
        () => funds.find(({ mStarID }) => mStarID === selectedFundId),
        [funds, selectedFundId]
    )

    const handleSwitchSubmit = form.handleSubmit(
        (values) => {
            postToCart.mutate({
                bseregistrationid: BSEStarClientCode ?? '',
                agentId: userLoggedInData?.userid ?? '',
                customerid: customerId ?? '',
                mstarid: holdingDetails?.mstarId ?? '',
                type: 'Switch',
                amount: values.amount ?? 0,
                schemeCode: schemeCode ?? '',
                orderType: ORDER_TYPE_MAP.Switch,
                allRedeem: !!values.allRedeem,
                goalorfinancialsecuritylink: holdingDetails?.goal ?? 'none',
                folioId: '0',
                folionumber: folioNumber ?? null,
                toMstarid: selectedFundId ?? null,
                dividendreinestmentflag: switchFund?.dividendReinvestmentFlag,
            })
        },
        (err) => {
            console.log({ err, formValues: form.getValues() })
        }
    )

    const getMutualFunds = useQuery(
        ['mfSkipRecommendation', amount],
        (): Promise<AxiosResponse> => {
            const data: IMFFiltersRequest = {
                categories: [],
                subCategories: [],
                risks: [],
                ratings: [],
                amcs: [],
                bseSchemeCode: schemeCode,
                isSwitchAllowed:
                    holdingDetails?.bseschememaster?.switchflag === 'Y',
                amount,
                customerId: customerId ?? '',
                addedBy: userLoggedInData?.userid ?? '',
            }
            return authAxios.post(getApiUrl('mfSkipRecommendation'), data)
        },
        {
            onSuccess: (res) => {
                const resData = res.data.response
                const mFSwitchRecommendations: IFundDetails[] =
                    resData.mFRecommendations
                setPage(1)

                setFunds(mFSwitchRecommendations)
                setProductRecommendationId(resData.productSuggestionLogId)
                if (
                    selectedFundId &&
                    !mFSwitchRecommendations?.some(
                        ({ mStarID }) => mStarID === selectedFundId
                    )
                ) {
                    setSelectedFundId(null)
                }
            },
            onError: (err) => console.log(err),
            enabled:
                !!schemeCode &&
                !!holdingDetails?.bseschememaster?.switchflag &&
                amount != null &&
                activeStep === 'selection',
        }
    )

    const filteredFunds = useMemo(
        () =>
            funds?.filter(
                ({ fundName, mStarID }) =>
                    fundName.toLowerCase().includes(search.toLowerCase()) &&
                    holdingDetails?.mstarId !== mStarID
            ),
        [funds, holdingDetails?.mstarId, search]
    )

    const loadMore = useCallback(() => {
        setPage((prev) => prev + 1)
    }, [])

    const fundsToDisplay = useMemo(
        () => filteredFunds.slice(0, page * LIMIT),
        [filteredFunds, page]
    )

    const hasMore = useMemo(
        () => filteredFunds.length > page * LIMIT,
        [filteredFunds.length, page]
    )

    const onSearchChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            setPage(1)
            setSearch(e.target.value)
        },
        []
    )

    const handleSelectFund = useCallback(
        (mstarId: string) => {
            setSelectedFundId(mstarId)
        },
        [setSelectedFundId]
    )
    return {
        isAllowed,
        form,
        handleSwitchSubmit,
        exitLoadData,
        holdingDetails,
        isUnitSelected,
        setIsUnitSelected,
        postToCart,
        exitLoad,
        amount,
        units,
        fundsToDisplay,
        loadMore,
        hasMore,
        onSearchChange,
        search,
        funds,
        activeStep,
        setActiveStep,
        selectedFundId,
        switchFund,
        currentFund,
        handleSelectFund,
        isAPIsLoading:
            getMutualFundDetails.isLoading || getMutualFunds.isLoading,
    }
}
