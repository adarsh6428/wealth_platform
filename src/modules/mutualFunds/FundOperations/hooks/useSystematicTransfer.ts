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
    systematicTransferResolver,
} from 'src/utilities'
import {
    FREQUENCIES_WITHOUT_DATE,
    IMFFiltersRequest,
    ORDER_TYPE_MAP,
    getSTPInstallment,
    useExitLoad,
    useExitLoadData,
} from '../..'
import { ISTPData } from '../type'

const LIMIT = 50
export const useSystematicTransfer = () => {
    const [fundDetails, setFundDetails] = useState<Nullable<IFundInfo>>(null)
    const [stpData, setStpData] = useState<ISTPData[]>()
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
    const { holdingDetails, holdingBySchemeCodeAndFolioNo, nav } =
        useHoldingsContext()
    const { BSEStarClientCode, schemeCode, folioNumber, customerId } =
        useParams()
    const { exitLoadData } = useExitLoadData({
        exitLoadDetails,
    })

    const filteredStpData = useMemo(() => {
        const maxAmountAvailable =
            (exitLoadData?.totalAvailableUnits ?? 0) * nav
        return (stpData ?? [])?.filter(
            ({
                astpOutMinimumInstallmentAmount,
                astpOutMaximumInstallmentAmount,
            }) =>
                maxAmountAvailable >= astpOutMinimumInstallmentAmount &&
                maxAmountAvailable <= astpOutMaximumInstallmentAmount
        )
    }, [exitLoadData?.totalAvailableUnits, nav, stpData])

    const { isAllowed, isUnitSelected } = useMemo(() => {
        const unit = !filteredStpData.some(
            ({ astpMultiplierUnits }) => astpMultiplierUnits === 999999
        )
        const amount = !filteredStpData.some(
            ({ astpOutMultiplierAmount }) => astpOutMultiplierAmount === 999999
        )
        const isUnitSelected = unit && amount ? isUnitSelectedState : unit
        return { isAllowed: { unit, amount }, isUnitSelected }
    }, [filteredStpData, isUnitSelectedState])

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

    const getSTPData = useQuery(
        ['getSTPDataBySchemeCode', schemeCode],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getSTPDataBySchemeCode', {
                    schemeCode: schemeCode ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                setStpData(res?.data?.response)
            },
            onError: (error) => console.log(error),
            enabled: !!schemeCode,
        }
    )

    const amountRange = useMemo(() => {
        const range = filteredStpData?.reduce(
            (prev, curr: ISTPData) => ({
                minimumAmount: Math.min(
                    prev.minimumAmount,
                    curr.astpOutMinimumInstallmentAmount
                ),
                maximumAmount: Math.max(
                    prev.maximumAmount,
                    curr.astpOutMaximumInstallmentAmount
                ),
            }),
            {
                minimumAmount:
                    filteredStpData?.[0]?.astpOutMinimumInstallmentAmount ?? 0,

                maximumAmount:
                    filteredStpData?.[0]?.astpOutMaximumInstallmentAmount ?? 0,
            }
        )
        const maxAmountAvailable =
            Math.trunc((exitLoadData?.totalAvailableUnits ?? 0) * nav * 100) /
            100
        const maximumAmount = Math.min(range.maximumAmount, maxAmountAvailable)
        return {
            minimumAmount: range.minimumAmount,
            maximumAmount,
            maxUnits:
                maximumAmount === range.maximumAmount
                    ? Math.trunc((maximumAmount / nav) * 100) / 100
                    : exitLoadData?.totalAvailableUnits ?? 0,
        }
    }, [exitLoadData?.totalAvailableUnits, filteredStpData, nav])

    const form = useForm({
        mode: 'all',
        resolver: yupResolver(
            systematicTransferResolver({
                isUnitSelected,
                // amountMultiplier:
                //     holdingDetails?.bseschememaster?.redemptionamountmultiple ??
                //     0,
                // unitsMultiplier:
                //     holdingDetails?.bseschememaster?.redemptionqtymultiplier ??
                //     0,
                maxAmount: amountRange.maximumAmount,
                minAmount: amountRange.minimumAmount,
                maxUnits: amountRange.maxUnits, // TODO: astpMaximumInstallmentUnits is incorrect from BE
                minUnits:
                    Math.trunc((amountRange.minimumAmount / nav) * 100) / 100, // TODO: astpMinimumInstallmentUnits is incorrect from BE
                stps: filteredStpData,
            })
        ),
    })

    const [units, amount, frequency] = useWatch({
        control: form.control,
        name: ['units', 'amount', 'frequency'],
    })

    const { exitLoad } = useExitLoad({
        units: units ?? 0,
        amount: amount ?? 0,
        isUnitSelected,
        setExitLoadDetails,
        exitLoadDetails,
    })

    const { frequencyOptions, dateOptions, installmentRange } = useMemo(() => {
        const friendlyAmount = amount ?? 0
        const filteredOptions = filteredStpData?.filter(
            (sip) =>
                friendlyAmount >= sip?.astpOutMinimumInstallmentAmount &&
                friendlyAmount <= sip?.astpOutMaximumInstallmentAmount
        )
        const filteredDateOptions = filteredOptions
            ?.find((option) => frequency === option?.astpFrequency)
            ?.astpDates?.split(',')

        const frequencyOptions = [
            ...new Set(filteredOptions?.map((option) => option.astpFrequency)),
        ].map((frequency) => ({
            label: frequency,
            value: frequency,
        }))
        const dateOptions = filteredDateOptions?.map((option) => ({
            label: option,
            value: option,
        }))

        const installmentRange = getSTPInstallment({
            stps: filteredStpData,
            amount: friendlyAmount,
            frequency: frequency ?? '',
        })

        return { frequencyOptions, dateOptions, installmentRange }
    }, [amount, filteredStpData, frequency])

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

    const selectedFund = useMemo(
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
                type: 'STP',
                amount: values.amount ?? 0,
                schemeCode: schemeCode ?? '',
                orderType: ORDER_TYPE_MAP.STP,
                allRedeem: false,
                goalorfinancialsecuritylink: holdingDetails?.goal ?? 'none',
                folioId: '0',
                folionumber: folioNumber ?? null,
                toMstarid: selectedFundId ?? null,
                dividendreinestmentflag: selectedFund?.dividendReinvestmentFlag,
                noOfInstallments: values.installments,
                sipdate: FREQUENCIES_WITHOUT_DATE.includes(
                    values.frequency ?? ''
                )
                    ? undefined
                    : values.date || undefined,
                sipfreq: values.frequency,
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
                isSTPAllowed: holdingDetails?.bseschememaster?.stpflag === 'Y',
                amount,
                date: form.getValues('date')
                    ? form.getValues('date')?.toString()
                    : undefined,
                frequency: frequency ?? undefined,
                noOfInstallments: form.getValues('installments'),
                customerId: customerId ?? '',
                addedBy: userLoggedInData?.userid ?? '',
            }
            return authAxios.post(getApiUrl('mfSkipRecommendation'), data)
        },
        {
            onSuccess: (res) => {
                const resData = res.data.response
                const mFSTPRecommendations: IFundDetails[] =
                    resData.mFRecommendations
                setPage(1)

                setFunds(mFSTPRecommendations)
                setProductRecommendationId(resData.productSuggestionLogId)
                if (
                    selectedFundId &&
                    !mFSTPRecommendations?.some(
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
        selectedFund,
        currentFund,
        handleSelectFund,
        frequencyOptions,
        dateOptions,
        installmentRange,
        amountRange,
        isAPIsLoading:
            getSTPData.isLoading ||
            getMutualFunds.isLoading ||
            getMutualFundDetails.isLoading ||
            holdingBySchemeCodeAndFolioNo?.isLoading,
    }
}
