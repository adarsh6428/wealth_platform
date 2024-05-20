import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import { useCustomerStore } from 'src/modules/addClient/hooks'
import {
    EAddClientSteps,
    useAddClientContext,
    useGlobalContext,
} from 'src/providers'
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
        customerId?: string
        customerBankdetailsId?: string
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
export const useBankAccounts = ({
    onSuccessAction,
    customerId,
    saveAndExitAction,
}: {
    onSuccessAction: () => void
    customerId?: string
    saveAndExitAction?: () => void
}) => {
    const { setIsAddClientOpen } = useAddClientContext()
    const { confirmBeforeAction } = useGlobalContext()
    const bankDetailsForm = useForm<TBankDetailsSchema>({
        resolver: yupResolver(addBankSchema),
        mode: 'all',
        defaultValues: {
            primaryBankAccount: 0,
            bankAccounts: [],
        },
    })
    const { setAddClientStepStore: setAddClientStep } = useCustomerStore()

    const getBanks = useQuery(
        ['getBanks'],
        () =>
            authAxios.get(
                getApiUrl('getBanks', { customerId: customerId ?? '' })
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
                        bankRegId: bank.customerBankdetailsId ?? undefined,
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
            enabled: !!customerId,
        }
    )
    const deleteBankAccount = useMutation(
        ['deleteBank'],
        (bankId: string) =>
            authAxios.delete(
                getApiUrl('deleteBank', {
                    customerId: customerId ?? '',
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
        ['updateCustomerBank'],
        (values: IBankAccount['bankDetails'][0]) =>
            authAxios.put(getApiUrl('updateBank'), values)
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
                customerBankdetailsId: bank?.bankRegId ?? '',
                accType: bank?.accType ?? 'NA',
                bankName: bank?.bankName ?? 'NA',
                customerId: customerId ?? '',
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
        ['bankAccountVerificationAddClient'],
        (values: IAgentVerifyBank) =>
            authAxios.post(getApiUrl('bankAccountVerification'), values)
    )
    const addBankAccounts = useMutation(
        ['postBankAccounts'],
        (values: IBankAccount) =>
            authAxios.post(getApiUrl('postBankAccounts'), values),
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
            customerId: customerId ?? '',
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

    const handleSubmit = (action: 'exit' | 'next') => {
        if (addBankAccounts.isLoading) return
        const submit = bankDetailsForm.handleSubmit(() => {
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
                return
            }
            if (action === 'next') {
                onSuccessAction()
            } else if (action === 'exit') {
                saveAndExitAction?.()
            }
        })
        submit()
    }

    const onSaveAndExit = async () => {
        const isValid = await bankDetailsForm.trigger()
        if (isValid) {
            handleSubmit('exit')
        } else {
            return confirmBeforeAction(
                () => {
                    setIsAddClientOpen(false)
                    setAddClientStep(EAddClientSteps.addBankAccounts)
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
        isApiCalling: addBankAccounts.isLoading,
        handleSaveBank,
        handleRadioChange,
        isFetchingBanks: getBanks.isFetching,
    }
}
