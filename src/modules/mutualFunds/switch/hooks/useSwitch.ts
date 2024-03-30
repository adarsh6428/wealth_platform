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
    IFundDetails,
    Nullable,
    switchResolver,
} from 'src/utilities'
import {
    IExitLoadDetail,
    IMFFiltersRequest,
    ORDER_TYPE_MAP,
    useExitLoad,
    useExitLoadData,
} from '../..'
import { MIN_VALUES } from '../constant'

const LIMIT = 50
export const useSwitch = () => {
    const [selectedFundId, setSelectedFundId] =
        useState<Nullable<IFundDetails['mStarID']>>(null)
    const [switchState, setSwitchState] = useState<
        'initial' | 'selection' | 'switch'
    >('initial')
    const [isUnitSelected, setIsUnitSelected] = useState(false)
    const [exitLoadDetails, setExitLoadDetails] =
        useState<Nullable<IExitLoadDetail[]>>(null)
    const [funds, setFunds] = useState<IFundDetails[]>([])
    const [search, setSearch] = useState<string>('')
    const [page, setPage] = useState<number>(1)

    const { sendAuthLink } = useMutualFundsContext()
    const { userLoggedInData } = useLoginStore()
    const { holdingDetails } = useHoldingsContext()
    const { BSEStarClientCode, schemeCode, folioNumber, customerId } =
        useParams()
    const { exitLoadData } = useExitLoadData({
        exitLoadDetails,
    })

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
                maxAmount: Math.trunc(
                    (exitLoadData?.totalAvailableUnits ?? 0) *
                        (holdingDetails?.nav ?? 0)
                ),
                minAmount: MIN_VALUES.minAmount,
                maxUnits: exitLoadData?.totalAvailableUnits ?? 1,
                minUnits: MIN_VALUES.minUnits,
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

    const currentFund = useMemo(
        () => funds?.find((fund) => fund.mStarID === holdingDetails?.mstarId),
        [funds, holdingDetails?.mstarId]
    )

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
        ['applyMFFilters', amount],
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
            }
            return authAxios.post(getApiUrl('applyMFFilters'), data)
        },
        {
            onSuccess: (res) => {
                const resData: IFundDetails[] = res.data.response
                setPage(1)
                setFunds(resData)
                if (
                    selectedFundId &&
                    !resData?.some(({ mStarID }) => mStarID === selectedFundId)
                ) {
                    setSelectedFundId(null)
                }
            },
            onError: (err) => console.log(err),
            enabled:
                !!schemeCode &&
                !!holdingDetails?.bseschememaster?.switchflag &&
                amount != null &&
                switchState === 'selection',
        }
    )

    const filteredFunds = useMemo(
        () =>
            funds?.filter(
                ({ fundName, mStarID }) =>
                    fundName.includes(search) &&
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
        switchState,
        setSwitchState,
        selectedFundId,
        switchFund,
        currentFund,
        handleSelectFund,
    }
}
