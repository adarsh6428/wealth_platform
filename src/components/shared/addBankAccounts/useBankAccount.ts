import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import {
    TBankDetailsSchema,
    addBankSchema,
} from 'src/utilities/validation/addBank.resolver'

interface IBankAccount {
    customerId: string
    primaryBankAccount: number
    bankDetails: {
        bankName: string
        accHolderName: string
        bankAccountNo: string
        ifscCode: string
        isPrimary: boolean
        micrCode: string | null
        preferredCommunicationMode: string
        branchCode: string | undefined | null
        accType: string
        bankAddress: string | undefined | null
        country: string | undefined | null
        state: string | undefined | null
        city: string | undefined | null
        bankEmail: string | undefined | null
    }[]
}
export const useBankAccounts = ({
    onSuccessAction,
    customerId,
}: {
    onSuccessAction: () => void
    customerId: string
}) => {
    const bankDetailsForm = useForm<TBankDetailsSchema>({
        resolver: yupResolver(addBankSchema),
        defaultValues: {
            primaryBankAccount: 0,
            bankAccounts: [
                {
                    id: 1,
                    bankName: '',
                    accountType: '',
                    micrCode: null,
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
                    accHolderName: account.bankAccountHolder,
                    bankAccountNo: account.bankAccountNumber,
                    ifscCode: account.ifscCode,
                    isPrimary:
                        bankDetailsForm.watch('primaryBankAccount') === index,
                    micrCode: account.micrCode ?? null,
                    preferredCommunicationMode:
                        account.preferredCommunicationMode,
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
            onSuccess: () => onSuccessAction(),
            onError: (error: AxiosError) => {
                console.log(error)
            },
        }
    )

    const handleSubmit = bankDetailsForm.handleSubmit((values) => {
        addBankAccounts.mutate({
            customerId,
            primaryBankAccount: values.primaryBankAccount ?? 0,
            bankDetails: makeBankAccount(),
        })
    })

    return { bankDetailsForm, handleSubmit }
}
