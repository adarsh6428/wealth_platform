import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useAddAgentContext } from 'src/providers/addAgent'
import { IKYCForm, aadhaarRegex, panRegex, yup } from 'src/utilities'
import { getIpAddress } from 'src/utilities/helpers/getIPAddress'

interface IUserAddress {
    addressType: string
    addressLine1: string
    addressLine2: string
    addressLine3: string
    addressLine4: string
    addressLine5: string
    cityName: string
    stateName: string
    pinCode: string
    countryName: string
}
export const useAddAgentKyc = ({
    setTimeRemaining,
}: {
    setTimeRemaining: React.Dispatch<React.SetStateAction<number>>
}) => {
    const { setAgentData, userType, AgentData } = useAddAgentContext()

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
    const { updateErrorMessage, updateErrors } = useAddAgentContext()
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

    const sendValuesForAgentKyc = useMutation(
        ['postDataForAgentKyc'],
        (values: Omit<IKYCForm, 'panNotAvailable' | 'consentForKyc'>) =>
            authAxios.post(getApiUrl('postDataForAgentKyc'), {
                ...values,
                callingSource: 'USER',
            }),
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
                setTimeRemaining(outputData.expiryTimer)
            },

            onError: (error: AxiosError) => {
                updateErrorMessage(error?.message)
            },
        }
    )

    const updateAgent = useMutation(
        ['updateAgent'],
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (values: any) => authAxios.post(getApiUrl('updateAgent'), values),
        {
            onError: (error: AxiosError) => {
                updateErrorMessage(error?.message)
            },
        }
    )

    const sha256 = async (mobileNumberHash: string) => {
        const encoder = new TextEncoder()
        const data = encoder.encode(mobileNumberHash)
        const hashBuffer = await crypto.subtle.digest('SHA-256', data)

        const hashArray = Array.from(new Uint8Array(hashBuffer))
        const hashHex = hashArray
            .map((byte) => byte.toString(16).padStart(2, '0'))
            .join('')
        return hashHex
    }

    const hashMobileNumberMatch = async (
        mobileNumber: string,
        aadharMobileHash: string,
        aadharLastDigit: string
    ) => {
        let hashNumber = await sha256(mobileNumber)

        if (parseInt(aadharLastDigit, 10) > 1) {
            for (let i = 1; i < parseInt(aadharLastDigit, 10); i += 1) {
                // eslint-disable-next-line no-await-in-loop
                hashNumber = await sha256(hashNumber)
            }

            // const promises = Array.from(
            //     { length: parseInt(aadharLastDigit, 10) - 1 },
            //     (_, i) => i + 2
            // ).map(async () => {
            //     hashNumber = await sha256(hashNumber)
            // })

            // await Promise.all(promises)
        }

        return hashNumber.toLowerCase() === aadharMobileHash.toLowerCase()
    }

    const verifyAgentOtp = useMutation(
        ['agentOtpVerification'],
        (values: { otp: string; refId: string }) =>
            authAxios.get(getApiUrl('agentOtpVerification', values)),
        {
            onSuccess: async (response) => {
                let isNameMatched = false
                let isMobileMatched = false
                if (
                    AgentData?.fullname?.toLowerCase() ===
                    response.data.response.fullName.toLowerCase()
                ) {
                    isNameMatched = true
                }

                isMobileMatched = await hashMobileNumberMatch(
                    `${AgentData?.mobileNumber}${response?.data?.response?.shareCode}`, // For hashing mobile Number
                    response?.data?.response?.mobileNo,
                    response?.data?.response?.aadharNumber.slice(-1)
                )
                setAgentData((p) => ({
                    ...response.data.response,
                    channelid: p?.channelid,
                    aadharNo: response.data.response.aadharNumber,
                    userRole: p?.userRole,
                    roleName: p?.roleName,
                    education: p?.education,
                    ismobilematchwithkyc: isMobileMatched,
                    isnamematchwithkyc: p?.isnamematchwithkyc ?? isNameMatched,
                    aadharlinked: response.data.response.aadharlinked,
                    aadharmatch: response.data.response.aadharmatch,
                    panstatus: response.data.response.panstatus,
                    issuedate: response.data.response.issuedate,
                    userId: p?.userId,
                    userAddresses: response.data.response.userAddresses?.map(
                        (item: IUserAddress) => ({
                            addressType: item.addressType ?? 'Permanent',
                            addressline1: item.addressLine1,
                            addressline2: item.addressLine2,
                            addressline3: item.addressLine3,
                            cityname: item.cityName,
                            statename: item.stateName,
                            pincode: item.pinCode,
                            countryname: item.countryName,
                        })
                    ),
                    iskyc: true,
                    // permanentCommonAddressSame:
                    //     response?.data?.response?.permanentCommonAddressSame ??
                    //     true,
                }))
            },
            onError: (error: AxiosError) => {
                updateErrorMessage(error?.message)
                setOtpError('Invalid otp')
            },
        }
    )
    // updateAgent.mutate({
    //     userId: userId ?? '',
    //     iskyc: false,
    // })

    const requestClientData = () => {
        if (otp.length !== 6) {
            setOtpError('Enter valid otp')
            return
        }
        verifyAgentOtp.mutate({
            otp: otp ?? '',
            refId: sendOtpResponse?.refId ?? '',
        })
    }

    const requestOtpForKyc = handleSubmit((value) => {
        setOtp('')
        setOtpError('')
        const { consentForKyc, panNotAvailable, ...filteredValue } = value
        const postBody = {
            ...filteredValue,
            uniqueID: userId,
            ipAddress,
        }
        sendValuesForAgentKyc.mutate(postBody)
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
        sendValuesForAgentKyc,
        verifyAgentOtp,
    }
}
