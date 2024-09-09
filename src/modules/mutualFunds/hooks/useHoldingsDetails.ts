import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosResponse } from 'axios'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useQuery } from 'react-query'
import { useLocation, useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useHoldingsContext } from 'src/providers'
import {
    IBseClientDetails,
    IBseClientOption,
    Nullable,
    yup,
} from 'src/utilities'

export interface IHoldingDetails {
    clientCode: string
    schemeCode: string
    folioNo: string
}
export interface ITransaction {
    orderType: 'SIP'
    orderDate: '2023-09-09 00:00:00'
    allotmentAmount: 100
    allottedunit: 0.1
}

export const useHoldingsDetails = () => {
    const [bseClientDetails, setBseClientDetails] = useState<
        IBseClientDetails | undefined
    >()
    const [transactions, setTransactions] =
        useState<Nullable<ITransaction[]>>(null)
    const [bseRegisteredDetails, setBseRegisteredDetails] =
        useState<Nullable<IBseClientOption>>(null)
    const { pathname } = useLocation()
    const { BSEStarClientCode, schemeCode, folioNumber } = useParams()
    const { holdingDetails, holdingBySchemeCodeAndFolioNo } =
        useHoldingsContext()

    const form = useForm({
        defaultValues: {
            goalFinancialSecurityLink:
                !holdingDetails?.goal ||
                holdingDetails?.goal?.toLowerCase() === 'independent purchase'
                    ? 'none'
                    : holdingDetails?.goal,
        },
        resolver: yupResolver(
            yup.object({
                goalFinancialSecurityLink: yup.string(),
            })
        ),
    })

    // useEffect(() => {
    //     form.reset({
    //         goalFinancialSecurityLink:
    //             !holdingDetails?.goal ||
    //             holdingDetails?.goal?.toLowerCase() === 'independent purchase'
    //                 ? 'none'
    //                 : holdingDetails?.goal,
    //     })
    // }, [form, holdingDetails?.goal])

    const getBseClientDetails = useQuery(
        ['getBSEClientDetails', BSEStarClientCode],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getBSEClientDetails', {
                    bseId: BSEStarClientCode ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const resData = res.data.response as IBseClientDetails
                setBseClientDetails(resData)
            },
            enabled: !!BSEStarClientCode,
            onError: (err) => console.log(err),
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
        bseClientDetails,
        registeredOnBse:
            !!bseRegisteredDetails?.registeredOnBse &&
            !!bseClientDetails?.isFatcDeclarationDone,
        isAPIsLoading:
            holdingBySchemeCodeAndFolioNo?.isLoading ||
            getUserTransactions.isLoading ||
            getBseRegistrationDetails.isLoading ||
            getBseClientDetails.isLoading,
    }
}
