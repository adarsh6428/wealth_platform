import { yupResolver } from '@hookform/resolvers/yup'
import { Box, OutlinedInput, Typography, styled } from '@mui/material'
import { useForm } from 'react-hook-form'
import { InputWrapper } from 'src/components'
import { indianPhoneNumberRegex, yup } from 'src/utilities'

export const AgentOnboardingLogin = () => {
    const {
        handleSubmit,
        register,
        formState: { errors },
    } = useForm({
        defaultValues: {
            phoneNumber: '',
        },
        resolver: yupResolver(
            yup.object({
                phoneNumber: yup
                    .string()
                    .matches(
                        indianPhoneNumberRegex,
                        'Phone number is not valid'
                    ),
            })
        ),
    })

    const onFormSubmit = (data: { phoneNumber?: string }) => {
        console.log(data.phoneNumber)
    }

    return (
        <AgentOnboardingLoginStyles>
            <Box className="cover-img-container" />
            <Box className="login-page-container">
                <img
                    src="/public/assets/images/logo.svg"
                    className="logo"
                    alt="WealthRight Logo"
                />
                <Typography className="form-page-title">
                    Login to
                    <br />
                    WealthRight
                </Typography>

                <form
                    className="login-form-container"
                    onSubmit={handleSubmit(onFormSubmit)}
                >
                    <InputWrapper label="Phone Number">
                        <OutlinedInput
                            {...register('phoneNumber')}
                            type="text"
                            className="input-dark-bg"
                            placeholder="Enter Phone Number"
                        />
                        {errors.phoneNumber && (
                            <span className="error-text">
                                {errors.phoneNumber.message}
                            </span>
                        )}
                    </InputWrapper>
                    <button type="submit">Send OTP</button>
                </form>
            </Box>
        </AgentOnboardingLoginStyles>
    )
}

const AgentOnboardingLoginStyles = styled(Box)(({ theme }) => ({
    display: 'grid',
    gridTemplateColumns: '1fr',
    minHeight: '100vh',
    background: '#003A4A',
    [theme.breakpoints.up('md')]: {
        gridTemplateColumns: '3fr 2fr',
    },
    '.error-text': {
        margin: 0,
        color: theme.palette.error.main,
        fontSize: '13px',
    },
    '.cover-img-container': {
        display: 'none',
        [theme.breakpoints.up('md')]: {
            background: `url('/public/assets/images/AgentOnBoardingLogin.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'block',
        },
    },
    '.login-page-container': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        '& .logo': {
            width: 80,
        },
        '& .form-page-title': {
            fontSize: 40,
            fontWeight: 900,
            textAlign: 'center',
        },
        '& .login-form-container': {
            display: 'flex',
            flexDirection: 'column',
            marginTop: theme.spacing(2),
            marginBottom: theme.spacing(10),
            padding: theme.spacing(1.5),
            borderRadius: theme.spacing(2),
            background: theme.palette.common.black,
            gap: theme.spacing(2),
            '& .input-dark-bg input': {
                border: `2px solid ${theme.palette.common.white}`,
                borderRadius: theme.spacing(1),
                '&:focus': {
                    outline: 'none',
                },
            },
            '& button': {
                padding: '12px',
                background: theme.palette.info.dark,
                color: theme.palette.common.white,
                border: 0,
                fontSize: '1em',
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
                fontWeight: 700,
                fontFamily: 'Inter',
                borderRadius: '32px',
            },
        },
    },
}))
