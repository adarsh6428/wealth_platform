import { useForm } from 'react-hook-form'

export interface ILoginForm {
    phoneNumber: string
    otpValue: string
}
export const useLogin = () => {
    const loginForm = useForm<ILoginForm>({
        defaultValues: {
            phoneNumber: '',
            otpValue: '',
        },
    })
    return {
        loginForm,
    }
}
