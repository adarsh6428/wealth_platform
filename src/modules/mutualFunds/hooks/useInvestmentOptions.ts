import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError, AxiosResponse } from 'axios'
import { useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useQuery } from 'react-query'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import {
    Goal,
    IClientGoals,
    TLumpSumInvestmentSchema,
    TSipInvestmentSchema,
    getInvestOptionsLumpSumSchema,
    getInvestOptionsSIPSchema,
} from 'src/utilities'
import { useMinimumSipLumpsum } from '.'

export interface IFolioDetails {
    id: number
    folionumber: string
    amcname: string
    addeddate: string
    updateddate: string
    groupid: number
    mobile: string
    email: string
    bseclientcode: string
    goal: string
}

interface IMandateDetails {
    label: string
    value: number
    amount: number
}

const initialMandate: IMandateDetails = {
    label: 'New Mandate Requested',
    value: 0,
    amount: 0,
}

export const useInvestmentOptions = () => {
    const { investmentOptionsDetails, addToCart, fundDetails } =
        useMutualFundsContext()
    const [searchParam] = useSearchParams()
    const { customerId, fundId, goalId } = useParams()
    const bseId = searchParam.get('bseId')
    const {
        maximumLumpsumAmount,
        maximumSipAmount,
        minimumLumpsumAmount,
        minimumSipAmount,
    } = useMinimumSipLumpsum()

    const [selectedTab, setSelectedTab] = useState<'SIP' | 'Lumpsum'>('SIP')
    const [goals, setGoals] = useState<Goal[]>()

    const [mandates, setMandates] = useState<IMandateDetails[]>([
        initialMandate,
    ])
    const [folios, setFolios] = useState<IFolioDetails[]>()

    const sipForm = useForm<TSipInvestmentSchema>({
        resolver: yupResolver(
            getInvestOptionsSIPSchema(
                minimumSipAmount,
                maximumSipAmount,
                investmentOptionsDetails?.sips ?? []
            )
        ),
        defaultValues: {
            date: '',
            frequency: '',
            folio: '',
            mandate: '',
            goal: goalId ?? '',
        },
    })

    const lumpsumForm = useForm<TLumpSumInvestmentSchema>({
        resolver: yupResolver(
            getInvestOptionsLumpSumSchema(
                minimumLumpsumAmount,
                maximumLumpsumAmount,
                investmentOptionsDetails?.lumpsums ?? []
            )
        ),
        defaultValues: {
            folio: '',
            mandate: '',
            goal: goalId ?? '',
        },
    })
    const navigate = useNavigate()

    const getClientGoals = useQuery(
        ['getGoals'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getGoals', { customerId: customerId ?? '' })
            ),

        {
            onSuccess: (res) => {
                const resData: IClientGoals = res?.data.response
                const filteredGoals = resData.goalsDetails.filter(
                    (goal, index, self) =>
                        index ===
                        self.findIndex((item) => item.goalId === goal.goalId)
                )

                setGoals(filteredGoals)
            },
            onError: (error: AxiosError) => console.log(error),
            enabled: !goals && !!customerId,
        }
    )

    const getMandates = useQuery(
        ['getMandates', bseId],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getMandates', { bseClientCode: bseId ?? '' })
            ),
        {
            onSuccess: (res) => {
                res?.data?.response?.map(
                    (mandate: {
                        amount: number
                        mandataregistrationid: number
                        mandatename: string
                    }) =>
                        setMandates((prev) => [
                            ...prev,
                            {
                                label: mandate?.mandatename,
                                value: mandate?.mandataregistrationid,
                                amount: mandate?.amount,
                            },
                        ])
                )
            },
            onError: (error) => console.log(error),
            enabled: mandates?.length === 1 && !!bseId,
        }
    )
    const getFolioDetails = useQuery(
        ['getFolios'],
        () =>
            authAxios.post(getApiUrl('getFolios'), {
                bseClientCode: bseId ?? '',
                goalId: goalId ?? null,
                mStarId: fundId ?? '',
            }),
        {
            onSuccess: (res) => {
                const resData = res.data.response

                setFolios(resData)
            },
            onError: (error) => console.log(error),
            enabled: !folios && !!customerId && !!fundId,
        }
    )

    const amount = useWatch({
        control: sipForm.control,
        name: 'amount',
    })
    const sipFrequency = useWatch({
        control: sipForm.control,
        name: 'frequency',
    })
    const { sipFrequencyOptions, sipDateOptions } = useMemo(() => {
        const filteredOptions = investmentOptionsDetails?.sips?.filter(
            (sip) =>
                amount >= sip?.sipminimuminstallmentamount &&
                amount <= sip?.sipmaximuminstallmentamount
        )
        const filteredDateOptions = filteredOptions
            ?.find((option) => sipFrequency === option?.sipfrequency)
            ?.sipdates?.split(',')

        const sipFrequencyOptions = [
            ...new Set(filteredOptions?.map((option) => option.sipfrequency)),
        ].map((frequency) => ({
            label: frequency,
            value: frequency,
        }))
        const sipDateOptions = filteredDateOptions?.map((option) => ({
            label: option,
            value: option,
        }))

        return { sipFrequencyOptions, sipDateOptions }
    }, [investmentOptionsDetails?.sips, amount, sipFrequency])

    const handleInvestNow = () => {
        addToMutualFundCart(() =>
            navigate(`/${customerId}/mutual-funds/cart/${bseId}`)
        )
    }

    // const handleSipFormSubmit = sipForm.handleSubmit((values) => {
    //     navigate(`/${customerId}/mutual-funds/cart/${bseId}`)
    // })

    // const handleLumpsumFormSubmit = lumpsumForm.handleSubmit((values) => {
    //     navigate(`/${customerId}/mutual-funds/cart/${bseId}`)
    // })

    const addToMutualFundCart = (successCallback?: () => void) => {
        if (selectedTab === 'SIP') {
            const folioNumber =
                folios?.find(
                    ({ id }) =>
                        sipForm.watch('folio')?.toString() === id?.toString()
                )?.folionumber ?? null
            addToCart(
                {
                    fundName: fundDetails?.fundName,
                    fundId,
                    folioNumber,
                    investmentType: selectedTab,
                    bseregistrationid: bseId ?? '',
                    formValues: {
                        amount: sipForm.watch('amount'),
                        date: sipForm.watch('date') || undefined,
                        frequency: sipForm.watch('frequency'),
                        installments: sipForm.watch('installments'),
                        folio: sipForm.watch('folio'),
                        goal: sipForm.watch('goal'),
                        mandate: sipForm.watch('mandate'),
                        // mandate: '1',
                        dividendreinestmentflag:
                            fundDetails?.dividendReInvestmentOptions ?? '',
                    },
                },
                successCallback
            )
        } else if (selectedTab === 'Lumpsum') {
            const folioNumber =
                folios?.find(
                    ({ id }) =>
                        lumpsumForm.watch('folio')?.toString() ===
                        id?.toString()
                )?.folionumber ?? null
            addToCart(
                {
                    fundName: fundDetails?.fundName,
                    fundId,
                    folioNumber,
                    investmentType: selectedTab,
                    bseregistrationid: bseId ?? '',
                    formValues: {
                        amount: lumpsumForm.watch('amount'),
                        folio: lumpsumForm.watch('folio'),
                        goal: lumpsumForm.watch('goal'),
                        // mandate: '1',
                        mandate: lumpsumForm.watch('mandate'),
                        dividendreinestmentflag:
                            fundDetails?.dividendReInvestmentOptions ?? '',
                    },
                },
                successCallback
            )
        }
    }

    const goalOptions = useMemo(
        () => [
            ...(goals?.map((goal) => ({
                label: goal?.goalName,
                value: goal?.goalId,
            })) ?? []),
            { label: 'None (Independent Purchase)', value: 'none' },
        ],

        [goals]
    )

    const folioOptions = useMemo(
        () => [
            ...(folios?.map((folio) => ({
                label: folio?.folionumber,
                value: folio?.id,
            })) ?? []),
            { label: 'New Folio Requested', value: 0 },
        ],
        [folios]
    )

    const selectedMandate =
        selectedTab === 'SIP'
            ? parseFloat(sipForm.watch('mandate'))
            : parseFloat(lumpsumForm.watch('mandate'))

    const filteredMandateAmount = mandates?.find(
        (item) => item.value === selectedMandate
    )

    const investingAmount =
        selectedTab === 'SIP'
            ? sipForm.watch('amount')
            : lumpsumForm.watch('amount')

    return {
        sipForm,
        lumpsumForm,
        // handleSipFormSubmit,
        // handleLumpsumFormSubmit,
        sipFrequencyOptions,
        sipDateOptions,
        mandates,
        folios,
        selectedTab,
        setSelectedTab,
        addToMutualFundCart,
        handleSubmit: handleInvestNow,
        goalOptions,
        folioOptions,
        filteredMandateAmount,
        investingAmount,
        customerId,
        bseId,
    }
}
