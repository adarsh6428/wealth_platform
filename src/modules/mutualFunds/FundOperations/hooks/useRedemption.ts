import { yupResolver } from '@hookform/resolvers/yup'
import { useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    useCustomerContext,
    useHoldingsContext,
    useLoginStore,
    useMutualFundsContext,
} from 'src/providers'
import { IAddToCartRequest, IExitLoadDetail, Nullable } from 'src/utilities'
import { redeemMFResolver } from 'src/utilities/validation/redeem.resolver'
import { ORDER_TYPE_MAP } from '../..'
import { useExitLoad } from '../../hooks/useExitLoad'
import { useExitLoadData } from '../../hooks/useExitLoadData'

export const useRedemption = () => {
    const [isUnitSelectedState, setIsUnitSelected] = useState(false)
    const [exitLoadDetails, setExitLoadDetails] =
        useState<Nullable<IExitLoadDetail[]>>(null)
    const { sendAuthLink } = useMutualFundsContext()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const { holdingDetails, holdingBySchemeCodeAndFolioNo } =
        useHoldingsContext()
    const { BSEStarClientCode, schemeCode, folioNumber, customerId } =
        useParams()
    const { customerData } = useCustomerContext()

    const { exitLoadData } = useExitLoadData({
        exitLoadDetails,
    })

    const { isAllowed, isUnitSelected } = useMemo(() => {
        const unit =
            holdingDetails?.bseschememaster?.redemptionqtymultiplier !== 999999

        const amount =
            holdingDetails?.bseschememaster?.redemptionamountmultiple !== 999999

        const isUnitSelected = unit && amount ? isUnitSelectedState : unit
        return { isAllowed: { unit, amount }, isUnitSelected }
    }, [
        holdingDetails?.bseschememaster?.redemptionamountmultiple,
        holdingDetails?.bseschememaster?.redemptionqtymultiplier,
        isUnitSelectedState,
    ])

    const form = useForm({
        mode: 'all',
        resolver: yupResolver(
            redeemMFResolver({
                isUnitSelected,
                amountMultiplier:
                    holdingDetails?.bseschememaster?.redemptionamountmultiple ??
                    1,
                unitsMultiplier:
                    holdingDetails?.bseschememaster?.redemptionqtymultiplier ??
                    0.001,
                maxAmount: Math.min(
                    holdingDetails?.bseschememaster?.redemptionamountmaximum ||
                        Infinity,
                    Math.trunc(
                        (exitLoadData?.totalAvailableUnits ?? 0) *
                            Math.trunc(holdingDetails?.nav ?? 0) *
                            100
                    ) / 100
                ),
                minAmount:
                    holdingDetails?.bseschememaster?.redemptionamountminimum ??
                    0,
                maxUnits: Number(
                    holdingDetails?.bseschememaster?.maximumredemptionqty ||
                        exitLoadData?.totalAvailableUnits
                ),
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
    const handleRedemptionSubmit = form.handleSubmit(
        (values) => {
            postToCart.mutate({
                bseregistrationid: BSEStarClientCode ?? '',
                agentId: userLoggedInData?.userid ?? '',
                customerid: customerId ?? '',
                mstarid: holdingDetails?.mstarId ?? '',
                type: 'Redemption',
                amount: values.amount ?? 0,
                schemeCode: schemeCode ?? '',
                orderType: ORDER_TYPE_MAP.Redemption,
                allRedeem: !!values.allRedeem,
                bankId: values.bankAccount,
                goalorfinancialsecuritylink: holdingDetails?.goal ?? 'none',
                folioId: '0',
                folionumber: folioNumber ?? null,
            })
        },
        (err) => {
            console.log({ err, formValues: form.watch() })
        }
    )

    const bankAccountOptions = customerData?.bankDetails?.map((bank) => ({
        label: `${bank.bankName} BANK **${bank.bankAccountNo.slice(-4)}`,
        value: bank.customerBankdetailsId,
    }))

    return {
        isAllowed,
        form,
        handleRedemptionSubmit,
        bankAccountOptions,
        exitLoadData,
        holdingDetails,
        isUnitSelected,
        setIsUnitSelected,
        postToCart,
        exitLoad,
        isAPIsLoading: holdingBySchemeCodeAndFolioNo?.isLoading,
    }
}
