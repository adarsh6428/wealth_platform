import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useUpdateAgent } from 'src/AgentManagerModules'
import { authAxios, getApiUrl } from 'src/http'
import { useAddClientContext } from 'src/providers'
import {
    TBankDetailsSchema,
    addBankSchema,
} from 'src/utilities/validation/addBank.resolver'

interface IBankAccount {
    customerId?: string
    userId?: string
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

interface IAgentVerifyBank {
    accountHolderName: string
    accountNo: string
    ifscCode: string
}
export const useBankAccounts = ({
    onSuccessAction,
    customerId,
}: {
    onSuccessAction: () => void
    customerId: string
}) => {
    const { userId } = useParams()
    const { updateAgentDetail } = useUpdateAgent()
    const [openCongDialog, setOpenCongDialog] = useState<boolean>(false)
    const showHideCongratulationsDialog = () => {
        setOpenCongDialog((prev) => !prev)
    }
    const { userType } = useAddClientContext()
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
    const agentBankAccountVerification = useMutation(
        ['bankAccountVerification'],
        (values: IAgentVerifyBank) =>
            authAxios.post(getApiUrl('bankAccountVerification'), values),
        {
            onSuccess: (res) => {
                toast.success(res?.data?.response?.bankResponse)
            },
            onError: (error: AxiosError) => {
                console.log(error)
            },
        }
    )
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
    const addAgentBankAccounts = useMutation(
        ['postAgentBankAccounts'],
        (values: IBankAccount) =>
            authAxios.post(getApiUrl('postAgentBankAccounts'), values),
        {
            onSuccess: () => {
                onSuccessAction()
                updateAgentDetail.mutate({
                    userId: userId ?? '',
                    loggedUserID: userId ?? '',
                    stagecode: 'APED',
                })

                showHideCongratulationsDialog()
            },
            onError: (error: AxiosError) => {
                console.log(error)
            },
        }
    )

    const handleVerifyAccount = (index: number) => {
        agentBankAccountVerification.mutate({
            accountHolderName:
                bankDetailsForm.getValues(
                    `bankAccounts.${index}.bankAccountHolder`
                ) ?? '',
            accountNo:
                bankDetailsForm.getValues(
                    `bankAccounts.${index}.bankAccountNumber`
                ) ?? '',
            ifscCode:
                bankDetailsForm.getValues(`bankAccounts.${index}.ifscCode`) ??
                '',
        })
    }

    const handleSubmit = bankDetailsForm.handleSubmit((values) => {
        if (userType === 'agent') {
            addAgentBankAccounts.mutate({
                userId: userId ?? '',
                primaryBankAccount: values.primaryBankAccount ?? 0,
                bankDetails: makeBankAccount(),
            })
        } else {
            addBankAccounts.mutate({
                customerId,
                primaryBankAccount: values.primaryBankAccount ?? 0,
                bankDetails: makeBankAccount(),
            })
        }
    })

    return {
        bankDetailsForm,
        handleSubmit,
        handleVerifyAccount,
        openCongDialog,
    }
}
