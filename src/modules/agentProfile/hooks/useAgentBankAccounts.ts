import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import {
    TBankDetailsSchema,
    addBankSchema,
} from 'src/utilities/validation/addBank.resolver'

interface IBankAccount {
    customerId?: string
    userId?: string
    primaryBankAccount?: number
    bankDetails: {
        bankName: string
        accHoldername: string
        bankAccountNo: string
        ifscCode: string
        isPrimary: boolean
        preferredCommunicationMode: string
        accType: string
        UserId?: string
        BankdetailsId?: string
        isbankverified: boolean
    }[]
}
interface IBankVerificationRes {
    accountNumber: string
    ifsc: string
    accountName: string
    bankResponse: string
    bankTxnStatus: boolean
}

interface IAgentVerifyBank {
    accountHolderName: string
    accountNo: string
    ifscCode: string
}
export const useAgentBankAccounts = () => {
    const { agentId } = useParams()

    const bankDetailsForm = useForm<TBankDetailsSchema>({
        resolver: yupResolver(addBankSchema),
        mode: 'all',
        defaultValues: {
            primaryBankAccount: 0,
            bankAccounts: [],
        },
    })

    const getBanks = useQuery(
        ['getAgentBanks'],
        () =>
            authAxios.get(
                getApiUrl('getAgentBanks', { userId: agentId ?? '' })
            ),
        {
            onSuccess: (res) => {
                const resData: {
                    bankDetails: IBankAccount['bankDetails']
                } = res.data.response

                const bankAccounts = resData?.bankDetails?.map(
                    (bank, index) => ({
                        id: index,
                        bankAccountHolder: bank.accHoldername,
                        bankAccountNumber: bank.bankAccountNo,
                        ifscCode: bank.ifscCode,
                        bankRegId: bank.BankdetailsId ?? undefined,
                        isVerified: bank.isbankverified ?? true,
                        isSaveDisabled: true,
                        isPrimary: bank.isPrimary,
                        accType: bank.accType,
                        bankName: bank.bankName,
                    })
                )
                bankDetailsForm.reset({
                    bankAccounts: bankAccounts.length
                        ? bankAccounts
                        : [
                              {
                                  id: 0,
                                  bankAccountHolder: '',
                                  bankAccountNumber: '',
                                  ifscCode: '',
                                  bankName: '',
                                  isSaveDisabled: true,
                                  bankRegId: null,
                                  isPrimary: true,
                                  isVerified: false,
                              },
                          ],
                })
                const primaryBank = resData?.bankDetails?.findIndex(
                    (bank) => bank.isPrimary
                )
                bankDetailsForm.setValue('primaryBankAccount', primaryBank)
            },
            enabled: !!agentId,
        }
    )
    const deleteBankAccount = useMutation(
        ['deleteAgentBank'],
        (bankId: string) =>
            authAxios.delete(
                getApiUrl('deleteAgentBank', {
                    customerId: agentId ?? '',
                    bankId: bankId ?? '',
                })
            ),
        {
            onSuccess: () => {
                getBanks.refetch()
                toast.success('Bank Account Deleted Successfully')
            },
        }
    )
    const updateBankAccount = useMutation(
        ['updateAgentBank'],
        (values: IBankAccount['bankDetails'][0]) =>
            authAxios.put(getApiUrl('updateAgentBank'), values)
    )

    const handleRadioChange = (value: number) => {
        bankDetailsForm.setValue('primaryBankAccount', Number(value))
        const bank = bankDetailsForm
            .getValues('bankAccounts')
            ?.find((bank) => bank.id === value)
        updateBankAccount.mutate(
            {
                accHoldername: bank?.bankAccountHolder ?? '',
                bankAccountNo: bank?.bankAccountNumber ?? '',
                ifscCode: bank?.ifscCode ?? '',
                BankdetailsId: bank?.bankRegId ?? '',
                accType: bank?.accType ?? 'NA',
                bankName: bank?.bankName ?? 'NA',
                UserId: agentId ?? '',
                preferredCommunicationMode: 'M',
                isPrimary: true,
                isbankverified: !!bank?.isVerified,
            },
            {
                onSuccess: () => getBanks.refetch(),
            }
        )
    }

    const handleDeleteBankAccount = (id: string) => {
        deleteBankAccount.mutate(id)
    }

    const bankAccountVerification = useMutation(
        ['bankAccountVerification'],
        (values: IAgentVerifyBank) =>
            authAxios.post(getApiUrl('bankAccountVerification'), values)
    )
    const addBankAccounts = useMutation(
        ['postAgentBankAccounts'],
        (values: IBankAccount) =>
            authAxios.post(getApiUrl('postAgentBankAccounts'), values),
        {
            onError: (error: AxiosError) => {
                console.log(error)
            },
            onSuccess: () => getBanks.refetch(),
        }
    )
    const getIFSCVerification = useMutation(
        ['getIFSCVerification'],
        (id: string) =>
            authAxios.get(
                getApiUrl('getIFSCVerification', {
                    ifsc: id,
                })
            )
    )
    const handleSaveBank = (id: number) => {
        addBankAccounts.mutate({
            userId: agentId ?? '',
            bankDetails: [
                {
                    accHoldername:
                        bankDetailsForm.watch(
                            `bankAccounts.${id}.bankAccountHolder`
                        ) ?? 'NA',
                    bankAccountNo: bankDetailsForm.watch(
                        `bankAccounts.${id}.bankAccountNumber`
                    ),
                    ifscCode: bankDetailsForm.watch(
                        `bankAccounts.${id}.ifscCode`
                    ),
                    isbankverified: !!bankDetailsForm.watch(
                        `bankAccounts.${id}.isVerified`
                    ),
                    accType:
                        bankDetailsForm.watch(`bankAccounts.${id}.accType`) ||
                        'NA',
                    bankName:
                        bankDetailsForm.watch(`bankAccounts.${id}.bankName`) ||
                        'NA',
                    preferredCommunicationMode: 'M',
                    isPrimary:
                        bankDetailsForm.watch(`bankAccounts.${id}.isPrimary`) ??
                        false,
                },
            ],
        })
    }

    const handleVerifyAccount = (index: number) => {
        const currentBankAcc = bankDetailsForm.watch(
            `bankAccounts.${index}.bankAccountNumber`
        )
        const checkExisting =
            (bankDetailsForm
                .watch('bankAccounts')
                ?.filter((item) => item.bankAccountNumber === currentBankAcc)
                .length ?? 0) > 1

        if (checkExisting) {
            toast('Account Number Already Exists')
        } else {
            getIFSCVerification.mutate(
                bankDetailsForm.watch(`bankAccounts.${index}.ifscCode`),
                {
                    onSuccess: (res) => {
                        const resData = res.data.response.result
                        bankDetailsForm.setValue(
                            `bankAccounts.${index}.bankName`,
                            resData.bank
                        )
                        bankAccountVerification.mutate(
                            {
                                accountHolderName: 'NA',
                                accountNo:
                                    bankDetailsForm.getValues(
                                        `bankAccounts.${index}.bankAccountNumber`
                                    ) ?? '',
                                ifscCode:
                                    bankDetailsForm.getValues(
                                        `bankAccounts.${index}.ifscCode`
                                    ) ?? '',
                            },
                            {
                                onSuccess: (res) => {
                                    const resData: IBankVerificationRes =
                                        res?.data?.response
                                    if (resData?.bankTxnStatus) {
                                        toast.success(
                                            // res?.data?.response?.bankResponse
                                            'Bank account verified successfully.'
                                        )
                                        bankDetailsForm.setValue(
                                            `bankAccounts.${index}.bankAccountHolder`,
                                            resData.accountName
                                        )

                                        bankDetailsForm.setValue(
                                            `bankAccounts.${index}.isVerified`,
                                            true
                                        )
                                        bankDetailsForm.setValue(
                                            `bankAccounts.${index}.isSaveDisabled`,
                                            false
                                        )
                                        bankDetailsForm.resetField(
                                            `bankAccounts.${index}.bankAccountNumber`,
                                            {
                                                defaultValue:
                                                    resData.accountNumber,
                                                keepDirty: false,
                                            }
                                        )
                                        bankDetailsForm.resetField(
                                            `bankAccounts.${index}.ifscCode`,
                                            {
                                                defaultValue: resData.ifsc,
                                                keepDirty: false,
                                            }
                                        )
                                        handleSaveBank(index)
                                    } else {
                                        toast.error(
                                            res?.data?.response?.bankResponse
                                        )
                                    }
                                },
                            }
                        )
                    },
                    onError: () => {
                        bankDetailsForm.setError(
                            `bankAccounts.${index}.ifscCode`,
                            {
                                message: 'Invalid IFSC Code',
                            }
                        )
                    },
                }
            )
        }
    }

    return {
        bankDetailsForm,
        handleDeleteBankAccount,
        handleVerifyAccount,
        handleSaveBank,
        handleRadioChange,
        isFetchingBanks: getBanks.isFetching,
        isSaveBankStatus:
            getIFSCVerification.isLoading ||
            bankAccountVerification.isLoading ||
            addBankAccounts.isLoading,
    }
}
