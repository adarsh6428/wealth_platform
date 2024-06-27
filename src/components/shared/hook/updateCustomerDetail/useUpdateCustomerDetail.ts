import { useMutation } from 'react-query'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import { useCustomerContext } from 'src/providers'
import { BankDetail } from 'src/utilities'
import { IPayloadType, IVarifyPayload } from '../../EditPhoneNoDailog'

export const useUpdateCustomerDetails = () => {
    const { customerData, getCustomer } = useCustomerContext()
    const handleDeleteBankAccount = (id: string) => {
        deleteBankAccount.mutate(id)
    }

    const emailOrMobileNumberChange = useMutation((values: IPayloadType) =>
        authAxios.post(getApiUrl('updateEmailOrMobileNumber'), values)
    )

    const emailOrMobileVarifyOtp = useMutation((values: IVarifyPayload) =>
        authAxios.post(getApiUrl('emailOrMobileVarifyOtp'), values)
    )

    const deleteBankAccount = useMutation(
        ['deleteBank'],
        (bankId: string) =>
            authAxios.delete(
                getApiUrl('deleteBank', {
                    customerId: customerData?.customerId ?? '',
                    bankId: bankId ?? '',
                })
            ),
        {
            onSuccess: () => {
                getCustomer.refetch()
                toast.success('Bank Account Deleted Successfully')
            },
        }
    )

    const handleDefaultBankAcount = (bank: BankDetail) => {
        defaultBankAccount.mutate({
            accHoldername: bank?.accHoldername ?? '',
            bankAccountNo: bank?.bankAccountNo ?? '',
            ifscCode: bank?.ifscCode ?? '',
            customerBankdetailsId: bank?.customerBankdetailsId ?? '',
            accType: bank?.accType ?? 'NA',
            bankName: 'NA',
            customerId: customerData?.customerId ?? '',
            preferredCommunicationMode: 'M',
            isPrimary: true,
            branchAddress: null,
            branchPin: null,
            branchCountry: null,
            branchState: null,
            branchCity: null,
            branchEmail: null,
            micrCode: '',
            branchCode: '',
        })
    }

    const defaultBankAccount = useMutation(
        ['updateCustomerBank'],
        (values: BankDetail) => authAxios.put(getApiUrl('updateBank'), values),
        {
            onSuccess: () => {
                getCustomer.refetch()
                toast.success('Bank Account Updated Successfully')
            },
        }
    )

    return {
        handleDefaultBankAcount,
        handleDeleteBankAccount,
        emailOrMobileNumberChange,
        emailOrMobileVarifyOtp,
    }
}
