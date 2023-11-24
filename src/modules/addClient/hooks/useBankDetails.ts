import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useAddClientContext } from 'src/providers'
import {
    TBankDetailsSchema,
    addBankSchema,
} from 'src/utilities/validation/addBank.resolver'

interface IBankAccount {
    customerId: string
    primaryBankAccount: number
    bankDetails: {
        bankName: string
        accountHolderName: string
        bankAccountNo: string
        ifscCode: string
        isPrimary: boolean
        micrCode: string
        branchCode: string | undefined
        accType: string
        bankAddress: string | undefined
        country: string | undefined
        state: string | undefined
        city: string | undefined
        bankEmail: string | undefined
    }[]
}
export const useBankDetails = () => {
    const { updateErrorMessage, setIsDeclarationsOpen } = useAddClientContext()
    const [params, setSearchParams] = useSearchParams()
    const bankDetailsForm = useForm<TBankDetailsSchema>({
        resolver: yupResolver(addBankSchema),
        defaultValues: {
            primaryBankAccount: 0,
            bankAccounts: [
                {
                    bankName: '',
                    accountType: '',
                    micrCode: '',
                    bankAccountHolder: '',
                    bankAccountNumber: '',
                    ifscCode: '',
                    bankAddress: '',
                    branchPin: '',
                    country: '',
                    state: '',
                    city: '',
                    bankEmail: '',
                    isPrimary: false,
                },
            ],
        },
    })

    const makeBankAccount = () => {
        const bankAccountsDetails =
            bankDetailsForm
                .getValues('bankAccounts')
                ?.map((account, index) => ({
                    bankName: account.bankName,
                    accountHolderName: account.bankAccountHolder,
                    bankAccountNo: account.bankAccountNumber,
                    ifscCode: account.ifscCode,
                    isPrimary:
                        bankDetailsForm.watch('primaryBankAccount') === index,
                    micrCode: account.micrCode,
                    branchCode: account.branchPin,
                    accType: account.accountType,
                    bankAddress: account.bankAddress,
                    country: account.country,
                    state: account.state,
                    city: account.city,
                    bankEmail: account.bankEmail,
                })) ?? []
        return bankAccountsDetails
    }

    const addBankAccounts = useMutation(
        ['postBankAccounts'],
        (values: IBankAccount) =>
            authAxios.post(getApiUrl('postBankAccounts'), values),
        {
            onSuccess: (res) => setIsDeclarationsOpen(true),
            onError: (error: AxiosError) => {
                updateErrorMessage(error?.message)
            },
        }
    )

    const handleSubmit = bankDetailsForm.handleSubmit((values) => {
        addBankAccounts.mutate({
            customerId: params.get('id') ?? '',
            primaryBankAccount: values.primaryBankAccount ?? 0,
            bankDetails: makeBankAccount(),
        })
    })

    return { bankDetailsForm, handleSubmit }
}
