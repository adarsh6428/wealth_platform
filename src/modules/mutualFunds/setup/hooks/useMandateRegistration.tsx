import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError, AxiosResponse } from 'axios'
import { addDays, format } from 'date-fns'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { useFlutterLoopBack } from 'src/hooks/useFlutterLoopBack'
import { authAxios, getApiUrl } from 'src/http'
import { useCustomerContext } from 'src/providers'
import {
    useMFSetupFormContext,
    useMutualFundsContext,
} from 'src/providers/mutualFunds'
import { Nullable, mandateRegistrationResolver, yup } from 'src/utilities'

export interface IAddMandate {
    customerID: string
    bseClientRegistrationId: string
    bseRegMandateId: string | null
    mandateName: string
    mandateType: string
    customer_bankdetailId: string
    amount: number
    startDate: string
    endDate: string
    isDeleted: boolean
    addedBy: string | null
}

export interface IMandateDetail {
    amount: number
    mandatetype: string
    mandatename: string
    accountno: string
    accounttype: string
    ifsccode: string
    micrcode: null
    startdate: string
    enddate: string
    addedon: string
    isdeleted: boolean
    status: string
    updatedon: string
    isMandateSuccess: boolean
    requestString: string
    responseString: string
    bseclientRegistrationId: string
    customerId: string
    mandateStatus: string
    bseRegisteredMandateid: number
    mandateId: number
    customerBankId: number
    mandateFormUrl: string
    authUrl: string
    mandateSignedFormUrl: Nullable<string>
    isMandateUploadedToBse: boolean
}

interface IBankAccount {
    customerId: string
    //  primaryBankAccount: number
    bankDetails: {
        bankName: string
        accHolderName: string
        bankAccountNo: string
        ifscCode: string
        isPrimary: boolean
    }[]
}

export const useMandateRegistration = () => {
    const { addMandate, bseClientDetails, minorDetails } =
        useMFSetupFormContext()
    const [isDetailEditable, setIsDetailEditable] = useState(false)
    const { customerData, getCustomer } = useCustomerContext()
    const [isAddingNewBankAccount, setIsAddingNewBankAccount] = useState(false)
    const [mandates, setMandates] = useState<IMandateDetail[]>([])
    const { customerId } = useParams()
    const [searchParam] = useSearchParams()
    const bseClientRegistrationId = searchParam.get('bseId') ?? ''

    const { setShowMandateResult } = useMutualFundsContext()
    const { mandateRegistrationSchema } = mandateRegistrationResolver(
        isAddingNewBankAccount
    )
    const { handleExternalSiteRedirect } = useFlutterLoopBack(() => {
        getMandatesFromBse.refetch()
        setIsDetailEditable(false)
        setShowMandateResult(true)
        mandateRegistrationForm.reset()
    })

    type TMandateFormSchema = yup.InferType<typeof mandateRegistrationSchema>
    const mandateRegistrationForm = useForm<TMandateFormSchema>({
        resolver: yupResolver(mandateRegistrationSchema),
        defaultValues: {
            name: '',
            maxLimit: 0,
            // frequency: frequencyOptions[0].label,
            startDate: new Date(),
            endDate: addDays(new Date(), 1),
            paymentMethod: '',
            bankAccount: '',
            // newAccount: null,
            id: null,
            physicalAuthUrl: null,
            netBankingAuthUrl: null,
            signedCopyUrl: null,
            physicalMandateSignedForm: null,
        },
    })

    const getMandatesFromBse = useQuery(
        ['getMandateDetailsFromBSEId'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getMandateDetailsFromBSEId', {
                    clientCode: bseClientRegistrationId,
                })
            ),
        {
            onSuccess: (res) => {
                const resData = res.data.response

                setMandates(resData)
            },
            enabled: !!bseClientRegistrationId && !mandates?.length,
        }
    )

    const addBankAccounts = useMutation(
        ['postBankAccounts'],
        (values: IBankAccount) =>
            authAxios.post(getApiUrl('postBankAccounts'), values),
        {
            onSuccess: () => {
                getCustomer.refetch()
                setIsAddingNewBankAccount(false)
            },
            onError: (error: AxiosError) => {
                console.log(error)
            },
        }
    )

    // const handleAddBankAccount = () => {
    //     if (watch('newAccount'))
    //         addBankAccounts.mutate({
    //             customerId: customerId ?? '',
    //             bankDetails: [
    //                 {
    //                     accHolderName: watch('newAccount.accHolderName'),
    //                     bankAccountNo: watch('newAccount.accountNumber'),
    //                     bankName: watch('newAccount.bankName'),
    //                     ifscCode: watch('newAccount.ifscCode'),
    //                     isPrimary: false,
    //                 },
    //             ],
    //         })
    // }

    const onMandateFormSubmit = mandateRegistrationForm.handleSubmit(
        (values) => {
            // setActiveFundSetupStep(EFundSetupSteps.nomineeDetails)
            if (!mandateRegistrationForm.watch('physicalAuthUrl')) {
                addMandate.mutate(
                    {
                        customerID: customerId ?? '',
                        bseClientRegistrationId,
                        addedBy: null,
                        amount: values.maxLimit,
                        customer_bankdetailId: values.bankAccount,
                        bseRegMandateId: values.id?.toString() ?? null,
                        endDate: format(values.endDate, 'yyyy-MM-dd'),
                        isDeleted: false,
                        mandateName: values.name,
                        mandateType: values.paymentMethod,
                        startDate: format(values.startDate, 'yyyy-MM-dd'),
                    },
                    {
                        onSuccess: (res) => {
                            const resData: IMandateDetail = res.data.response
                            if (
                                resData.authUrl &&
                                resData.mandatetype.toLowerCase() === 'n'
                            ) {
                                setIsDetailEditable(false)

                                if (window.flutter_inappwebview) {
                                    handleExternalSiteRedirect(resData.authUrl)
                                    return
                                }
                                window.open(resData.authUrl, '_blank')
                            }
                            // mandateRegistrationForm.reset()

                            getMandatesFromBse
                                .refetch()
                                .then(() => setIsDetailEditable(false))
                        },
                    }
                )
            }
        }
    )

    const bankAccountOptions = useMemo(() => {
        const customer =
            bseClientDetails?.investingFor.toUpperCase() === 'MINOR'
                ? minorDetails
                : customerData

        return customer?.bankDetails?.map((bank) => ({
            label: `${bank.bankName}${bank.bankAccountNo.slice(-4)}`,
            value: bank.customerBankdetailsId.toString(),
        }))
    }, [bseClientDetails?.investingFor, customerData, minorDetails])

    return {
        mandateRegistrationForm,
        onMandateFormSubmit,
        isAddingNewBankAccount,
        setIsAddingNewBankAccount,
        bankAccountOptions,
        mandates,
        // handleAddBankAccount,
        isDetailEditable,
        setIsDetailEditable,
        addMandate,
        getMandatesFromBse,
    }
}
