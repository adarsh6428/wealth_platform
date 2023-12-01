import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError, AxiosResponse } from 'axios'
import { addDays, format } from 'date-fns'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useCustomerContext } from 'src/providers'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import { mandateRegistrationResolver, yup } from 'src/utilities'

interface IAddMandate {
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

interface ICustomerBankDetails {
    customerBankdetailsId: number
    customerId: number | null
    bankName: string
    bankAccountNo: string
    accHoldername: string
    ifscCode: string
    accType: string
    micrCode: string | null
    branchCode: string | null
    status: string | null
    isprimary: boolean | null
    isdeleted: boolean | null
    addedOn: Date | null
    updatedOn: Date | null
    deletedOn: Date | null
    branchAddress: string | null
    branchPin: string | null
    branchCountry: string | null
    branchState: string | null
    branchCity: string | null
    branchEmail: string | null
    preferredCommunicationMode: string | null
    customer: string
}

interface IMandateDetails {
    mandateId: number
    clientCode: string
    clientName: string
    memberCode: string
    bankName: string
    bankBranch: string
    amount: number
    regnDate: string
    status: string
    umrnNo: string
    remarks: string
    approvedDate: string
    bankAccNo: string
    collectionType: string
    mandateType: string
    uploadDate: string
    startDate: string
    endDate: string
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
    const [isDetailEditable, setIsDetailEditable] = useState(false)
    const { customerData, getCustomer } = useCustomerContext()
    const [isAddingNewBankAccount, setIsAddingNewBankAccount] = useState(false)
    const [mandates, setMandates] = useState<IMandateDetails[]>([])
    const { customerId } = useParams()
    const [searchParam] = useSearchParams()
    const bseClientRegistrationId = searchParam.get('bseId') ?? ''

    const { setMandateDetails, setShowMandateResult } = useMutualFundsContext()
    const { mandateRegistrationSchema } = mandateRegistrationResolver(
        isAddingNewBankAccount
    )
    type TMandateFormSchema = yup.InferType<typeof mandateRegistrationSchema>
    const mandateRegistrationForm = useForm<TMandateFormSchema>({
        resolver: yupResolver(mandateRegistrationSchema),
        defaultValues: {
            name: '',
            maxLimit: 100000,
            // frequency: frequencyOptions[0].label,
            startDate: new Date(),
            endDate: addDays(new Date(), 1),
            paymentMethod: '',
            bankAccount: '',
            newAccount: null,
            id: null,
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
                setMandates(resData.mandateDetails)
            },
            enabled: !!bseClientRegistrationId && !mandates.length,
        }
    )

    const addMandate = useMutation(
        ['addMandate'],
        (data: IAddMandate) => authAxios.post(getApiUrl('addMandate'), data),
        {
            onSuccess: () => {
                getMandatesFromBse.refetch()
                setIsDetailEditable(false)
                setShowMandateResult(true)
                mandateRegistrationForm.reset()
            },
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
    const { watch } = mandateRegistrationForm

    const handleAddBankAccount = () => {
        if (watch('newAccount'))
            addBankAccounts.mutate({
                customerId: customerId ?? '',
                bankDetails: [
                    {
                        accHolderName: watch('newAccount.accHolderName'),
                        bankAccountNo: watch('newAccount.accountNumber'),
                        bankName: watch('newAccount.bankName'),
                        ifscCode: watch('newAccount.ifscCode'),
                        isPrimary: false,
                    },
                ],
            })
    }

    const onMandateFormSubmit = mandateRegistrationForm.handleSubmit(
        (values) => {
            // setActiveFundSetupStep(EFundSetupSteps.nomineeDetails)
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
                    onSuccess: () => {
                        setMandateDetails(values)
                    },
                }
            )
        }
    )

    const bankAccountOptions = useMemo(
        () =>
            customerData.bankDetails?.map((bank) => ({
                label: `${bank.bankName}${bank.bankAccountNo.slice(-4)}`,
                value: bank.customerBankdetailsId,
            })),
        [customerData]
    )

    return {
        mandateRegistrationForm,
        onMandateFormSubmit,
        isAddingNewBankAccount,
        setIsAddingNewBankAccount,
        bankAccountOptions,
        mandates,
        handleAddBankAccount,
        isDetailEditable,
        setIsDetailEditable,
        addMandate,
    }
}
