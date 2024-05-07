import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosResponse } from 'axios'
import { useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    useCustomerContext,
    useHoldingsContext,
    useLoginStore,
    useMutualFundsContext,
} from 'src/providers'
import {
    IAddToCartRequest,
    IExitLoadDetail,
    Nullable,
    systematicWithdrawalResolver,
} from 'src/utilities'
import { ORDER_TYPE_MAP, getSWPInstallment } from '../..'
import { useExitLoad } from '../../hooks/useExitLoad'
import { useExitLoadData } from '../../hooks/useExitLoadData'
import { ISWPData } from '../type'

export const useSystematicWithdrawal = () => {
    const [swpData, setSwpData] = useState<ISWPData[]>()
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

    const filteredSwpData = useMemo(() => {
        const maxAmountAvailable =
            (exitLoadData?.totalAvailableUnits ?? 0) *
            (holdingDetails?.nav ?? 0)
        return (swpData ?? [])?.filter(
            ({ aswpMinimumInstallmentAmount, aswpMaximumInstallmentAmount }) =>
                maxAmountAvailable >= aswpMinimumInstallmentAmount &&
                maxAmountAvailable <= aswpMaximumInstallmentAmount
        )
    }, [exitLoadData?.totalAvailableUnits, holdingDetails?.nav, swpData])

    const { isAllowed, isUnitSelected } = useMemo(() => {
        const unit = !filteredSwpData.some(
            ({ aswpMultiplierUnits }) => aswpMultiplierUnits === 999999
        )
        const amount = !filteredSwpData.some(
            ({ aswpMultiplierAmount }) => aswpMultiplierAmount === 999999
        )
        const isUnitSelected = unit && amount ? isUnitSelectedState : unit
        return { isAllowed: { unit, amount }, isUnitSelected }
    }, [filteredSwpData, isUnitSelectedState])

    const getSTPData = useQuery(
        ['getSWPDataBySchemeCode', schemeCode],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getSWPDataBySchemeCode', {
                    schemeCode: schemeCode ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                setSwpData(res?.data?.response)
            },
            onError: (error) => console.log(error),
            enabled: !!schemeCode,
        }
    )
    const amountRange = useMemo(() => {
        const range = filteredSwpData?.reduce(
            (prev, curr: ISWPData) => ({
                minimumAmount: Math.min(
                    prev.minimumAmount,
                    curr.aswpMinimumInstallmentAmount
                ),
                maximumAmount: Math.max(
                    prev.maximumAmount,
                    curr.aswpMaximumInstallmentAmount
                ),
            }),
            {
                minimumAmount:
                    filteredSwpData?.[0]?.aswpMinimumInstallmentAmount ?? 0,

                maximumAmount:
                    filteredSwpData?.[0]?.aswpMaximumInstallmentAmount ?? 0,
            }
        )
        const maxAmountAvailable =
            Math.trunc(
                (exitLoadData?.totalAvailableUnits ?? 0) *
                    Math.trunc(holdingDetails?.nav ?? 1) *
                    100
            ) / 100
        return {
            minimumAmount: range.minimumAmount,
            maximumAmount: Math.min(range.maximumAmount, maxAmountAvailable),
        }
    }, [
        exitLoadData?.totalAvailableUnits,
        filteredSwpData,
        holdingDetails?.nav,
    ])

    const form = useForm({
        mode: 'all',
        resolver: yupResolver(
            systematicWithdrawalResolver({
                isUnitSelected,
                swps: filteredSwpData,
                maxAmount: amountRange.maximumAmount,
                minAmount: amountRange.minimumAmount,
                maxUnits:
                    Math.trunc(
                        (amountRange.maximumAmount /
                            (holdingDetails?.nav ?? 0)) *
                            100
                    ) / 100, // TODO: aswpMaximumInstallmentUnits is incorrect from BE
                minUnits:
                    Math.trunc(
                        (amountRange.minimumAmount /
                            (holdingDetails?.nav ?? 0)) *
                            100
                    ) / 100, // TODO: aswpMinimumInstallmentUnits is incorrect from BE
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
        const filteredOptions = filteredSwpData?.filter(
            (sip) =>
                friendlyAmount >= sip?.aswpMinimumInstallmentAmount &&
                friendlyAmount <= sip?.aswpMaximumInstallmentAmount
        )
        const filteredDateOptions = filteredOptions
            ?.find((option) => frequency === option?.aswpFrequency)
            ?.aswpDates?.split(',')

        const frequencyOptions = [
            ...new Set(filteredOptions?.map((option) => option.aswpFrequency)),
        ].map((frequency) => ({
            label: frequency,
            value: frequency,
        }))
        const dateOptions = filteredDateOptions?.map((option) => ({
            label: option,
            value: option,
        }))

        const installmentRange = getSWPInstallment({
            swps: filteredSwpData,
            amount: friendlyAmount,
            frequency: frequency ?? '',
        })

        return { frequencyOptions, dateOptions, installmentRange }
    }, [amount, filteredSwpData, frequency])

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
    const handleSubmit = form.handleSubmit(
        (values) => {
            postToCart.mutate({
                bseregistrationid: BSEStarClientCode ?? '',
                agentId: userLoggedInData?.userid ?? '',
                customerid: customerId ?? '',
                mstarid: holdingDetails?.mstarId ?? '',
                type: 'SWP',
                amount: values.amount ?? 0,
                schemeCode: schemeCode ?? '',
                orderType: ORDER_TYPE_MAP.SWP,
                allRedeem: false,
                bankId: values.bankAccount,
                goalorfinancialsecuritylink: holdingDetails?.goal ?? 'none',
                folioId: '0',
                folionumber: folioNumber ?? null,
                sipdate: values?.date,
                noOfInstallments: values.installments,
                sipfreq: values.frequency,
                dividendreinestmentflag:
                    holdingDetails?.bseschememaster?.dividendreinvestmentflag,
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
        form,
        handleSubmit,
        bankAccountOptions,
        exitLoadData,
        holdingDetails,
        isUnitSelected,
        setIsUnitSelected,
        postToCart,
        exitLoad,
        frequencyOptions,
        dateOptions,
        installmentRange,
        amountRange,
        isAllowed,
        isAPIsLoading:
            getSTPData.isLoading || holdingBySchemeCodeAndFolioNo?.isLoading,
    }
}
