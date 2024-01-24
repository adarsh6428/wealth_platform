import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useAddClientContext, useLoginStore } from 'src/providers'
import { IKYCForm, regEx, yup } from 'src/utilities'
import { getIpAddress } from 'src/utilities/helpers/getIPAddress'

export const useAddKyc = () => {
    const { setClientData, userType, clientData } = useAddClientContext()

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
    const { userId } = useParams()
    const { userLoggedInData } = useLoginStore()
    const { updateErrorMessage, updateErrors } = useAddClientContext()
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
                                  .matches(regEx.pan, 'Enter valid PAN Number')
                    ),
                aadhaarNumber: yup
                    .string()
                    .required('Aadhaar is required')
                    .matches(regEx.aadhaar, 'Enter valid Aadhaar Number'),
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
                const outputData = res.data.response
                setSendOtpResponse({
                    mobileNumber: outputData.mobileNumber,
                    refId: outputData.refId,
                })
                const newSearchParams = new URLSearchParams(searchParam)
                newSearchParams.set('otpSent', 'true')
                setSearchParam(newSearchParams)
            },

            onError: (error: AxiosError) => {
                updateErrorMessage(error?.message)
            },
        }
    )
    const sendValuesForAgentKyc = useMutation(
        ['postDataForAgentKyc'],
        (values: Omit<IKYCForm, 'panNotAvailable' | 'consentForKyc'>) =>
            authAxios.post(getApiUrl('postDataForAgentKyc'), values),
        {
            onSuccess: (res) => {
                const outputData = res.data.response
                setSendOtpResponse({
                    mobileNumber: outputData.mobileNumber,
                    refId: outputData.refId,
                    uniqueID: outputData.uniqueID,
                })
                const newSearchParams = new URLSearchParams(searchParam)
                newSearchParams.set('otpSent', 'true')
                setSearchParam(newSearchParams)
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
                setClientData({
                    ...response.data.response,
                    aadharNumber: response.data.response.aadharNumber,
                    panNumber: response.data.response.panNumber,
                    // email and mobile number are encrypted
                    mobileNo: '',
                    emailId: '',
                    customerAddresses:
                        response.data.response.userAddresses?.map(
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            (item: any) => ({
                                addressType: item?.addressType ?? 'Permanent',
                                addressLine1: item?.addressLine1,
                                addressLine2: item?.addressLine2,
                                addressLine3: '',
                                addressLine4: '',
                                addressLine5: '',
                                cityName: item?.cityName,
                                stateName: item?.stateName,
                                pinCode: item?.pinCode,
                                countryName: item?.countryName,
                            })
                        ),
                    // aadhaarNumber: form.getValues('aadhaarNumber'),
                    // panNumber: form.getValues('panCardNumber'),
                })
            },
            onError: (error: AxiosError) => {
                updateErrorMessage(error?.message)
                setOtpError('Invalid otp')
            },
        }
    )
    const verifyAgentOtp = useMutation(
        ['agentOtpVerification'],
        (values: { otp: string; refId: string }) =>
            authAxios.get(getApiUrl('agentOtpVerification', values)),
        {
            onSuccess: (response) => {
                setClientData({
                    ...response.data.response,
                    // isCommunicationAddSame:
                    //     response?.data?.response?.isCommunicationAddSame ??
                    //     true,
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
        if (userType === 'agent') {
            verifyAgentOtp.mutate({
                otp: otp ?? '',
                refId: sendOtpResponse?.refId ?? '',
            })
        } else {
            verifyOtp.mutate({
                otp: otp ?? '',
                refId: sendOtpResponse?.refId ?? '',
            })
        }
    }

    const requestOtpForKyc = handleSubmit((value) => {
        const { consentForKyc, panNotAvailable, ...filteredValue } = value
        if (userType === 'agent') {
            const postBody = {
                ...filteredValue,
                uniqueID: userId,
                ipAddress,
            }
            sendValuesForAgentKyc.mutate(postBody)
        } else {
            const postBody = {
                ...filteredValue,
                uniqueID: userLoggedInData?.userid,
                ipAddress,
            }
            sendValuesForKyc.mutate(postBody)
        }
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
    }
}
