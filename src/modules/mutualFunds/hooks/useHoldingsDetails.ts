import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosResponse } from 'axios'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useQuery } from 'react-query'
import { useLocation, useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { IBseClientOption, Nullable, yup } from 'src/utilities'

export interface IHoldingDetailsResp {
    mstarId: string
    amountInvested: number
    currentValue: number
    folioNo: string
    goal: string
    maximumredemptionqty: null
    minimumredemptionquantity: number
    nav: number
    oneDayAmountChange: number
    orderType: string[]
    redemptionAllowed: string
    redemptionamountmaximum: number
    redemptionamountminimum: number
    redemptionamountmultiple: number
    redemptionqtymultiplier: number
    returns: number
    schemeName: string
    units: number
    xirr: number
}

export interface IHoldingDetails {
    clientCode: string
    schemeCode: string
    folioNo: string
}
export interface ITransaction {
    orderType: 'SIP'
    orderDate: '2023-09-09 00:00:00'
    allotmentAmount: 100
}

export const useHoldingsDetails = () => {
    const [holdingDetails, setHoldingDetails] = useState<IHoldingDetailsResp>()
    const [transactions, setTransactions] =
        useState<Nullable<ITransaction[]>>(null)
    const [bseRegisteredDetails, setBseRegisteredDetails] =
        useState<Nullable<IBseClientOption>>(null)
    const { pathname } = useLocation()
    const { customerId, BSEStarClientCode, schemeCode, folioNumber } =
        useParams()

    const form = useForm({
        defaultValues: {
            goalFinancialSecurityLink: 'none',
        },
        resolver: yupResolver(
            yup.object({
                goalFinancialSecurityLink: yup.string(),
            })
        ),
    })

    const getHoldingBySchemeCodeAndFolioNo = useQuery(
        ['HoldingBySchemeCodeAndFolioNo'],
        () =>
            authAxios.post(getApiUrl('HoldingBySchemeCodeAndFolioNo'), {
                clientCode: BSEStarClientCode ?? '',
                schemeCode: schemeCode ?? '',
                folioNo: folioNumber ?? '',
            }),
        {
            onSuccess: (res) => {
                const resData = res.data.response as IHoldingDetailsResp
                setHoldingDetails(resData)
                form.reset({
                    goalFinancialSecurityLink:
                        !resData?.goal ||
                        resData?.goal?.toLowerCase() === 'independent purchase'
                            ? 'none'
                            : resData?.goal,
                })
            },
            onError: (error) => console.log(error),
            enabled:
                pathname.includes('details') &&
                !!BSEStarClientCode &&
                !!schemeCode &&
                !!folioNumber,
        }
    )
    const getUserTransactions = useQuery(
        ['getUserTransactions'],
        () =>
            authAxios.post(getApiUrl('getUserTransactions'), {
                clientCode: BSEStarClientCode ?? '',
                schemeCode: schemeCode ?? '',
                folioNo: folioNumber ?? '',
            }),
        {
            onSuccess: (res) => {
                setTransactions(res.data.response)
            },
            onError: (error) => console.log(error),
            enabled:
                pathname.includes('details') &&
                !!BSEStarClientCode &&
                !!schemeCode &&
                !!folioNumber,
        }
    )

    const getBseRegistrationDetails = useQuery(
        ['getBseRegistrationData', BSEStarClientCode],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getBseRegistrationData', {
                    bseClientCode: BSEStarClientCode ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const resData = res.data?.response as IBseClientOption[]
                setBseRegisteredDetails(resData?.[0] ?? null)
            },
            enabled: !!BSEStarClientCode,
            onError: (err) => console.log(err),
        }
    )

    const uniqueTransactions = useMemo(
        () =>
            transactions?.reduce((acc, curr) => {
                const isPresent = acc.find(
                    (item) =>
                        item.orderDate === curr.orderDate &&
                        item.orderType === curr.orderType &&
                        item.allotmentAmount === curr.allotmentAmount
                )
                if (!isPresent) {
                    acc.push(curr)
                }
                return acc
            }, [] as ITransaction[]),
        [transactions]
    )

    return {
        form,
        holdingDetails,
        transactions: uniqueTransactions,
        registeredOnBse: bseRegisteredDetails?.registeredOnBse ?? false,
    }
}
