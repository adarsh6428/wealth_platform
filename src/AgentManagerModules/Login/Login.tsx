import { yupResolver } from '@hookform/resolvers/yup'
import { Box, Typography } from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { CountrySelect, PasswordInput, TextInput } from 'src/components'
import { AgentOnboardingLoginStyles } from 'src/modules/AgentOnboardingLogin'
import { yup } from 'src/utilities'

export const AdminLogin = () => {
    const [isOtpSent, setIsOtpSent] = useState<boolean>(false)
    const [otp, setOtp] = useState<string>('')

    const form = useForm({
        defaultValues: {
            usernameEmail: '',
            passwordField: '',
        },
        resolver: yupResolver(
            yup.object({
                usernameEmail: yup
                    .string()
                    .required('Username / Email is required'),
                passwordField: yup.string().required('Password is required'),
            })
        ),
    })

    const onFormSubmit = form.handleSubmit((data) => {
        console.log(data)
        setIsOtpSent(true)
    })

    return (
        <AgentOnboardingLoginStyles>
            <Box
                width="100%"
                component="img"
                className="cover-img-container"
                src="/assets/images/agent-manager-login.png"
            />
            <Box className="login-page-container">
                <FormProvider {...form}>
                    <CountrySelect />
                    <Box className="custom-form">
                        <Typography className="form-page-title">
                            Login to
                            <br />
                            WealthRight
                        </Typography>
                        <form
                            className="login-form-container"
                            onSubmit={onFormSubmit}
                        >
                            {isOtpSent ? (
                                <>
                                    <Typography>
                                        A 6-digit OTP has been sent across to
                                        your login email address.
                                    </Typography>
                                    <MuiOtpInput
                                        TextFieldsProps={{
                                            type: 'number',
                                            className: 'input-otp',
                                        }}
                                        length={6}
                                        value={otp}
                                        onChange={setOtp}
                                        gap={1}
                                    />
                                    <button
                                        className="submit-btn"
                                        type="submit"
                                    >
                                        Login
                                    </button>
                                </>
                            ) : (
                                <>
                                    <TextInput
                                        label="Username / Email Address"
                                        name="usernameEmail"
                                        className="input-dark-bg"
                                        placeholder="Enter Username / Email Address"
                                    />
                                    <PasswordInput
                                        name="passwordField"
                                        label="Password"
                                        className="input-dark-bg"
                                        placeholder="Enter Password"
                                        maxLength={20}
                                    />
                                    <button
                                        className="submit-btn"
                                        type="submit"
                                    >
                                        Send OTP
                                    </button>
                                </>
                            )}
                        </form>
                    </Box>
                </FormProvider>
            </Box>
        </AgentOnboardingLoginStyles>
    )
}
