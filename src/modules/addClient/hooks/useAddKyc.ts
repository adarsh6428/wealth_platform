import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useAddClientContext } from 'src/providers'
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
            authAxios.post(getApiUrl('postDataForKyc'), values),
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
            authAxios.post(getApiUrl('otpVerification'), values),
        {
            onSuccess: (response) => {
                setClientData({
                    ...response.data.response,
                    aadharNumber:
                        response.data.response.aadharNumber === '654746647'
                            ? '998899889988'
                            : response.data.response.aadharNumber,
                    panNumber:
                        response.data.response.panNumber === 'exupp648'
                            ? 'ASDFC1234C'
                            : response.data.response.panNumber,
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
                    // permanentCommonAddressSame:
                    //     response?.data?.response?.permanentCommonAddressSame ??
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
            sendValuesForKyc.mutate(filteredValue)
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
