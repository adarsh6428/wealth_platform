import { yupResolver } from '@hookform/resolvers/yup'
import axios from 'axios'
import { compareAsc } from 'date-fns'
import { useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { useDebounce } from 'src/hooks'
import { authAxios, getApiUrl } from 'src/http'
import {
    useCustomerContext,
    useLoginStore,
    useMutualFundsContext,
} from 'src/providers'
import { IAddToCartRequest, Nullable } from 'src/utilities'
import { redeemMFResolver } from 'src/utilities/validation/redeem.resolver'
import { IHoldingDetailsResp } from '.'
import { IExitLoadDetail } from '../redemption'

export const useRedemption = () => {
    const [isUnitSelected, setIsUnitSelected] = useState(false)
    const [holdingDetails, setHoldingDetails] = useState<IHoldingDetailsResp>()
    const [exitLoadDetails, setExitLoadDetails] =
        useState<Nullable<IExitLoadDetail[]>>(null)
    const { sendAuthLink } = useMutualFundsContext()
    const { userLoggedInData } = useLoginStore()
    const { BSEStarClientCode, schemeCode, folioNumber, customerId } =
        useParams()
    const { customerData } = useCustomerContext()

    const exitLoadData = useMemo(() => {
        if (!exitLoadDetails) return null
        const total = exitLoadDetails.reduce(
            (acc, { lockedUnits, avaialableUnits, remainingUnits }) => ({
                totalLockedUnits: acc.totalLockedUnits + lockedUnits,
                totalRemainingUnits: acc.totalRemainingUnits + remainingUnits,
                totalAvailableUnits: acc.totalAvailableUnits + avaialableUnits,
            }),
            {
                totalLockedUnits: 0,
                totalRemainingUnits: 0,
                totalAvailableUnits: 0,
            }
        )
        return total
    }, [exitLoadDetails])

    const form = useForm({
        mode: 'all',
        resolver: yupResolver(
            redeemMFResolver({
                isUnitSelected,
                amountMultiplier: holdingDetails?.redemptionamountmultiple ?? 0,
                unitsMultiplier: holdingDetails?.redemptionqtymultiplier ?? 0,
                maxAmount:
                    holdingDetails?.redemptionamountmaximum ||
                    Math.trunc(
                        (exitLoadData?.totalAvailableUnits ?? 0) *
                            (holdingDetails?.nav ?? 0)
                    ),
                minAmount: holdingDetails?.redemptionamountminimum ?? 0,
                maxUnits: Number(
                    holdingDetails?.maximumredemptionqty ||
                        exitLoadData?.totalAvailableUnits
                ),
                minUnits: holdingDetails?.minimumredemptionquantity ?? 0,
            })
        ),
    })

    const [units, amount] = useWatch({
        control: form.control,
        name: ['units', 'amount'],
    })

    const debouncedUnit = useDebounce(units, 500)
    const debouncedAmount = useDebounce(amount, 500)

    const postToCart = useMutation(
        ['addToCart'],
        (data: IAddToCartRequest) =>
            authAxios.post(getApiUrl('addToCart'), data),
        {
            onSuccess: () => {
                sendAuthLink()
                getExitLoad.refetch()
                holdingBySchemeCodeAndFolioNo.refetch()
            },
            onError: (error) => console.log(error),
        }
    )
    const handleRedemptionSubmit = form.handleSubmit(
        (values) => {
            console.log({ data: values })
            postToCart.mutate({
                bseregistrationid: BSEStarClientCode ?? '',
                agentId: userLoggedInData?.userid ?? '',
                customerid: customerId ?? '',
                mstarid: holdingDetails?.mstarId ?? '',
                type: 'Lumpsum',
                amount: values.amount ?? 0,
                schemeCode: schemeCode ?? '',
                orderType: 'Redemption',
                allRedeem: !!values.allRedeem,
                bankId: values.bankAccount,
                // goalorfinancialsecuritylink: holdingDetails?.goal ?? 'none',
                // folioId: folioNumber ?? '0',
            })
        },
        (err) => {
            console.log({ err, formValues: form.watch() })
        }
    )

    const getExitLoad = useQuery(
        ['postExitLoad', !isUnitSelected ? debouncedAmount : debouncedUnit],
        () =>
            axios.post(getApiUrl('postExitLoad'), {
                clientCode: BSEStarClientCode,
                folioNo: folioNumber,
                schemeCode: schemeCode ?? '',
                amount: isUnitSelected ? null : debouncedAmount || 0,
                units: !isUnitSelected ? null : debouncedUnit || 0,
            }),
        {
            onSuccess: (res) => {
                const resData = res.data.response as IExitLoadDetail[]
                setExitLoadDetails(
                    resData
                        ?.slice()
                        .sort((a, b) =>
                            compareAsc(
                                new Date(a.orderdate),
                                new Date(b.orderdate)
                            )
                        )
                )
            },
            enabled: !!BSEStarClientCode && !!schemeCode && !!folioNumber,
        }
    )

    const holdingBySchemeCodeAndFolioNo = useQuery(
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
            },
            onError: (error) => console.log(error),
            enabled: !!BSEStarClientCode && !!schemeCode && !!folioNumber,
        }
    )

    const bankAccountOptions = customerData?.bankDetails?.map((bank) => ({
        label: `${bank.bankName} BANK **${bank.bankAccountNo.slice(-4)}`,
        value: bank.customerBankdetailsId,
    }))

    return {
        units,
        postToCart,
        isUnitSelected,
        setIsUnitSelected,
        form,
        handleRedemptionSubmit,
        bankAccountOptions,
        exitLoadData,
        holdingDetails,
        exitLoadDetails,
    }
}

const mockdata = [
    {
        schemeCode: 'HSBFD-DR',
        folioNo: '697890876',
        orderdate: '2023-09-09T00:00:00',
        ordertype: 'SIP',
        transactionType: 'P',
        units: 60,
        exitPercentage: 3,
        redeemedUnits: 2,
        remainingUnits: 58,
        lockedUnits: 0,
        avaialableUnits: 58,
    },
]
