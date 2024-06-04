import { yupResolver } from '@hookform/resolvers/yup'
import { Stack, Typography, alpha, useTheme } from '@mui/material'
import { AxiosError } from 'axios'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { IConfirmationDialogProps } from 'src/components'
import { authAxios, getApiUrl } from 'src/http'
import {
    EAddClientSteps,
    useAddClientContext,
    useGlobalContext,
    useLoginStore,
} from 'src/providers'
import {
    IKYCForm,
    aadhaarRegex,
    panRegex,
    trimCommaAndWhiteSpaces,
    yup,
} from 'src/utilities'
import { getIpAddress } from 'src/utilities/helpers/getIPAddress'
import { useCustomerStore } from '.'

export const confirmationDialogConfig: Pick<
    IConfirmationDialogProps,
    'icon' | 'buttonProps' | 'typographyProps'
> = {
    icon: (
        <Stack
            justifyContent="center"
            sx={{
                p: 2,
                borderRadius: '50%',
                width: '60px',
                bgcolor: 'common.redWarning',
            }}
        >
            <img src="/assets/icons/emergency_icon.svg" alt="icon" />
        </Stack>
    ),
    buttonProps: {
        confirmation: {
            variant: 'contained',
            sx: {},
        },

        cancel: {
            variant: 'text',
            sx: {
                color: 'info.light',
            },
        },
    },
    typographyProps: {
        title: {
            variant: 'h5',
            sx: { textAlign: 'center' },
        },
    },
}

export const useAddKyc = () => {
    const theme = useTheme()
    const { setClientData, setActiveStep, resetToKyc } = useAddClientContext()
    const { confirmBeforeAction } = useGlobalContext()
    const { setCustomerId } = useCustomerStore()
    const [timeRemaining, setTimeRemaining] = useState(30)
    const [searchParam, setSearchParam] = useSearchParams()
    const [otp, setOtp] = useState('')
    const [otpError, setOtpError] = useState('')
    const [sendOtpResponse, setSendOtpResponse] = useState<{
        mobileNumber: string
        refId: string
        uniqueID?: string
    }>()
    const isOtpSent =
        searchParam.get('otpSent') && sendOtpResponse?.mobileNumber
    const { loggedInData: userLoggedInData } = useLoginStore()
    const { updateErrorMessage } = useAddClientContext()
    const [searchParams] = useSearchParams()
    const form = useForm<IKYCForm>({
        defaultValues: {
            panCardNumber: searchParams.get('panNumb') ?? '',
            aadhaarNumber: searchParams.get('aadharNumb') ?? '',
            consentForKyc: false,
            panNotAvailable: false,
        },

        mode: 'all',
        resolver: yupResolver(
            yup.object().shape({
                panCardNumber: yup
                    .string()
                    .when('panNotAvailable', ([panNotAvailable], schema) =>
                        panNotAvailable
                            ? schema.notRequired()
                            : schema
                                  .required('PAN is required')
                                  .matches(panRegex, 'Enter valid PAN Number')
                    ),
                aadhaarNumber: yup
                    .string()
                    .required('Aadhaar is required')
                    .matches(aadhaarRegex, 'Enter valid Aadhaar Number'),
                consentForKyc: yup.boolean().required('Consent is required'),
                panNotAvailable: yup.boolean().required(),
            })
        ),
    })

    const [ipAddress, setIpAddress] = useState<string>('')
    useEffect(() => {
        const fetchIpAddress = async () => {
            const result = await getIpAddress()
            setIpAddress(result)
        }

        fetchIpAddress()
    }, [])

    const {
        register,
        handleSubmit,
        watch,
        formState: { isValid },
    } = form

    const sendValuesForKyc = useMutation(
        ['postDataForKyc'],
        (values: Omit<IKYCForm, 'panNotAvailable' | 'consentForKyc'>) =>
            authAxios.post(getApiUrl('postDataForAgentKyc'), {
                ...values,
                callingSource: 'CUSTOMER',
            }),
        {
            onSuccess: (res) => {
                const resData = {
                    ...res.data.response,
                    customerType: res.data.response.customerType ?? 'LEAD',
                }
                setSendOtpResponse({
                    mobileNumber: resData.mobileNumber,
                    refId: resData.refId,
                })
                if (resData.customerId && resData.customerType) {
                    setCustomerId(resData.customerId)
                    if (
                        resData?.customerType?.toUpperCase() === 'PROSPECT' ||
                        resData?.customerType?.toUpperCase() === 'PROPSPECT' // note: expected typo in the response from BE
                    ) {
                        // setActiveStep(EAddClientSteps.personalDetails)
                        searchParam.set('existing', 'PROSPECT')
                        setSearchParam(searchParam)
                        return
                    }
                    searchParam.set('existing', 'LEAD')
                    setSearchParam(searchParam)
                    return
                }
                setOtp('')
                const newSearchParams = new URLSearchParams(searchParam)
                newSearchParams.set('otpSent', 'true')
                setSearchParam(newSearchParams)
                setTimeRemaining(res.data.response.expiryTimer)
                const remainingTimeTimer = setInterval(() => {
                    setTimeRemaining((prevTime) => {
                        if (prevTime - 1 === 0) {
                            clearInterval(remainingTimeTimer)
                            return 0
                        }

                        return prevTime - 1
                    })
                }, 1000)
            },

            onError: (error: AxiosError<Record<string, string>>) => {
                if (
                    error?.response?.status === 400 &&
                    error?.response?.data.errorMsg ===
                        'Invalid ID number or combination of inputs'
                ) {
                    confirmBeforeAction(
                        () => {
                            setActiveStep(EAddClientSteps.personalDetails, {
                                isSkip: 'true',
                            })
                        },
                        {
                            title: 'No existing details found against the KYC & Aadhaar credentials.',
                            confirmText: 'PROCEED WITHOUT KYC',
                            ...confirmationDialogConfig,
                        }
                    )
                }
            },
        }
    )

    const handleAadhaarPanDifferent = () => {
        form.reset({
            aadhaarNumber: '',
            panCardNumber: '',
            consentForKyc: false,
            panNotAvailable: false,
        })
        setSendOtpResponse(undefined)
        resetToKyc()
    }
    const verifyOtp = useMutation(
        ['otpVerification'],
        (values: { otp: string; refId: string }) =>
            authAxios.get(getApiUrl('agentOtpVerification', values)),
        {
            onSuccess: (response) => {
                const resData = response.data.response
                const { panDetails } = resData

                if (
                    !!panDetails &&
                    panDetails.fullName?.toLowerCase() !==
                        resData.fullName?.toLowerCase()
                ) {
                    confirmBeforeAction(
                        () => {
                            handleAadhaarPanDifferent()
                        },
                        {
                            title: 'Cannot proceed further as PAN & Aadhaar Card details are not matching!',
                            confirmText: 'RESTART AGAIN',
                            icon: confirmationDialogConfig.icon,
                            typographyProps: {
                                title: {
                                    textAlign: 'center',
                                    variant: 'h5',
                                },
                            },

                            children: (
                                <Stack direction="column" gap={2}>
                                    <Stack>
                                        <Typography
                                            variant="body1"
                                            color={alpha(
                                                theme.palette.common.white,
                                                0.5
                                            )}
                                        >
                                            Name on PAN
                                        </Typography>
                                        <Typography variant="h6">
                                            {panDetails?.fullName?.toUpperCase()}
                                        </Typography>
                                    </Stack>
                                    <Stack>
                                        <Typography
                                            variant="body1"
                                            color={alpha(
                                                theme.palette.common.white,
                                                0.5
                                            )}
                                        >
                                            Name on Aadhaar
                                        </Typography>
                                        <Typography variant="h6">
                                            {resData?.fullName?.toUpperCase()}
                                        </Typography>
                                    </Stack>
                                </Stack>
                            ),

                            buttonProps: {
                                cancel: {
                                    sx: {
                                        display: 'none',
                                    },
                                },
                                confirmation: {
                                    sx: {
                                        bgcolor: 'common.redWarning',
                                    },
                                },
                            },
                        }
                    )
                    return
                }
                setCustomerId(null)
                setClientData({
                    ...(resData ?? panDetails),
                    aadharNumber:
                        resData.aadharNumber ?? panDetails?.aadharNumber,
                    panNumber: resData.panNumber ?? panDetails?.panNumber,
                    fullName: resData.fullName ?? panDetails?.fullName,
                    // email and mobile number are encrypted
                    mobileNo: '',
                    emailId: '',
                    customerAddresses: (resData.userAddresses?.length > 0
                        ? resData.userAddresses
                        : panDetails.userAddresses
                    )?.map(
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        (item: any) => ({
                            addressType:
                                trimCommaAndWhiteSpaces(item?.addressType) ??
                                'Permanent',
                            addressLine1: trimCommaAndWhiteSpaces(
                                item?.addressLine1
                            ),
                            addressLine2: trimCommaAndWhiteSpaces(
                                item?.addressLine2
                            ),
                            addressLine3: trimCommaAndWhiteSpaces(
                                item?.addressLine3
                            ),
                            addressLine4: trimCommaAndWhiteSpaces(
                                item?.addressLine4
                            ),
                            addressLine5: trimCommaAndWhiteSpaces(
                                item?.addressLine5
                            ),
                            cityName: item?.cityName,
                            stateName: item?.stateName,
                            pinCode: item?.pinCode,
                            countryName: item?.countryName,
                        })
                    ),
                })
                setActiveStep(EAddClientSteps.personalDetails)
            },
            onError: (error: AxiosError) => {
                updateErrorMessage(error?.message)
                setOtpError('Invalid otp')
            },
        }
    )

    const requestClientData = () => {
        if (otp.length !== 6) {
            setOtpError('Enter valid otp')
            return
        }

        verifyOtp.mutate({
            otp: otp ?? '',
            refId: sendOtpResponse?.refId ?? '',
        })
    }

    const requestOtpForKyc = handleSubmit((value) => {
        const { consentForKyc, panNotAvailable, ...filteredValue } = value

        const postBody = {
            ...filteredValue,
            uniqueID: userLoggedInData?.userid,
            ipAddress,
        }
        sendValuesForKyc.mutate(postBody)
    })

    return {
        register,
        handleSubmit,
        watch,
        isValid,
        form,
        otp,
        setOtp,
        otpError,
        setOtpError,
        sendOtpResponse,
        setSendOtpResponse,
        isOtpSent,
        requestOtpForKyc,
        requestClientData,
        timeRemaining,
        verifyOtp,
        sendValuesForKyc,
    }
}
