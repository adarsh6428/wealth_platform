import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useUpdateAgent } from 'src/AgentManagerModules'
import { authAxios, getApiUrl } from 'src/http'
import { useGlobalContext } from 'src/providers'
import { useAddAgentContext } from 'src/providers/addAgent'
import { Nullable, ifscRegex, yup } from 'src/utilities'

interface IBankAccount {
    customerId?: string
    userId?: string
    primaryBankAccount?: number
    bankDetails: {
        accHoldername?: string
        bankAccountNo: string
        ifscCode: string
        customerId?: string
        customerBankdetailsId?: string
        AccType?: string
        bankName?: string
        PreferredCommunicationMode?: string
        isbankverified?: Nullable<boolean>
        BankdetailsId?: Nullable<string>
        UserId?: string
        isPrimary: boolean
    }[]
}

interface IAgentVerifyBank {
    accountHolderName: string
    accountNo: string
    ifscCode: string
}
interface IBankVerificationRes {
    accountNumber: string
    ifsc: string
    accountName: string
    bankResponse: string
    bankTxnStatus: boolean
}
export const useBankAccounts = ({
    onSuccessAction,
    customerId,
    saveAndExitAction,
    setSelectedBankIndex,
}: {
    onSuccessAction: () => void
    customerId?: string
    saveAndExitAction?: () => void
    setSelectedBankIndex: React.Dispatch<React.SetStateAction<number>>
}) => {
    const { setIsAddAgentOpen } = useAddAgentContext()
    const { confirmBeforeAction } = useGlobalContext()

    const { userId } = useParams()
    const { updateAgentDetail } = useUpdateAgent()

    const bankDetailsForm = useForm({
        mode: 'all',
        resolver: yupResolver(
            yup.object().shape({
                primaryBankAccount: yup.number(),
                bankAccounts: yup.array().of(
                    yup.object().shape({
                        bankName: yup.string(),
                        bankAccountNumber: yup
                            .string()
                            .required('Account Number is required')
                            .min(9, 'Invalid bank account number'),
                        ifscCode: yup
                            .string()
                            .required('IFSC Code is required')
                            .matches(ifscRegex, 'Invalid IFSC Code'),
                        isVerified: yup.boolean(),
                        bankAccountHolder: yup.string(),
                        bankRegId: yup.string().nullable(),
                        id: yup.number(),
                        isSaveDisabled: yup.boolean(),
                        isPrimary: yup
                            .boolean()
                            .transform(
                                (originalValue) => originalValue || false
                            ),
                    })
                ),
            })
        ),
        defaultValues: {
            bankAccounts: [],
        },
    })

    const getBanks = useQuery(
        ['getAgentBanks'],
        () =>
            authAxios.get(getApiUrl('getAgentBanks', { userId: userId ?? '' })),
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
                        bankName: bank.bankName,
                        bankRegId: bank.BankdetailsId ?? undefined,
                        isVerified: bank.isbankverified ?? false,
                        isSaveDisabled: true,
                        isPrimary: bank.isPrimary,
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
                                  bankName: '',
                                  ifscCode: '',
                                  isSaveDisabled: true,
                                  bankRegId: null,
                                  isPrimary: false,
                              },
                          ],
                })
                const primaryBank = resData?.bankDetails?.findIndex(
                    (bank) => bank.isPrimary
                )
                bankDetailsForm.setValue(
                    'primaryBankAccount',
                    primaryBank > -1 ? primaryBank : 0
                )
            },
            enabled: !!userId,
        }
    )

    const updateBankAccount = useMutation(
        ['updateAgentBank'],
        (values: IBankAccount['bankDetails'][0]) =>
            authAxios.put(getApiUrl('updateAgentBank'), values),
        {
            onSuccess: () => getBanks.refetch(),
        }
    )

    const deleteBankAccount = useMutation(
        ['deleteAgentBank'],
        (bankId: string) =>
            authAxios.delete(
                getApiUrl('deleteAgentBank', {
                    customerId: customerId ?? '',
                    bankId: bankId ?? '',
                })
            ),
        {
            onSuccess: () => getBanks.refetch(),
        }
    )

    const handleDeleteBankAccount = (id: string) => {
        deleteBankAccount.mutate(id)
    }

    // const makeBankAccount = () => {
    //     const bankAccountsDetails =
    //         bankDetailsForm.getValues('bankAccounts')?.reduce(
    //             (acc, account) => {
    //                 if (!account.bankRegId) {
    //                     return [
    //                         ...acc,
    //                         {
    //                             accHoldername: account.bankAccountHolder,
    //                             AccType: 'NA',
    //                             BankName: 'NA',
    //                             PreferredCommunicationMode: 'NA',
    //                             customerBankdetailsId: account.bankRegId ?? '',
    //                             bankAccountNo: account.bankAccountNumber,
    //                             ifscCode: account.ifscCode,
    //                             BankdetailsId: account?.bankRegId,
    //                         },
    //                     ]
    //                 }
    //                 return acc
    //             },
    //             [] as IBankAccount['bankDetails']
    //         ) ?? []

    //     return bankAccountsDetails
    // }
    const agentBankAccountVerification = useMutation(
        ['bankAccountVerification'],
        (values: IAgentVerifyBank) =>
            authAxios.post(getApiUrl('bankAccountVerification'), values),
        {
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
                // onSuccessAction()
                getBanks.refetch()
                updateAgentDetail.mutate({
                    userId: userId ?? '',
                    loggedUserID: userId ?? '',
                    stagecode: 'BANK',
                })
            },
            onError: (error: AxiosError) => {
                console.log(error)
            },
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

    const handleAddAgentBankAccounts = (
        id: number,
        bankRegId?: Nullable<string>
    ) => {
        if (bankRegId) {
            return updateBankAccount?.mutate({
                accHoldername: bankDetailsForm.watch(
                    `bankAccounts.${id}.bankAccountHolder`
                ),
                bankAccountNo: bankDetailsForm.watch(
                    `bankAccounts.${id}.bankAccountNumber`
                ),
                ifscCode: bankDetailsForm.watch(`bankAccounts.${id}.ifscCode`),
                BankdetailsId: bankRegId,
                AccType: 'NA',
                bankName:
                    bankDetailsForm.watch(`bankAccounts.${id}.bankName`) ??
                    'NA',
                UserId: userId ?? '',
                PreferredCommunicationMode: 'NA',
                isPrimary: bankDetailsForm.watch('primaryBankAccount') === id,
            })
        }
        addAgentBankAccounts.mutate({
            userId: userId ?? '',
            bankDetails: [
                {
                    AccType: 'NA',
                    bankName:
                        bankDetailsForm.watch(`bankAccounts.${id}.bankName`) ??
                        'NA',
                    PreferredCommunicationMode: 'NA',
                    accHoldername: bankDetailsForm.watch(
                        `bankAccounts.${id}.bankAccountHolder`
                    ),
                    bankAccountNo: bankDetailsForm.watch(
                        `bankAccounts.${id}.bankAccountNumber`
                    ),
                    ifscCode: bankDetailsForm.watch(
                        `bankAccounts.${id}.ifscCode`
                    ),
                    isbankverified: true,
                    // isbankverified: bankDetailsForm.watch(
                    //     `bankAccounts.${id}.isVerified`
                    // ),
                    isPrimary:
                        bankDetailsForm.watch('primaryBankAccount') === id,
                },
            ],
        })
    }

    const handleVerifyAccount = (index: number) => {
        getIFSCVerification.mutate(
            bankDetailsForm.watch(`bankAccounts.${index}.ifscCode`),
            {
                onSuccess: (res) => {
                    const resData = res.data.response.result
                    bankDetailsForm.setValue(
                        `bankAccounts.${index}.bankName`,
                        resData.bank
                    )
                    agentBankAccountVerification.mutate(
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
                                        res?.data?.response?.bankResponse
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
                                            defaultValue: resData.accountNumber,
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
                                } else {
                                    toast.error(
                                        res?.data?.response?.bankResponse
                                    )
                                }
                            },
                            onError: () => {
                                bankDetailsForm.setValue(
                                    `bankAccounts.${index}.isVerified`,
                                    true
                                )
                            },
                        }
                    )
                },
                onError: () => {
                    bankDetailsForm.setError(`bankAccounts.${index}.ifscCode`, {
                        message: 'Invalid IFSC Code',
                    })
                },
            }
        )
    }

    const handleSubmit = (action: 'exit' | 'next') => {
        const submit = bankDetailsForm.handleSubmit(
            () => {
                const newBanks = bankDetailsForm
                    .watch('bankAccounts')
                    ?.some((bank) => bank.bankRegId === null)
                if (action === 'next' && newBanks) {
                    confirmBeforeAction(
                        () => {
                            onSuccessAction()
                        },
                        {
                            title: 'Unsaved Changes',
                            description:
                                'You have unsaved changes. Save them before proceeding',
                            confirmText: 'Proceed without saving',
                            cancelText: 'Cancel',
                        }
                    )
                    return
                }
                if (action === 'exit' && newBanks) {
                    confirmBeforeAction(
                        () => {
                            saveAndExitAction?.()
                        },
                        {
                            title: 'Unsaved Changes',
                            description:
                                'You have unsaved changes. Save them before proceeding',
                            confirmText: 'Proceed without saving',
                            cancelText: 'Cancel',
                        }
                    )
                }
                if (action === 'next' && !newBanks) {
                    onSuccessAction()
                }
                if (action === 'exit' && !newBanks) {
                    saveAndExitAction?.()
                }
            },
            (err) => {
                err?.bankAccounts?.forEach?.((error, index) => {
                    if (error) {
                        setSelectedBankIndex(index)
                    }
                })
            }
        )
        submit()
    }

    const onSaveAndExit = async () => {
        const isValid = await bankDetailsForm.trigger()
        if (isValid) {
            handleSubmit('exit')
        } else {
            return confirmBeforeAction(
                () => {
                    setIsAddAgentOpen(false)
                },
                {
                    title: 'Save and Exit?',
                    description:
                        'You have not filled valid details. Your details will not be saved if details are invalid?',
                    confirmText: 'Save and Exit',
                    cancelText: 'Cancel',
                    buttonProps: {
                        confirmation: {
                            variant: 'contained',
                            color: 'error',
                        },
                        cancel: {
                            variant: 'outlined',
                        },
                    },
                    typographyProps: {
                        title: {
                            variant: 'h4',
                        },
                        description: {
                            variant: 'body1',
                        },
                    },
                }
            )
        }
    }

    return {
        bankDetailsForm,
        handleSubmit,
        onSaveAndExit,
        handleDeleteBankAccount,
        handleVerifyAccount,
        agentBankAccountVerification,
        handleAddAgentBankAccounts,
        updateBankAccount,
        addAgentBankAccounts,
    }
}
