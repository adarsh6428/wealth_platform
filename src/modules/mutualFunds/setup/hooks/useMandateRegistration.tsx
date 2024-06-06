import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError, AxiosResponse } from 'axios'
import { addDays, format } from 'date-fns'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { useFlutterLoopBack } from 'src/hooks/useFlutterLoopBack'
import { authAxios, getApiUrl } from 'src/http'
import { useCustomerContext, useLoginStore } from 'src/providers'
import { useMFSetupFormContext } from 'src/providers/mutualFunds'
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
    const [searchParams] = useSearchParams()
    const bseClientRegistrationId =
        searchParams.get('bseId') || bseClientDetails?.bseRegistrationId || ''

    const { loggedInData: userLoggedInData } = useLoginStore()

    const { setShowMandateResult } = useMFSetupFormContext()
    const { mandateRegistrationSchema } = mandateRegistrationResolver()
    const { handleExternalSiteRedirect } = useFlutterLoopBack(() => {
        getMandatesFromBse.refetch()
        setIsDetailEditable(false)
        setShowMandateResult(true)
        mandateRegistrationForm.reset()
    })

    const { customer, bankAccountOptions } = useMemo(() => {
        const customer =
            bseClientDetails?.investingFor.toUpperCase() === 'MINOR'
                ? minorDetails
                : customerData

        const bankAccountOptions = customer?.bankDetails?.map((bank) => ({
            label: `${bank.bankAccountNo.slice(-4)}`,
            value: bank.customerBankdetailsId.toString(),
        }))
        return { bankAccountOptions, customer }
    }, [bseClientDetails?.investingFor, customerData, minorDetails])

    type TMandateFormSchema = yup.InferType<typeof mandateRegistrationSchema>
    const mandateRegistrationForm = useForm<TMandateFormSchema>({
        mode: 'all',
        resolver: yupResolver(mandateRegistrationSchema),
        defaultValues: {
            mandatename: '',
            amount: 0,
            // frequency: frequencyOptions[0].label,
            startdate: new Date(),
            enddate: addDays(new Date(), 1),
            mandatetype: '',
            bankAccount: '',
            // newAccount: null,
            bseRegisteredMandateid: null,
            netBankingAuthUrl: null,
            mandateFormUrl: null,
            signedCopyUrl: null,
            mandateSignedFormUrl: null,
        },
    })

    const getMandatesFromBse = useQuery(
        ['getMandateDetailsFromBSEId', bseClientRegistrationId],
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
            enabled:
                !!bseClientRegistrationId &&
                !mandates?.length &&
                !!bseClientDetails?.registeredOnBse &&
                !!bseClientDetails?.isNomineeAuthenticated,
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
            if (!mandateRegistrationForm.watch('mandateFormUrl')) {
                addMandate.mutate(
                    {
                        customerID: customerId ?? '',
                        bseClientRegistrationId,
                        addedBy: userLoggedInData?.userid ?? '',
                        amount: values.amount,
                        customer_bankdetailId: values.bankAccount,
                        bseRegMandateId:
                            values.bseRegisteredMandateid?.toString() ?? null,
                        endDate: format(values.enddate, 'yyyy-MM-dd'),
                        isDeleted: false,
                        mandateName: values.mandatename,
                        mandateType: values.mandatetype,
                        startDate: format(values.startdate, 'yyyy-MM-dd'),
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
        },
        (err) => console.log(err)
    )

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
