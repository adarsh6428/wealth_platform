import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { useCallback, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useAddAgentContext } from 'src/providers/addAgent'
import { LabelWithValue, TAgentKycSchema, agentKycSchema } from 'src/utilities'
import { useAgentDocs } from '.'
import { ReverseGenderMap, maxDOB } from '../constant'

export interface IAddAgentV2 {
    userId: string
    loggedUserID: string
    firstName: string
    lastName: string
    middleName: string
    fullName: string
    panNumber: string
    aadharNumber: string
    dob: Date
    gender: string
    arn: string
    euin: string
}

interface IAgentAddressesProps {
    userId: string
    isCommunicationAddSame: boolean
    userAddresses: {
        addressType?: string
        addressLine1?: string
        addressLine2?: string
        addressLine3?: string
        addressLine4?: string
        addressLine5?: string
        cityName?: string
        stateName?: string
        pinCode?: string
        status?: boolean
        countryName?: string
    }[]
}

interface IDropdownRes {
    id: number
    fielddisplay: string
    fieldvalue: string
    fieldtype: string
    status: string
    infotype: string
}
export const useAgentKycSummaryDetails = () => {
    const {
        AgentData,
        setAgentData,
        setActiveStep,
        setForwardAction,
        updateErrorMessage,
        setIsAddAgentOpen,
    } = useAddAgentContext()
    const { handleUploadDocument, handleSetUploadedDocs } = useAgentDocs()
    const [educationOptions, setEducationOptions] = useState<
        LabelWithValue<string | number>[]
    >([])

    const { userId } = useParams()

    const [searchParams] = useSearchParams()
    const customerId = searchParams.get('id') ?? undefined
    const nameArray = [
        AgentData?.firstName,
        AgentData?.middleName,
        AgentData?.lastName,
    ]
    const friendlyNameArray = nameArray.filter((name) => !!name)
    const fullName = friendlyNameArray.join(' ')

    const clientPermanentAddress = AgentData?.userAddresses?.find(
        (address) =>
            address.addressType === 'Permanent' || address.addressType === null
    )

    const clientCommunicationAddress = AgentData?.userAddresses?.find(
        (address) =>
            AgentData?.permanentCommonAddressSame
                ? address.addressType === 'Permanent'
                : address.addressType === 'Communication'
    )

    const kycSummaryForm = useForm({
        resolver: yupResolver(agentKycSchema),
        defaultValues: {
            title: AgentData?.title ?? '',
            aadhaarNo: AgentData?.aadharNumber,
            dateOfBirth: AgentData?.dob ?? maxDOB,
            fullName: fullName ?? '',
            panNo: AgentData?.panNumber ?? '',
            gender:
                ReverseGenderMap[
                    (AgentData?.gender as keyof typeof ReverseGenderMap) ?? 'm'
                ] ?? 'm',
            isCommunicationAddSame: AgentData?.permanentCommonAddressSame,
            education: '',
            euin: AgentData?.euin ?? '',
            arn: AgentData?.arn ?? '',

            addresses: [
                {
                    line1: clientPermanentAddress?.addressLine1,
                    line2: clientPermanentAddress?.addressLine2,
                    state: clientPermanentAddress?.stateName ?? '',
                    city: clientPermanentAddress?.cityName,
                    pinCode: clientPermanentAddress?.pinCode,
                    countryName: clientPermanentAddress?.countryName ?? '',
                    customerAddressId:
                        clientPermanentAddress?.userAddressId?.toString(),
                },
                {
                    line1: clientCommunicationAddress?.addressLine1,
                    line2: clientCommunicationAddress?.addressLine2,
                    state: clientCommunicationAddress?.stateName ?? '',
                    city: clientCommunicationAddress?.cityName,
                    pinCode: clientCommunicationAddress?.pinCode,
                    countryName: clientCommunicationAddress?.countryName ?? '',
                    customerAddressId:
                        clientCommunicationAddress?.userAddressId?.toString(),
                },
            ],
        },
    })

    const addAgentAddress = useMutation(
        ['saveUserAddress'],
        (values: IAgentAddressesProps) =>
            authAxios.post(getApiUrl('saveUserAddress'), values),
        {
            onError: (error: AxiosError) => updateErrorMessage(error?.message),
        }
    )

    const updateAgent = useMutation(
        ['updateAgent'],
        (values: IAddAgentV2) =>
            authAxios.post(getApiUrl('updateAgent'), values),
        {
            onError: (error: AxiosError) => {
                updateErrorMessage(error?.message)
            },
        }
    )

    const getEducationOptions = useQuery(
        ['getEducationOptions'],
        () => authAxios.get(getApiUrl('getEducationDropdownOptions')),
        {
            onSuccess: (res) => {
                const resData: IDropdownRes[] = res?.data?.response ?? []
                const options = resData.map((item) => ({
                    label: item?.fielddisplay,
                    value: item?.fieldvalue,
                }))
                setEducationOptions(options)
            },
            enabled: !educationOptions.length,
        }
    )

    const agentSubmitHandler = (
        values: TAgentKycSchema,
        isSaveAndExit: boolean
    ) => {
        const nameParts = values?.fullName?.split(' ') ?? []
        const firstName = nameParts[0]
        const middleName =
            nameParts.length > 2 ? nameParts.slice(1, -1).join(' ') : ''
        const lastName =
            nameParts.length > 1 ? nameParts[nameParts.length - 1] : ''

        if (!!AgentData && values.addresses) {
            setAgentData({
                ...AgentData,
                fullName: values.fullName ?? '',
                title: values.title ?? '',
                permanentCommonAddressSame:
                    values?.isCommunicationAddSame ?? '',
                dob: values?.dateOfBirth,
                gender: values?.gender,
                panNumber: values?.panNo ?? '',
                aadharNumber: values?.aadhaarNo ?? '',
                firstName,
                middleName,
                lastName,
                arn: values?.arn ?? '',
                euin: values?.euin ?? '',
                userAddresses: [
                    {
                        ...AgentData?.userAddresses?.[0],
                        addressType: 'Permanent',
                        addressLine1: values?.addresses[0]?.line1 ?? '',
                        addressLine2: values?.addresses[0]?.line2 ?? '',
                        cityName: values?.addresses[0]?.city ?? '',
                        stateName: values?.addresses[0]?.state ?? '',
                        pinCode: values?.addresses[0]?.pinCode,
                        countryName: values?.addresses[0]?.countryName ?? '',
                    },
                    {
                        ...AgentData?.userAddresses?.[1],
                        addressType: 'Communication',
                        addressLine1: values?.addresses[1]?.line1 ?? '',
                        addressLine2: values?.addresses[1]?.line2 ?? '',
                        cityName: values?.addresses[1]?.city ?? '',
                        stateName: values?.addresses[1]?.state ?? '',
                        pinCode: values?.addresses[1]?.pinCode,
                        countryName: values?.addresses[1]?.countryName ?? '',
                    },
                ],
            })
        }
        updateAgent.mutate({
            userId: userId ?? '',
            loggedUserID: userId ?? '',
            firstName,
            middleName,
            lastName,
            fullName,
            panNumber: values?.panNo ?? '',
            aadharNumber: values?.aadhaarNo ?? '',
            dob: values?.dateOfBirth ?? '',
            gender: values?.gender ?? '',
            arn: values?.arn ?? '',
            euin: values?.euin ?? '',
        })
        const userAddress = [
            {
                ...AgentData?.userAddresses?.[0],
                addressType: 'Permanent',
                addressLine1: values?.addresses?.[0]?.line1 ?? '',
                addressLine2: values?.addresses?.[0]?.line2 ?? '',
                addressLine3: '',
                addressLine4: '',
                addressLine5: '',
                cityName: values?.addresses?.[0]?.city ?? '',
                stateName: values?.addresses?.[0]?.state ?? '',
                pinCode: values?.addresses?.[0]?.pinCode,
                countryName: values?.addresses?.[0]?.countryName ?? '',
            },
            {
                ...AgentData?.userAddresses?.[1],
                addressType: 'Communication',
                addressLine1: values?.addresses?.[1]?.line1 ?? '',
                addressLine2: values?.addresses?.[1]?.line2 ?? '',
                addressLine3: '',
                addressLine4: '',
                addressLine5: '',
                cityName: values?.addresses?.[1]?.city ?? '',
                stateName: values?.addresses?.[1]?.state ?? '',
                pinCode: values?.addresses?.[1]?.pinCode,
                countryName: values?.addresses?.[1]?.countryName ?? '',
            },
        ]
        addAgentAddress.mutate(
            {
                userId: userId ?? '',
                isCommunicationAddSame: values?.isCommunicationAddSame ?? true,
                userAddresses: userAddress ?? [],
            },
            {
                onSuccess: () => {
                    if (isSaveAndExit) {
                        setIsAddAgentOpen(false)
                    }
                },
            }
        )
        // setActiveStep(EAddAgentSteps.addDoc)
    }

    const onSummaryDetailsSubmit = useCallback(
        () =>
            kycSummaryForm.handleSubmit((values) => {
                agentSubmitHandler(values, false)
                handleUploadDocument(false)

                const nameParts = values?.fullName?.split(' ') ?? []
                // setActiveStep(EAddAgentSteps.addDetail)
            })(),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [
            AgentData,
            customerId,
            kycSummaryForm,
            setActiveStep,
            setAgentData,
            handleUploadDocument,
        ]
    )
    const onSaveAndExit = kycSummaryForm.handleSubmit((values) => {
        agentSubmitHandler(values, true)
        handleUploadDocument(true)

        const nameParts = values?.fullName?.split(' ') ?? []
    })

    useEffect(() => {
        setForwardAction({
            callback: onSummaryDetailsSubmit,
        })

        return () => {
            setForwardAction({
                callback: () => {},
            })
        }
    }, [onSummaryDetailsSubmit, setForwardAction])
    return {
        kycSummaryForm,
        onSummaryDetailsSubmit,
        handleSetUploadedDocs,
        educationOptions,
        onSaveAndExit,
    }
}
