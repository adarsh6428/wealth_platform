import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Nullable } from 'src/utilities'

export interface IKYCForm {
    panNumber: Nullable<string>
    panNotAvaibale: boolean
    aadharNumber: Nullable<string>
    consentForKyc: boolean
}
export const useKyc = () => {
    const [openSkipKyc, setOpenSkipKyc] = useState(false)
    const [openSendOtp, setOpenSendOtp] = useState(false)
    const form = useForm<IKYCForm>({
        defaultValues: {
            aadharNumber: null,
            consentForKyc: false,
            panNotAvaibale: false,
            panNumber: null,
        },
    })

    return { ...form, openSkipKyc, setOpenSkipKyc, openSendOtp, setOpenSendOtp }
}
