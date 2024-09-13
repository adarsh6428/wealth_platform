import { AxiosError, AxiosResponse } from 'axios'
import { useEffect, useMemo, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useMutualFundsContext } from 'src/providers'
import {
    AllTransaction,
    GroupedHoldings,
    Holding,
    IAddToCartRequestMF,
    IHoldings,
    Nullable,
    SPreportinput,
    SystematicPlanHolding,
} from 'src/utilities'

export interface IHoldingsArray {
    currentValue: number
    differenceInValue: number
    schemeName: string
    amountInvested: number
    oneDayAmountChange: number
    xirr: number
    distinctOrderType: Nullable<string[]>
    goal: string
    schemeCode: string
    folioNumber: string
}

export const useCustomerHoldings = () => {
    const [holdings, setHoldingsResp] = useState<IHoldings>()
    const { customerId } = useParams()
    const [existingHolders, setExistingHolders] = useState({
        isJointExisting: false,
        isSelfExisting: false,
        isMinorExisting: false,
    })
    const [tabValue, setTabValue] = useState<string>('all')
    const [showConfirminProgressDialog, setShowConfirminProgressDialog] =
        useState(false)
    const { sendAuthLink } = useMutualFundsContext()
    const getCustomerHoldings = useQuery(
        ['getCustomerHoldings'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getCustomerHoldings', {
                    customerId: customerId ?? '',
                })
            ),

        {
            onSuccess: (res) => {
                const resData: IHoldings = res?.data.response
                setHoldingsResp(resData)
                const isJointExisting =
                    resData?.relatedCustomerTransactionsAndHoldings.some(
                        (item) => item.jointLifeHolder2 || item.jointLifeHolder1
                    )
                const isSelfExisting =
                    resData?.relatedCustomerTransactionsAndHoldings.some(
                        (item) => item.self
                    )
                const isMinorExisting =
                    resData?.relatedCustomerTransactionsAndHoldings.some(
                        (item) => item.minor
                    )
                setExistingHolders({
                    isJointExisting,
                    isMinorExisting,
                    isSelfExisting,
                })
            },
            onError: (error: AxiosError) => console.log(error),
            enabled: !!customerId,
        }
    )

    const totalHoldings =
        holdings?.relatedCustomerTransactionsAndHoldings?.reduce(
            (acc, curr) =>
                acc + (curr?.customerHoldings?.holdings?.length ?? 0),
            0
        )
    const selfHoldings = holdings?.relatedCustomerTransactionsAndHoldings?.find(
        (item) => !!item.self
    )

    const jointHoldings =
        holdings?.relatedCustomerTransactionsAndHoldings?.find(
            (item) => !!item.jointLifeHolder1 || !!item.jointLifeHolder2
        )
    const minorHoldings =
        holdings?.relatedCustomerTransactionsAndHoldings?.find(
            (item) => !!item.minor
        )

    const dynamicTabs = useMemo(() => {
        if (!holdings) return []

        const selfHoldingstwo =
            holdings?.relatedCustomerTransactionsAndHoldings?.filter(
                (item) => !!item.self
            )

        const jointHoldings =
            holdings?.relatedCustomerTransactionsAndHoldings?.filter(
                (item) => !!item.jointLifeHolder1 || !!item.jointLifeHolder2
            )
        const minorHoldings =
            holdings?.relatedCustomerTransactionsAndHoldings?.filter(
                (item) => !!item.minor
            )

        const selfUsers = selfHoldingstwo?.map((item) => ({
            label: `Self’s Holdings (${holdings?.parentCustomerName.split(' ')[0]} - ${item.clientCode})`,
            value: item,
        }))
        const jointUsers = jointHoldings?.map((item) => ({
            label: `Joint (${holdings.parentCustomerName.split(' ')[0]}, ${item.jointLifeHolder1?.customerName?.split(' ')[0].toLocaleUpperCase() ?? ''}${
                item.jointLifeHolder2?.customerName
                    ? `, ${item.jointLifeHolder2.customerName.split(' ')[0]}`
                    : ''
            } - ${item.clientCode})`,
            value: item,
        }))

        const minorUsers = (minorHoldings ?? []).map((item) => ({
            label: `Minor (${holdings.parentCustomerName.split(' ')[0]}, ${item.minor?.customerName?.split(' ')[0] ?? ''}${
                item.minor?.customerId?.toString().slice(-3) ?? ''
            } - ${item.clientCode})`,
            value: item,
        }))

        return [
            ...(selfUsers ?? []).map((item) => ({
                label: item.label,
                value: item.value,
            })),
            ...(jointUsers ?? []).map((item) => ({
                label: item.label,
                value: item.value,
            })),
            ...minorUsers.map((item) => ({
                label: item.label,
                value: item.value,
            })),
        ]
    }, [holdings])

    const {
        transactions,
        userHoldings,
        holdingSummaryValues,
        groupedHoldings,
        systematicPlanHolding,
    } = useMemo(() => {
        let userHoldings: Holding[] = []
        let groupedHoldings: GroupedHoldings = {}
        let transactions: AllTransaction[] = []
        let systematicPlanHolding: SystematicPlanHolding[] = []
        let holdingSummaryValues = {
            totalValue: 0,
            investedValue: 0,
            amountChange: 0,
            bseId: '',
            xirr: 0,
        }
        if (tabValue === 'all') {
            const allHoldings =
                holdings?.relatedCustomerTransactionsAndHoldings.reduce(
                    (acc, client) => {
                        if (
                            client.customerHoldings &&
                            client.customerHoldings.holdings
                        ) {
                            client.customerHoldings.holdings.forEach((item) => {
                                acc.totalValue += item.currentValue
                                acc.investedValue += item.amountInvested
                                acc.amountChange += item.oneDayAmountChange
                            })
                        }
                        return acc
                    },
                    { totalValue: 0, investedValue: 0, amountChange: 0 }
                )
            holdingSummaryValues = {
                totalValue: Number(allHoldings?.totalValue?.toFixed(2)) || 0,
                investedValue:
                    Number(allHoldings?.investedValue.toFixed(2)) || 0,
                amountChange: Number(allHoldings?.amountChange.toFixed(2)) || 0,
                bseId:
                    holdings?.relatedCustomerTransactionsAndHoldings?.[0]
                        ?.clientCode ?? '',
                xirr: Number(holdings?.overAllXirr?.toFixed(2)) || 0,
            }
            transactions =
                holdings?.relatedCustomerTransactionsAndHoldings?.flatMap(
                    (client) => client.allTransactions
                ) ?? []
            userHoldings =
                holdings?.relatedCustomerTransactionsAndHoldings?.flatMap(
                    (client) =>
                        client.customerHoldings.holdings.map((item) => ({
                            ...item,
                            bseId: client.clientCode,
                        }))
                ) ?? []
        } else if (tabValue === 'self') {
            const selfValues = selfHoldings?.customerHoldings?.holdings?.reduce(
                (acc, item) => ({
                    totalValue: acc.totalValue + item.currentValue,
                    investedValue: acc.investedValue + item.amountInvested,
                    amountChange: acc.amountChange + item.oneDayAmountChange,
                }),
                { totalValue: 0, investedValue: 0, amountChange: 0 }
            )
            holdingSummaryValues = {
                totalValue: Number(selfValues?.totalValue?.toFixed(2)) || 0,
                investedValue:
                    Number(selfValues?.investedValue.toFixed(2)) || 0,
                amountChange: Number(selfValues?.amountChange.toFixed(2)) || 0,
                bseId: selfHoldings?.clientCode ?? '',
                xirr:
                    Number(
                        selfHoldings?.customerHoldings?.xirrOverAll?.toFixed(2)
                    ) || 0,
            }
            transactions = selfHoldings?.allTransactions ?? []
            userHoldings =
                selfHoldings?.customerHoldings.holdings.map((item) => ({
                    ...item,
                    bseId: holdingSummaryValues.bseId,
                })) ?? []

            groupedHoldings = userHoldings?.reduce((acc, holding) => {
                if (!acc[holding.folioNumber]) {
                    acc[holding.folioNumber] = []
                }
                acc[holding.folioNumber].push(holding)
                return acc
            }, {} as GroupedHoldings)

            systematicPlanHolding = userHoldings.flatMap((item) =>
                (item.systematicInvestmentResponse || []).map((response) => ({
                    ...response,
                    bseId: item.bseId,
                    folioNumber: item.folioNumber,
                }))
            )
        } else {
            const selectedTabHoldings = dynamicTabs.find(
                (item) => item.label === tabValue || tabValue === 'all'
            )
            const tabHoldingValues =
                selectedTabHoldings?.value?.customerHoldings?.holdings?.reduce(
                    (acc, item) => ({
                        totalValue: acc.totalValue + item.currentValue,
                        investedValue: acc.investedValue + item.amountInvested,
                        amountChange:
                            acc.amountChange + item.oneDayAmountChange,
                    }),
                    { totalValue: 0, investedValue: 0, amountChange: 0 }
                )
            holdingSummaryValues = {
                totalValue: Number(
                    tabHoldingValues?.totalValue?.toFixed(2) || 0
                ),
                investedValue: Number(
                    tabHoldingValues?.investedValue?.toFixed(2) || 0
                ),
                amountChange: Number(
                    tabHoldingValues?.amountChange?.toFixed(2) || 0
                ),
                bseId: selectedTabHoldings?.value?.clientCode ?? '',
                xirr: Number(
                    selectedTabHoldings?.value?.customerHoldings?.xirrOverAll?.toFixed(
                        2
                    ) || 0
                ),
            }
            userHoldings =
                selectedTabHoldings?.value?.customerHoldings?.holdings.map(
                    (item) => ({
                        ...item,
                        bseId: holdingSummaryValues.bseId,
                    })
                ) ?? []
            groupedHoldings = userHoldings?.reduce((acc, holding) => {
                if (!acc[holding.folioNumber]) {
                    acc[holding.folioNumber] = []
                }
                acc[holding.folioNumber].push(holding)
                return acc
            }, {} as GroupedHoldings)

            transactions = selectedTabHoldings?.value?.allTransactions ?? []
            systematicPlanHolding = userHoldings.flatMap((item) =>
                (item.systematicInvestmentResponse || []).map((response) => ({
                    ...response,
                    bseId: item.bseId,
                    folioNumber: item.folioNumber,
                }))
            )
        }
        // if (tabValue === 'joint') {
        //     const jointValues =
        //         jointHoldings?.customerHoldings?.holdings?.reduce(
        //             (acc, item) => ({
        //                 totalValue: acc.totalValue + item.currentValue,
        //                 investedValue: acc.investedValue + item.amountInvested,
        //                 amountChange:
        //                     acc.amountChange + item.oneDayAmountChange,
        //             }),
        //             { totalValue: 0, investedValue: 0, amountChange: 0 }
        //         )
        //     holdingSummaryValues = {
        //         totalValue: Number(jointValues?.totalValue?.toFixed(2)) || 0,
        //         investedValue:
        //             Number(jointValues?.investedValue.toFixed(2)) || 0,
        //         amountChange: Number(jointValues?.amountChange.toFixed(2)) || 0,
        //         bseId: jointHoldings?.clientCode ?? '',
        //         xirr:
        //             Number(
        //                 jointHoldings?.customerHoldings?.xirrOverAll?.toFixed(2)
        //             ) || 0,
        //     }

        //     transactions = jointHoldings?.allTransactions ?? []
        //     userHoldings = jointHoldings?.customerHoldings?.holdings ?? []
        // }
        // if (tabValue === 'minor') {
        //     const minorValues =
        //         minorHoldings?.customerHoldings?.holdings?.reduce(
        //             (acc, item) => ({
        //                 totalValue: acc.totalValue + item.currentValue,
        //                 investedValue: acc.investedValue + item.amountInvested,
        //                 amountChange:
        //                     acc.amountChange + item.oneDayAmountChange,
        //             }),
        //             { totalValue: 0, investedValue: 0, amountChange: 0 }
        //         )
        //     holdingSummaryValues = {
        //         totalValue: Number(minorValues?.totalValue.toFixed(2)) || 0,
        //         investedValue:
        //             Number(minorValues?.investedValue.toFixed(2)) || 0,
        //         amountChange: Number(minorValues?.amountChange.toFixed(2)) || 0,
        //         bseId: minorHoldings?.clientCode ?? '',
        //         xirr:
        //             Number(
        //                 minorHoldings?.customerHoldings?.xirrOverAll?.toFixed(2)
        //             ) || 0,
        //     }

        //     transactions = minorHoldings?.allTransactions ?? []
        //     userHoldings = minorHoldings?.customerHoldings?.holdings ?? []
        // }

        return {
            holdingSummaryValues,
            transactions: transactions ?? [],
            userHoldings: userHoldings ?? [],
            groupedHoldings: groupedHoldings ?? {},
            systematicPlanHolding: systematicPlanHolding ?? [],
        }
    }, [
        dynamicTabs,
        holdings?.overAllXirr,
        holdings?.relatedCustomerTransactionsAndHoldings,
        selfHoldings?.allTransactions,
        selfHoldings?.clientCode,
        selfHoldings?.customerHoldings.holdings,
        selfHoldings?.customerHoldings?.xirrOverAll,
        tabValue,
    ])

    useEffect(() => {
        if (dynamicTabs?.length > 0) {
            setTabValue(
                dynamicTabs[0].label
                // existingHolders.isSelfExisting ? 'self' : dynamicTabs[0].label
            )
        } else {
            setTabValue('self')
        }
    }, [dynamicTabs, existingHolders.isSelfExisting])

    const postToCart = useMutation(
        ['addToCart'],
        (data: IAddToCartRequestMF) =>
            authAxios.post(getApiUrl('addToCart'), data),
        {
            onSuccess: () => {
                sendAuthLink()
                setShowConfirminProgressDialog(true)
                // getCustomerHoldings.refetch()
                // getMFCart.refetch()
                // toast.success('Added to cart')
            },
            onError: (error) => console.log(error),
        }
    )

    const handlePostToCart = (data: IAddToCartRequestMF) => {
        postToCart.mutate(data)
    }

    const getGenerateSystematicInvestmentsReport = useMutation(
        ['generateSystematicInvestmentsReport'],
        (values: SPreportinput) =>
            authAxios.post(
                getApiUrl('generateSystematicInvestmentsReport'),
                values
            ),
        {
            onError: (err) => {
                console.log(err)
            },
        }
    )

    return {
        holdings,
        tabValue,
        setTabValue,
        transactions,
        userHoldings,
        groupedHoldings,
        systematicPlanHolding,
        existingHolders,
        totalHoldings,
        jointHoldings,
        minorHoldings,
        selfHoldings,
        holdingSummaryValues,
        getCustomerHoldings,
        dynamicTabs,
        postToCart,
        showConfirminProgressDialog,
        setShowConfirminProgressDialog,
        handlePostToCart,
        getGenerateSystematicInvestmentsReport,
    }
}
