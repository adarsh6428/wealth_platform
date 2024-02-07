import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useAddClientContext, useLoginStore } from 'src/providers'
import {
    IKYCForm,
    aadhaarRegex,
    panRegex,
    trimCommaAndWhiteSpaces,
    yup,
} from 'src/utilities'
import { getIpAddress } from 'src/utilities/helpers/getIPAddress'

export const useAddKyc = () => {
    const { setClientData } = useAddClientContext()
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
    const { userLoggedInData } = useLoginStore()
    const { updateErrorMessage } = useAddClientContext()
    const form = useForm<IKYCForm>({
        defaultValues: {
            panCardNumber: '',
            aadhaarNumber: '',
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
            authAxios.post(getApiUrl('postDataForAgentKyc'), values),
        {
            onSuccess: (res) => {
                const resData = res.data.response
                setSendOtpResponse({
                    mobileNumber: resData.mobileNumber,
                    refId: resData.refId,
                })
                const newSearchParams = new URLSearchParams(searchParam)
                newSearchParams.set('otpSent', 'true')
                setSearchParam(newSearchParams)
                setTimeRemaining(30)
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

            onError: (error: AxiosError) => {
                updateErrorMessage(error?.message)
            },
        }
    )

    const verifyOtp = useMutation(
        ['otpVerification'],
        (values: { otp: string; refId: string }) =>
            authAxios.get(getApiUrl('agentOtpVerification', values)),
        {
            onSuccess: (response) => {
                const resData = response.data.response
                const { panDetails } = resData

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
    }
}
