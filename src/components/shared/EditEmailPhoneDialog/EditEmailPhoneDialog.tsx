import { yupResolver } from '@hookform/resolvers/yup'
import { CheckCircle, Close } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Container,
    Dialog,
    DialogTitle,
    Divider,
    IconButton,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { SetStateAction, useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { useUpdateAgent } from 'src/AgentManagerModules'
import { useViewPort } from 'src/hooks'
import {
    useAgentContext,
    useCustomerContext,
    useLoginStore,
} from 'src/providers'
import {
    Nullable,
    emailRegex,
    indianPhoneNumberRegex,
    yup,
} from 'src/utilities'
import { ButtonContainer, Header, PhoneInput, TextInput } from '../..'
import {
    IEmailMobilePayloadType,
    IUserDetailsOtpUpdate,
    IVerifyPayload,
    useEditEmailPhoneDialog,
} from './useEditEmailPhoneDialog'

export const EditPhoneNoDialog = ({
    currentEditPhoneDialog, // 'Email' | 'Phone'
    setCurrentEditPhoneDialog,
    updatingFor,
}: {
    currentEditPhoneDialog: Nullable<string>
    setCurrentEditPhoneDialog: React.Dispatch<SetStateAction<Nullable<string>>>
    updatingFor: 'AGENT' | 'CUSTOMER'
}) => {
    const theme = useTheme()
    const { isMobile } = useViewPort()
    const [otp, setOtp] = useState('')
    const [timeRemaining, setTimeRemaining] = useState(0)
    const [isOtpSent, setIsOtpSent] = useState(false)
    const [emailMobileChangeRes, setEmailMobileChangeRes] =
        useState<Nullable<IUserDetailsOtpUpdate>>()
    const [isEditSuccessDialogOpen, setIsEditSuccessDialogOpen] =
        useState(false)

    const { loggedInData: userLoggedInData } = useLoginStore()
    const { agentDetails } = useAgentContext()
    const { customerData } = useCustomerContext()
    const { requestMobileEmailChange, emailOrMobileChangeVerifyOtp } =
        useEditEmailPhoneDialog()
    const { updateAgentDetail } = useUpdateAgent()

    const mobNumber =
        updatingFor === 'AGENT'
            ? agentDetails?.mobileNumber ?? ''
            : customerData?.mobileNo
    const emailId =
        updatingFor === 'AGENT'
            ? agentDetails?.emailId ?? ''
            : customerData?.emailId

    const editEmailPhoneForm = useForm({
        defaultValues: {
            mobileNumber: '',
            emailId: '',
        },
        resolver: yupResolver(
            yup.object({
                mobileNumber:
                    currentEditPhoneDialog === 'Mobile'
                        ? yup
                              .string()
                              .required('Phone number is required')
                              .matches(
                                  indianPhoneNumberRegex,
                                  'Phone number is not valid'
                              )
                        : yup.string(),
                emailId:
                    currentEditPhoneDialog === 'Email'
                        ? yup
                              .string()
                              .required('Email is required')
                              .matches(emailRegex, 'Email is not valid')
                        : yup.string(),
            })
        ),
    })

    const handleSendOtp = editEmailPhoneForm.handleSubmit(
        (data) => {
            setOtp('')
            const payload: IEmailMobilePayloadType = {
                ...(currentEditPhoneDialog === 'Email'
                    ? { emailId: data.emailId }
                    : { mobileNumber: data.mobileNumber }),
                userId: userLoggedInData?.userid ?? '', // Condition for CustomerId
            }
            requestMobileEmailChange.mutate(payload, {
                onSuccess: (res) => {
                    setEmailMobileChangeRes(res.data.response)
                    setIsOtpSent(true)
                    setTimeRemaining(
                        parseInt(res.data.response.expiryTimer, 10)
                    )
                },
            })
        },
        (err) => console.log(err)
    )

    useEffect(() => {
        let timer: string | number | NodeJS.Timeout | undefined
        if (isOtpSent && timeRemaining > 0) {
            timer = setTimeout(() => {
                setTimeRemaining(timeRemaining - 1)
            }, 1000)
        }
        return () => clearTimeout(timer)
    }, [isOtpSent, timeRemaining])

    const handleVerifyOtp = () => {
        const payload: IVerifyPayload = {
            messageId: emailMobileChangeRes?.refId ?? '',
            otp,
        }
        emailOrMobileChangeVerifyOtp.mutate(payload, {
            onSuccess: () => {
                setIsEditSuccessDialogOpen(true)

                updateAgentDetail.mutate(
                    {
                        ...(currentEditPhoneDialog === 'Email'
                            ? {
                                  emailId:
                                      editEmailPhoneForm.watch('emailId') ?? '',
                              }
                            : {
                                  mobileNumber:
                                      editEmailPhoneForm.watch(
                                          'mobileNumber'
                                      ) ?? '',
                              }),
                        userId: userLoggedInData?.userid ?? '',
                        loggedUserID: userLoggedInData?.userid ?? '',
                    },
                    {
                        onSuccess: () => {
                            setCurrentEditPhoneDialog(null)
                            toast('Updated Details Successfully')
                        },
                    }
                )
            },
        })
    }

    return (
        <>
            <Dialog
                open={!!currentEditPhoneDialog}
                onClose={() => setCurrentEditPhoneDialog(null)}
                fullWidth
                maxWidth="md"
                fullScreen={isMobile}
                PaperProps={{
                    sx: {
                        backgroundColor: 'common.black',
                    },
                }}
            >
                <Header
                    options={{
                        text: {
                            title: `Change ${currentEditPhoneDialog === 'Email' ? 'Email Address' : 'Phone Number'}`,
                            subtitle: customerData?.fullName ?? '',
                        },
                        iconAction: {
                            primary: () => setCurrentEditPhoneDialog(null),
                        },
                    }}
                />

                <EditPhoneNoStyles>
                    <Container>
                        <Box py={3}>
                            <Typography
                                variant="body1"
                                color="common.lightgrey"
                            >
                                {`Current ${currentEditPhoneDialog}`}
                            </Typography>
                            <Typography variant="h6">
                                {currentEditPhoneDialog === 'Email'
                                    ? emailId
                                    : mobNumber}
                            </Typography>
                        </Box>
                        <Divider />
                        <FormProvider {...editEmailPhoneForm}>
                            {currentEditPhoneDialog === 'Mobile' && (
                                <Box py={3}>
                                    <PhoneInput
                                        label="New Phone Number"
                                        name="mobileNumber"
                                        placeholder="Enter phone number"
                                        variant="light"
                                        numericOnly
                                        maxLength={10}
                                        autoComplete="off"
                                    />
                                </Box>
                            )}

                            {currentEditPhoneDialog === 'Email' && (
                                <Box py={3}>
                                    <TextInput
                                        name="emailId"
                                        label="New Email"
                                        placeholder="Enter Email"
                                        variant="light"
                                        maxLength={50}
                                        autoComplete="off"
                                    />
                                </Box>
                            )}

                            <Button
                                sx={{
                                    background: 'none',
                                    border: `1px solid ${theme.palette.info.light}`,
                                    color: theme.palette.info.light,
                                }}
                                fullWidth
                                onClick={handleSendOtp}
                            >
                                CONFIRM WITH OTP
                            </Button>
                            {emailMobileChangeRes && (
                                <Card
                                    sx={{
                                        px: 2,
                                        py: 2.5,
                                        mt: 3,
                                        borderRadius: '18px',
                                    }}
                                >
                                    <Stack
                                        className="login-form-container"
                                        spacing={2}
                                    >
                                        <Typography variant="body1">
                                            OTP sent to the above{' '}
                                            {currentEditPhoneDialog} (Just now)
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
                                        {isOtpSent && !!timeRemaining && (
                                            <Typography
                                                variant="body2"
                                                align="center"
                                            >
                                                {`Resend available in ${timeRemaining} seconds`}
                                            </Typography>
                                        )}
                                        {isOtpSent && timeRemaining === 0 && (
                                            <Button
                                                variant="text"
                                                color="info"
                                                type="button"
                                                onClick={() => {
                                                    setTimeRemaining(
                                                        parseInt(
                                                            emailMobileChangeRes.expiryTimer,
                                                            10
                                                        )
                                                    )
                                                    handleSendOtp()
                                                }}
                                            >
                                                Resend OTP
                                            </Button>
                                        )}
                                    </Stack>
                                </Card>
                            )}
                        </FormProvider>
                        {emailMobileChangeRes && (
                            <ButtonContainer
                                sx={{
                                    position: 'fixed',
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    backgroundColor: 'primary.dark',
                                }}
                            >
                                <Button
                                    variant="contained"
                                    fullWidth
                                    onClick={handleVerifyOtp}
                                    disabled={!emailMobileChangeRes}
                                >
                                    {currentEditPhoneDialog === 'Email'
                                        ? 'Change Email Address'
                                        : 'Change Phone Number'}
                                </Button>
                            </ButtonContainer>
                        )}
                    </Container>
                </EditPhoneNoStyles>
            </Dialog>
            <EditMobileEmailSuccess
                isEditSuccessDialogOpen={isEditSuccessDialogOpen}
                setIsEditSuccessDialogOpen={setIsEditSuccessDialogOpen}
                updatedEmailOrNumber={currentEditPhoneDialog}
            />
        </>
    )
}

// export const EditEmailId = ({
//     isEditEmailDialogOpen,
//     setIsEditEmailDialogOpen,
//     contactDetails,
// }: {
//     isEditEmailDialogOpen: boolean
//     setIsEditEmailDialogOpen: React.Dispatch<SetStateAction<boolean>>
//     contactDetails: string
// }) => {
//     const { isMobile } = useViewPort()
//     const [otp, setOtp] = useState('')
//     const { loggedInData: userLoggedInData } = useLoginStore()
//     const [timeRemaining, setTimeRemaining] = useState(0)
//     const [isOtpSent, setIsOtpSent] = useState<boolean>(false)
//     const [isEditSuccessDialogOpen, setIsEditSuccessDialogOpen] =
//         useState(false)
//     const theme = useTheme()
//     const { customerData } = useCustomerContext()
//     const [emailMobileChangeRes, setEmailMobileChangeRes] =
//         useState<Nullable<IUserDetailsOtpUpdate>>()

//     const { requestMobileEmailChange, emailOrMobileChangeVerifyOtp } =
//         useEditEmailPhoneDialog()

//     const editEmailForm = useForm({
//         defaultValues: {
//             email: '',
//         },
//         resolver: yupResolver(
//             yup.object({
//                 email: yup.string().required('Phone number is required'),
//             })
//         ),
//     })

//     const handleOtp = editEmailForm.handleSubmit((data) => {
//         setOtp('')
//         const payload: IEmailMobilePayloadType = {
//             ...data,
//             userId: userLoggedInData?.userid ?? '',
//         }

//         requestMobileEmailChange.mutate(payload, {
//             onSuccess: (res) => {
//                 setEmailMobileChangeRes(res.data.response)
//                 setIsOtpSent(true)
//                 setTimeRemaining(60)
//             },
//         })
//     })

//     useEffect(() => {
//         let timer: string | number | NodeJS.Timeout | undefined
//         if (isOtpSent && timeRemaining > 0) {
//             timer = setTimeout(() => {
//                 setTimeRemaining(timeRemaining - 1)
//             }, 1000)
//         }
//         return () => clearTimeout(timer)
//     }, [isOtpSent, timeRemaining])

//     const handleVerifyOtp = () => {
//         const payload: IVerifyPayload = {
//             messageId: emailMobileChangeRes?.refId ?? '',
//             otp,
//         }
//         emailOrMobileChangeVerifyOtp.mutate(payload, {
//             onSuccess: () => {
//                 setIsEditSuccessDialogOpen(true)
//                 setIsEditEmailDialogOpen(false)
//             },
//         })
//     }

//     return (
//         <>
//             <Dialog
//                 open={isEditEmailDialogOpen}
//                 onClose={() => setIsEditEmailDialogOpen(false)}
//                 fullWidth
//                 maxWidth="md"
//                 fullScreen={isMobile}
//                 PaperProps={{
//                     sx: {
//                         backgroundColor: 'common.black',
//                     },
//                 }}
//             >
//                 <Header
//                     options={{
//                         text: {
//                             title: 'Change Email Address',
//                             subtitle: customerData?.fullName ?? '',
//                         },
//                         // icon: {
//                         //     secondary: <MoreVert />,
//                         // },
//                         iconAction: {
//                             primary: () => setIsEditEmailDialogOpen(false),
//                         },
//                     }}
//                 />

//                 <Container>
//                     <Box py={3}>
//                         <Typography variant="body1" color="common.lightgrey">
//                             Current Email Address
//                         </Typography>
//                         <Typography variant="h6">{contactDetails}</Typography>
//                     </Box>
//                     <Divider />
//                     <FormProvider {...editEmailForm}>
//                         <Box py={3} width="100%">
//                             <TextInput
//                                 name="email"
//                                 label="New Email"
//                                 placeholder="Enter Email"
//                                 className="input-dark-bg"
//                                 maxLength={50}
//                             />
//                         </Box>

//                         <Button
//                             type="submit"
//                             // variant="contained"
//                             // color="primary"
//                             sx={{
//                                 background: 'none',
//                                 border: `1px solid ${theme.palette.info.light}`,
//                                 color: theme.palette.info.light,
//                             }}
//                             fullWidth
//                             onClick={handleOtp}
//                         >
//                             CONFIRM WITH OTP
//                         </Button>
//                         {emailMobileChangeRes && (
//                             <Card
//                                 sx={{
//                                     px: 2,
//                                     py: 2.5,
//                                     mt: 3,
//                                     borderRadius: '18px',
//                                 }}
//                             >
//                                 <Stack
//                                     className="login-form-container"
//                                     spacing={2}
//                                 >
//                                     <Typography variant="body1">
//                                         OTP sent to the above email (Just now)
//                                     </Typography>
//                                     <MuiOtpInput
//                                         TextFieldsProps={{
//                                             type: 'number',
//                                             className: 'input-otp',
//                                         }}
//                                         length={6}
//                                         value={otp}
//                                         onChange={setOtp}
//                                         gap={1}
//                                     />
//                                     {isOtpSent && !!timeRemaining && (
//                                         <Typography
//                                             variant="body2"
//                                             align="center"
//                                         >
//                                             {`Resend available in ${timeRemaining}
//                                         seconds`}
//                                         </Typography>
//                                     )}
//                                     {isOtpSent && timeRemaining === 0 && (
//                                         <Button
//                                             variant="text"
//                                             color="info"
//                                             type="submit"
//                                             onClick={handleOtp}
//                                         >
//                                             Resend Otp
//                                         </Button>
//                                     )}
//                                 </Stack>
//                             </Card>
//                         )}
//                     </FormProvider>
//                     <ButtonContainer
//                         sx={{
//                             position: 'fixed',
//                             bottom: 0,
//                             left: 0,
//                             right: 0,
//                             backgroundColor: 'primary.dark',
//                         }}
//                     >
//                         <Button
//                             variant="contained"
//                             fullWidth
//                             onClick={handleVerifyOtp}
//                             disabled={!emailMobileChangeRes}
//                         >
//                             CHANGE EMAIL
//                         </Button>
//                     </ButtonContainer>
//                 </Container>
//             </Dialog>
//             <EditMobileEmailSuccess
//                 isEditSuccessDialogOpen={isEditSuccessDialogOpen}
//                 setIsEditSuccessDialogOpen={setIsEditSuccessDialogOpen}
//                 updatedEmailOrNumber="email"
//             />
//         </>
//     )
// }

export const EditMobileEmailSuccess = ({
    isEditSuccessDialogOpen,
    setIsEditSuccessDialogOpen,
    updatedEmailOrNumber,
}: {
    isEditSuccessDialogOpen: boolean
    setIsEditSuccessDialogOpen: React.Dispatch<SetStateAction<boolean>>
    updatedEmailOrNumber: Nullable<string>
}) => {
    const { isMobile } = useViewPort()
    return (
        <Dialog
            open={isEditSuccessDialogOpen}
            onClose={() => setIsEditSuccessDialogOpen(false)}
            fullWidth
            maxWidth="md"
            fullScreen={isMobile}
            PaperProps={{
                sx: {
                    backgroundColor: 'common.black',
                },
            }}
        >
            <DialogTitle>
                <Stack
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                    gap={2}
                >
                    {/* <Typography variant="h5">Change Email Address</Typography> */}
                    <IconButton
                        onClick={() => {
                            setIsEditSuccessDialogOpen(false)
                        }}
                    >
                        <Close />
                    </IconButton>
                </Stack>
            </DialogTitle>

            <Container>
                <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    height="80vh"
                >
                    <Box
                        display="flex"
                        flexDirection="column"
                        alignItems="center"
                    >
                        <CheckCircle
                            sx={{ color: '#268653', fontSize: '54px' }}
                        />
                        <Box textAlign="center">
                            <Typography variant="h6">
                                {updatedEmailOrNumber === 'Email'
                                    ? 'Email Address updated successfully!'
                                    : 'Mobile Number updated successfully!'}
                            </Typography>

                            <Typography fontSize={14}>
                                {`All further ${
                                    updatedEmailOrNumber === 'Email'
                                        ? 'emails'
                                        : 'SMS'
                                }
                                will be re-directed to the new ${
                                    updatedEmailOrNumber === 'Email'
                                        ? 'Email'
                                        : 'Phone Number'
                                }.`}
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Dialog>
    )
}

const EditPhoneNoStyles = styled(Box)(({ theme }) => ({
    '.css-1nrlq1o-MuiFormControl-root': {
        width: '100%',
    },
}))
