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
    LabelWithValue,
    TLumpSumInvestmentSchema,
    TSipInvestmentSchema,
    getInvestOptionsLumpSumSchema,
    getInvestOptionsSIPSchema,
} from 'src/utilities'
import { useMinimumSipLumpsum, useSIPInstallmentRange } from '.'

interface IFolioDetails {
    customerid: string
    folioNumber: string
    mstarid: string
    amcName: string
}

export const useInvestmentOptions = () => {
    const { investmentOptionsDetails, addToCart, funds } =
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
    const { maximumInstallmentNo, minimumInstallmentNo } =
        useSIPInstallmentRange()

    const [mandates, setMandates] = useState<LabelWithValue<string | number>[]>(
        [
            {
                label: 'New Mandate Requested',
                value: 0,
            },
        ]
    )
    const [folios, setFolios] = useState<LabelWithValue<string | number>[]>([
        {
            label: 'New Folio Requested',
            value: 0,
        },
    ])

    const sipForm = useForm<TSipInvestmentSchema>({
        resolver: yupResolver(
            getInvestOptionsSIPSchema(
                minimumSipAmount,
                maximumSipAmount,
                investmentOptionsDetails?.sips ?? [],
                maximumInstallmentNo,
                minimumInstallmentNo
            )
        ),
        defaultValues: {
            date: '',
            frequency: '',
            folio: '',
            mandate: '',
            goal: goalId ?? '',
            // dividendOption: '',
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
            // dividendOption: '',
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
        ['getMandates'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getMandates', { customerId: customerId ?? '' })
            ),
        {
            onSuccess: (res) => {
                res?.data?.response?.map(
                    (mandate: {
                        mandataregistrationid: number
                        mandatename: string
                    }) =>
                        setMandates((prev) => [
                            ...prev,
                            {
                                label: mandate?.mandatename,
                                value: mandate?.mandataregistrationid,
                            },
                        ])
                )
            },
            onError: (error) => console.log(error),
            enabled: mandates?.length === 1 && !!customerId,
        }
    )
    const getFolioDetails = useQuery(
        ['getFolios'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getFolios', {
                    customerId: customerId ?? '',
                    fundId: fundId ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                res?.data?.response?.map((folio: IFolioDetails) =>
                    setFolios((prev) => [
                        ...prev,
                        {
                            label: folio?.folioNumber,
                            value: folio?.folioNumber,
                        },
                    ])
                )
            },
            onError: (error) => console.log(error),
            enabled: folios?.length === 1 && !!customerId && !!fundId,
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
            ?.filter((option) => sipFrequency === option?.sipfrequency)[0]
            ?.sipdates?.split(',')

        const sipFrequencyOptions = filteredOptions?.map((option) => ({
            label: option?.sipfrequency,
            value: option?.sipfrequency,
        }))
        const sipDateOptions = filteredDateOptions?.map((option) => ({
            label: option,
            value: option,
        }))

        return { sipFrequencyOptions, sipDateOptions }
    }, [investmentOptionsDetails?.sips, amount, sipFrequency])

    const fund = funds?.find((fund) => fund.mStarID === fundId)

    const handleInvestNow = () => {
        addToMutualFundCart(() =>
            navigate(`/${customerId}/mutual-funds/cart?bseId=${bseId}`)
        )
    }

    const handleSipFormSubmit = sipForm.handleSubmit((values) => {
        navigate(`/${customerId}/mutual-funds/cart`)
    })

    const handleLumpsumFormSubmit = lumpsumForm.handleSubmit((values) => {
        navigate(`/${customerId}/mutual-funds/cart`)
    })
    const addToMutualFundCart = (successCallback?: () => void) => {
        if (selectedTab === 'SIP')
            addToCart(
                {
                    fundName: fund?.fundName,
                    fundId,
                    investmentType: selectedTab,
                    formValues: {
                        amount: sipForm.watch('amount'),
                        date: sipForm.watch('date'),
                        frequency: sipForm.watch('frequency'),
                        installments: sipForm.watch('installments'),
                        folio: sipForm.watch('folio'),
                        goal: sipForm.watch('goal'),
                        // mandate: sipForm.watch('mandate'),
                        mandate: '1',
                        dividendreinestmentflag: sipForm.watch(
                            'dividendreinestmentflag'
                        ),
                    },
                },
                successCallback
            )
        else if (selectedTab === 'Lumpsum')
            addToCart(
                {
                    fundName: fund?.fundName,
                    fundId,
                    investmentType: selectedTab,
                    formValues: {
                        amount: lumpsumForm.watch('amount'),
                        folio: lumpsumForm.watch('folio'),
                        goal: lumpsumForm.watch('goal'),
                        mandate: '1',
                        // mandate: lumpsumForm.watch('mandate'),
                        dividendreinestmentflag: lumpsumForm.watch(
                            'dividendreinestmentflag'
                        ),
                    },
                },
                successCallback
            )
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

    return {
        sipForm,
        lumpsumForm,
        handleSipFormSubmit,
        handleLumpsumFormSubmit,
        sipFrequencyOptions,
        sipDateOptions,
        mandates,
        folios,
        selectedTab,
        setSelectedTab,
        addToMutualFundCart,
        handleSubmit: handleInvestNow,
        goalOptions,
    }
}
