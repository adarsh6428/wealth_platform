import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { ICheckOtp, IKYCForm } from 'src/utilities'
import { fakeApiCall } from 'src/utilities/helpers/fake.helper'

export const useCheckOtp = () => {
    const handleSubmit = useForm<ICheckOtp>()
    const checkOtpForm = useForm<ICheckOtp>({
        defaultValues: {
            otp: '',
        },
    })

    return {
        registerOtp: checkOtpForm.register,
        watchOtp: checkOtpForm.watch,
        setOtp: checkOtpForm.setValue,
        handleOtpSubmit: handleSubmit.handleSubmit,
    }
}

export const useKyc = () => {
    const [openSkipKyc, setOpenSkipKyc] = useState(false)
    const [openSendOtp, setOpenSendOtp] = useState(false)
    const [isSummaryEditable, setIsSummaryEditable] = useState(false)
    const [showSummary, setShowSummary] = useState(false)
    const handleSubmit = useForm<IKYCForm>()
    const form = useForm<IKYCForm>({
        defaultValues: {
            aadhaarNumber: null,
            consentForKyc: false,
            panNotAvailable: false,
            panNumber: null,
        },
    })

    const onKycSubmit = form.handleSubmit(async (data) => {
        setOpenSendOtp(true)
        await fakeApiCall(data)
        console.log('submit kyx', data)
    })
    const onCheckOtpSubmit = (data: ICheckOtp) => {
        setShowSummary(true)
        setOpenSendOtp(false)
        console.log('otp validating')
    }

    return {
        ...form,
        openSkipKyc,
        isSummaryEditable,
        setIsSummaryEditable,
        showSummary,
        setShowSummary,
        setOpenSkipKyc,
        openSendOtp,
        setOpenSendOtp,
        onKycSubmit,
        onCheckOtpSubmit,
        handleKycSubmit: handleSubmit.handleSubmit,
    }
}
