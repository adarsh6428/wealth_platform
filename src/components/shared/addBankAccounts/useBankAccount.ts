import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useUpdateAgent } from 'src/AgentManagerModules'
import { authAxios, getApiUrl } from 'src/http'
import { useAddClientContext, useGlobalContext } from 'src/providers'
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
        micrCode: string | null
        preferredCommunicationMode: string
        accType: string
        branchAddress: string | undefined | null
        branchCountry: string | undefined | null
        branchState: string | undefined | null
        branchCity: string | undefined | null
        branchEmail: string | undefined | null
        branchPin: string | undefined | null
        customerId?: string
        customerBankdetailsId?: string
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
    agentId,
    saveAndExitAction,
}: {
    onSuccessAction?: () => void
    customerId?: string
    agentId?: string
    saveAndExitAction?: () => void
}) => {
    const { setIsAddClientOpen } = useAddClientContext()
    const { confirmBeforeAction } = useGlobalContext()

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
            bankAccounts: [],
        },
    })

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
                        bankName: bank.bankName,
                        accountType: bank.accType,
                        micrCode: bank.micrCode,
                        bankAccountHolder: bank.accHoldername,
                        bankAccountNumber: bank.bankAccountNo,
                        ifscCode: bank.ifscCode,
                        bankAddress: bank.branchAddress ?? undefined,
                        branchPin: bank.branchPin ?? undefined,
                        country: bank.branchCountry ?? undefined,
                        state: bank.branchState ?? undefined,
                        city: bank.branchCity ?? undefined,
                        bankEmail: bank.branchEmail ?? undefined,
                        isPrimary: bank.isPrimary,
                        preferredCommunicationMode:
                            bank.preferredCommunicationMode ?? undefined,
                        bankRegId: bank.customerBankdetailsId ?? undefined,
                    })
                )

                bankDetailsForm.reset({
                    primaryBankAccount: bankAccounts?.find(
                        (account) => account.isPrimary
                    )?.id,
                    bankAccounts: bankAccounts.length
                        ? bankAccounts
                        : [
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
                })
            },
            enabled: !!customerId,
        }
    )

    const preExistingBanks = bankDetailsForm
        .watch('bankAccounts')
        ?.filter((item) => item.bankRegId)

    const updateBankAccount = useMutation(
        ['updateBank'],
        (values: IBankAccount['bankDetails'][0]) =>
            authAxios.put(getApiUrl('updateBank'), values)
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

    const handleDeleteBankAccount = (id: string) => {
        deleteBankAccount.mutate(id)
    }

    const makeBankAccount = () => {
        const bankAccountsDetails =
            bankDetailsForm.getValues('bankAccounts')?.reduce(
                (acc, account, index) => {
                    if (!account.bankRegId) {
                        return [
                            ...acc,
                            {
                                bankName: account.bankName,
                                accHoldername: account.bankAccountHolder,
                                bankAccountNo: account.bankAccountNumber,
                                ifscCode: account.ifscCode,
                                isPrimary:
                                    bankDetailsForm.watch(
                                        'primaryBankAccount'
                                    ) === index,
                                micrCode: account.micrCode ?? null,
                                preferredCommunicationMode:
                                    account.preferredCommunicationMode,
                                branchPin: account.branchPin,
                                accType: account.accountType,
                                branchAddress: account.bankAddress,
                                branchCountry: account.country,
                                branchState: account.state,
                                branchCity: account.city,
                                branchEmail: account.bankEmail,
                            },
                        ]
                    }
                    return acc
                },
                [] as IBankAccount['bankDetails']
            ) ?? []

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

    const handleSubmit = (action: 'exit' | 'next') => {
        if (addBankAccounts.isLoading) return
        const submit = bankDetailsForm.handleSubmit(async (values) => {
            if (userType === 'agent') {
                addAgentBankAccounts.mutate({
                    userId: userId ?? '',
                    primaryBankAccount: values.primaryBankAccount ?? 0,
                    bankDetails: makeBankAccount(),
                })
            }
            const newBankAccounts = values?.bankAccounts?.filter(
                (item) => !item.bankRegId
            )
            const addbank = newBankAccounts?.length
                ? addBankAccounts.mutateAsync(
                      {
                          customerId: customerId ?? '',
                          bankDetails: makeBankAccount(),
                      },
                      {
                          onSuccess: () => {
                              if (action === 'next') {
                                  onSuccessAction()
                              } else if (action === 'exit') {
                                  saveAndExitAction?.()
                              }
                          },
                      }
                  )
                : null
            let apiCalls: Promise<AxiosResponse>[] = []
            if (preExistingBanks?.length) {
                apiCalls = (
                    bankDetailsForm.getValues('bankAccounts') ?? []
                )?.reduce((acc, bank) => {
                    if (!bank.bankRegId) return acc
                    return [
                        ...acc,
                        updateBankAccount?.mutateAsync({
                            bankName: bank.bankName,
                            accHoldername: bank.bankAccountHolder,
                            bankAccountNo: bank.bankAccountNumber,
                            ifscCode: bank.ifscCode,
                            isPrimary:
                                bankDetailsForm.watch('primaryBankAccount') ===
                                bank.id,
                            micrCode: bank.micrCode ?? null,
                            preferredCommunicationMode:
                                bank.preferredCommunicationMode,
                            branchPin: bank.branchPin,
                            accType: bank.accountType,
                            branchAddress: bank.bankAddress,
                            branchCountry: bank.country,
                            branchState: bank.state,
                            branchCity: bank.city,
                            branchEmail: bank.bankEmail,
                            customerBankdetailsId: bank.bankRegId ?? '',
                            customerId: customerId ?? '',
                        }),
                    ]
                }, [] as Promise<AxiosResponse>[])
            }
            await Promise.all([addbank, ...apiCalls])
            getBanks.refetch()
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
        openCongDialog,
        handleVerifyAccount,
        isApiCalling: addBankAccounts.isLoading,
    }
}
