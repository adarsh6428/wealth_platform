import { AxiosResponse } from 'axios'
import { useCallback, useEffect } from 'react'
import { useMutation, useQuery } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { useUpdateAgent } from 'src/AgentManagerModules'
import { authAxios, getApiUrl } from 'src/http'
import {
    EAddAgentSteps,
    IAgentInfo,
    useAddAgentContext,
} from 'src/providers/addAgent'
import { IDocs, ISendUploadedDocs, Nullable, makeBase64 } from 'src/utilities'

export const useAgentDocs = () => {
    const [searchParam] = useSearchParams()
    const customerId = searchParam.get('id')
    const { updateAgentDetail } = useUpdateAgent()
    const {
        AgentData,
        setAgentData,
        isSkippingKyc,
        setActiveStep,
        setIsAddAgentOpen,
        setForwardAction,
        uploadedDocs,
        setUploadedDocs,
    } = useAddAgentContext()
    const { userId } = useParams()
    const handleSetUploadedDocs = useCallback(
        async ({ img, value }: { img: File; value: IDocs }) => {
            const file = img

            const base64File = await makeBase64(file)
            setUploadedDocs((p) => {
                if (!p)
                    return {
                        customerId: userId ?? '',
                        artifacts: [
                            {
                                imagefile: base64File.slice(
                                    base64File.indexOf(',') + 1
                                ),
                                type: value?.type || [],
                                subtype: value?.subtypevalue || '',
                                label: '',
                                isOcrchecked: true,
                                contentyype: base64File.substring(
                                    base64File.indexOf('data:') + 5,
                                    base64File.indexOf(';')
                                ),
                            },
                        ],
                    }
                return {
                    ...p,
                    artifacts: [
                        ...(p?.artifacts ?? []),
                        {
                            imagefile: base64File.slice(
                                base64File.indexOf(',') + 1
                            ),
                            type: value?.type || [],
                            subtype: value?.subtypevalue || '',
                            label: '',
                            isOcrchecked: true,
                            contentyype: base64File.substring(
                                base64File.indexOf('data:') + 5,
                                base64File.indexOf(';')
                            ),
                        },
                    ],
                }
            })
        },
        [setUploadedDocs, userId]
    )

    const getRequiredDocuments = useMutation(
        ['getRequiredDocuments'],
        (data: {
            customerId: string
            JourneyType: string
        }): Promise<AxiosResponse> =>
            authAxios.post(getApiUrl('getRequiredDocuments'), data),
        {
            onSuccess: (res) => {
                setAgentData((prev) => {
                    if (!prev) return null
                    return {
                        ...(prev as IAgentInfo),
                        requiredDocs: res?.data?.response,
                    }
                })
            },
            onError: (err) => console.log(err),
        }
    )

    const setRequiredDocs = () => {
        const allDocs = [
            {
                id: 15,
                type: 'USER_ID_PROOF',
                subtypedisplay: 'Aadhaar Card',
                subtypevalue: 'ACS',
                journeyapplicable: 'USERKYC',
            },
            {
                id: 16,
                type: 'USER_ID_PROOF',
                subtypedisplay: 'PAN Card',
                subtypevalue: 'PAN',
                journeyapplicable: 'USERKYC',
            },
            {
                id: 17,
                type: 'USER_ID_PROOF',
                subtypedisplay: 'VOTING Card',
                subtypevalue: 'Voter',
                journeyapplicable: 'USERKYC',
            },
            {
                id: 18,
                type: 'USER_ID_PROOF',
                subtypedisplay: 'Agent Profile Photo',
                subtypevalue: 'APP',
                journeyapplicable: 'USERKYC',
            },
        ]

        const requiredDocs = allDocs.filter((item) => {
            if (isSkippingKyc) {
                return true
            }
            if (item.subtypevalue === 'APP') {
                return true
            }
            return true
        })
        setAgentData((prev) => {
            if (!prev) return null
            return {
                ...(prev as IAgentInfo),
                requiredDocs,
            }
        })
    }
    const handleGetRequiredDocument = () => {
        if (customerId) {
            getRequiredDocuments.mutate({
                customerId,
                JourneyType: isSkippingKyc ? 'PF' : 'KYC',
            })
        }
        setRequiredDocs()
    }
    const handleFetchedDocuments = () => {
        getFetchedAgentDocuments.refetch()
    }
    const getFetchedAgentDocuments = useQuery(
        ['getAgentDocs'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getAgentDocs', {
                    userId: userId ?? '',
                })
            ),

        {
            onSuccess: (res) => {
                setAgentData((prev) => {
                    if (!prev) return null
                    return {
                        ...(prev as IAgentInfo),
                        docs: res?.data?.response,
                    }
                })
                handleGetRequiredDocument()
            },
            onError: (err) => console.log(err),
            enabled: !AgentData?.docs && !!userId,
        }
    )

    const sendAgentDocs = useMutation(
        ['submitAgentDocs'],
        (data: Nullable<ISendUploadedDocs>) =>
            authAxios.post(getApiUrl('submitAgentDocs'), data),
        {
            onSuccess: () => {
                getFetchedAgentDocuments.refetch().then(() => {
                    setActiveStep(EAddAgentSteps.addBankAccounts)
                })
            },
            onError: (err) => console.log(err),
        }
    )

    const handleUploadDocument = useCallback(
        (isSaveAndExit: boolean = false) => {
            if (!uploadedDocs?.artifacts) {
                updateAgentDetail.mutate(
                    {
                        userId: userId ?? '',
                        loggedUserID: userId ?? '',
                        stagecode: 'KYCD',
                    },
                    {
                        onSuccess: () => {},
                    }
                )
                setActiveStep(EAddAgentSteps.addBankAccounts)
                return
            }

            const docsToUpload = uploadedDocs?.artifacts?.flatMap((doc) => {
                if (doc.type.length === 1) {
                    return {
                        ...doc,
                        type: doc.type[0],
                    }
                }
                const docsArray = doc.type.map((type) => ({ ...doc, type }))
                return docsArray
            })

            sendAgentDocs.mutate({
                userId: userId ?? '',
                artifacts: docsToUpload,
            })
            updateAgentDetail.mutate(
                {
                    userId: userId ?? '',
                    loggedUserID: userId ?? '',
                    stagecode: 'KYCD',
                },
                {
                    onSuccess: () => {},
                }
            )
        },

        // eslint-disable-next-line react-hooks/exhaustive-deps
        [
            sendAgentDocs.mutate,
            setActiveStep,
            updateAgentDetail.mutate,
            uploadedDocs,
        ]
    )

    const onSaveAndExit = () => {
        if (uploadedDocs?.artifacts) {
            handleUploadDocument(true)
        } else {
            setIsAddAgentOpen(false)
        }
    }
    useEffect(() => {
        setForwardAction({
            callback: () => handleUploadDocument(false),
        })

        return () => {
            setForwardAction({
                callback: () => {},
            })
        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [setForwardAction, uploadedDocs])

    return {
        handleGetRequiredDocument,
        handleUploadDocument,
        handleSetUploadedDocs,
        onSaveAndExit,
        handleFetchedDocuments,
    }
}
