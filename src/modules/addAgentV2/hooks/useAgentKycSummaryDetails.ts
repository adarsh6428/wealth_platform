import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { addDays } from 'date-fns'
import { useCallback, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentOnboardStore } from 'src/providers'
import { useAddAgentContext } from 'src/providers/addAgent'
import {
    AddAgentKycResolver,
    LabelWithValue,
    Nullable,
    TAgentKycSchema,
} from 'src/utilities'
import { useAgentDocs } from '.'
import { maxDOB } from '../constant'

export interface IAddAgentV2 {
    userId: string
    loggedUserID: string
    firstName: string
    lastName: string
    middleName: string
    fullName: string
    isnamematchwithkyc: boolean
    ismobilematchwithkyc: boolean
    panNumber: string
    AadharNo: string
    dob: Date
    gender: string
    arn: string
    euin: string
    Education: string
    iskyc?: boolean
    aadharlinked: boolean
    aadharmatch: boolean
    panstatus: string
    issuedate: Nullable<string>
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
    const { handleUploadDocument, handleSetUploadedDocs, aadharPanRequired } =
        useAgentDocs()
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
    const { reset } = useAgentOnboardStore()
    const navigate = useNavigate()
    const friendlyNameArray = nameArray.filter((name) => !!name)
    const fullName = friendlyNameArray.join(' ')

    const clientPermanentAddress = AgentData?.userAddresses?.find(
        (address) =>
            address.addressType === 'Permanent' || address.addressType === null
    )

    const clientCommunicationAddress = AgentData?.userAddresses?.find(
        (address) =>
            AgentData?.iscommunicationaddsame
                ? address.addressType === 'Permanent'
                : address.addressType === 'Communication'
    )
    const kycSummaryResolver = AddAgentKycResolver(AgentData)

    const kycSummaryForm = useForm({
        mode: 'all',
        resolver: yupResolver(kycSummaryResolver),
        defaultValues: {
            aadhaarNo: AgentData?.aadharNo,
            dateOfBirth: AgentData?.dob ?? maxDOB,
            fullName: fullName ?? '',
            panNo: AgentData?.panNumber ?? '',
            gender: AgentData?.gender,
            // ReverseGenderMap[
            //     (AgentData?.gender as keyof typeof ReverseGenderMap) ?? 'm'
            // ] ?? 'm',
            isCommunicationAddSame: AgentData?.iscommunicationaddsame ?? false,
            education: AgentData?.education ?? '',
            euin: AgentData?.euin ?? '',
            arn: AgentData?.arn ?? '',
            addresses: [
                {
                    line1: clientPermanentAddress?.addressline1,
                    line2: clientPermanentAddress?.addressline2,
                    line3: clientPermanentAddress?.addressline3,
                    state: clientPermanentAddress?.statename ?? '',
                    city: clientPermanentAddress?.cityname,
                    pinCode: clientPermanentAddress?.pincode,
                    countryName: clientPermanentAddress?.countryname ?? '',
                    customerAddressId:
                        clientPermanentAddress?.userAddressId?.toString(),
                },
                {
                    line1: clientCommunicationAddress?.addressline1,
                    line2: clientCommunicationAddress?.addressline2,
                    line3: clientCommunicationAddress?.addressline3,
                    state: clientCommunicationAddress?.statename ?? '',
                    city: clientCommunicationAddress?.cityname,
                    pinCode: clientCommunicationAddress?.pincode,
                    countryName: clientCommunicationAddress?.countryname ?? '',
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
                fullname: values.fullName ?? '',
                iscommunicationaddsame: values?.isCommunicationAddSame ?? '',
                dob: values?.dateOfBirth,
                gender: values?.gender,
                panNumber: values?.panNo ?? '',
                aadharNo: values?.aadhaarNo ?? '',
                firstName,
                middleName,
                lastName,
                education: values?.education ?? '',
                arn: values?.arn ?? '',
                euin: values?.euin ?? '',
                iskyc: true,
                userAddresses: [
                    {
                        ...AgentData?.userAddresses?.[0],
                        addressType: 'Permanent',
                        addressline1: values?.addresses[0]?.line1 ?? '',
                        addressline2: values?.addresses[0]?.line2 ?? '',
                        addressline3: values?.addresses[0]?.line3 ?? '',
                        cityname: values?.addresses[0]?.city ?? '',
                        statename: values?.addresses[0]?.state ?? '',
                        pincode: values?.addresses[0]?.pinCode,
                        countryname: values?.addresses[0]?.countryName ?? '',
                    },
                    {
                        ...AgentData?.userAddresses?.[1],
                        addressType: 'Communication',
                        addressline1: values?.addresses[1]?.line1 ?? '',
                        addressline2: values?.addresses[1]?.line2 ?? '',
                        addressline3: values?.addresses[1]?.line3 ?? '',
                        cityname: values?.addresses[1]?.city ?? '',
                        statename: values?.addresses[1]?.state ?? '',
                        pincode: values?.addresses[1]?.pinCode,
                        countryname: values?.addresses[1]?.countryName ?? '',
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
            isnamematchwithkyc: AgentData?.isnamematchwithkyc ?? false,
            ismobilematchwithkyc: AgentData?.ismobilematchwithkyc ?? false,
            panNumber: values?.panNo ?? '',
            AadharNo: values?.aadhaarNo ?? '',
            dob: addDays(values?.dateOfBirth, 1),
            gender: values?.gender ?? '',
            arn: values?.arn ?? '',
            euin: values?.euin ?? '',
            Education: values?.education ?? '',
            iskyc: true,
            aadharlinked: AgentData?.aadharlinked ?? false,
            aadharmatch: AgentData?.aadharmatch ?? false,
            panstatus: AgentData?.panstatus ?? '',
            issuedate: AgentData?.issuedate ?? null,
        })
        const userAddress = [
            {
                ...AgentData?.userAddresses?.[0],
                addressType: 'Permanent',
                addressLine1: values?.addresses?.[0]?.line1 ?? '',
                addressLine2: values?.addresses?.[0]?.line2 ?? '',
                addressLine3: values?.addresses?.[0]?.line3 ?? '',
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
                addressLine3: values?.addresses?.[1]?.line3 ?? '',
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
                        reset()
                        navigate('/agent-onboarding/login')
                    }
                },
            }
        )
        // setActiveStep(EAddAgentSteps.addDoc)
    }

    const onSummaryDetailsSubmit = useCallback(
        () =>
            kycSummaryForm.handleSubmit((values) => {
                if (!aadharPanRequired) return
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
