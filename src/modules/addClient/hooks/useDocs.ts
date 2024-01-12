import { AxiosResponse } from 'axios'
import { useCallback, useEffect } from 'react'
import { useMutation, useQuery } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useUpdateAgent } from 'src/AgentManagerModules'
import { authAxios, getApiUrl } from 'src/http'
import {
    EAddClientSteps,
    IClientInfo,
    useAddClientContext,
} from 'src/providers'
import {
    IArtifacts,
    ISendUploadedDocs,
    IUploadedDocs,
    Nullable,
    makeBase64,
} from 'src/utilities'

export const useDocs = ({
    setUploadedDocs,
    uploadedDocs,
}: {
    setUploadedDocs: React.Dispatch<
        React.SetStateAction<Nullable<IUploadedDocs>>
    >
    uploadedDocs: Nullable<IUploadedDocs>
}) => {
    const [searchParam] = useSearchParams()
    const customerId = searchParam.get('id')
    const { updateAgentDetail } = useUpdateAgent()
    const {
        clientData,
        setClientData,
        isSkippingKyc,
        setActiveStep,
        setIsAddClientOpen,
        setForwardAction,
        updateErrorMessage,
        userType,
    } = useAddClientContext()
    const { userId } = useParams()

    const handleSetUploadedDocs = useCallback(
        async ({ img, value }: { img: File; value: IArtifacts }) => {
            const file = img

            const base64File = await makeBase64(file)

            setUploadedDocs((p) => {
                if (!p) return null
                return {
                    ...p,
                    artifacts: [
                        ...(p?.artifacts ?? []),
                        {
                            imagefile: base64File.slice(
                                base64File.indexOf(',') + 1
                            ),
                            type: value.type,
                            subtype: value.subtypevalue,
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
        [setUploadedDocs]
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
                setClientData((prev) => {
                    if (!prev) return null
                    return {
                        ...(prev as IClientInfo),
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
            return false
        })

        setClientData((prev) => {
            if (!prev) return null
            return {
                ...(prev as IClientInfo),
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
        } else if (userType === 'agent') {
            setRequiredDocs()
        }
    }

    const getFetchedDocuments = useQuery(
        ['getFetchedDocuments'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getFetchedDocuments', {
                    customerId: customerId ?? '',
                })
            ),

        {
            onSuccess: (res) => {
                setClientData((prev) => {
                    if (!prev) return null
                    return {
                        ...(prev as IClientInfo),
                        docs: res?.data?.response,
                    }
                })
                handleGetRequiredDocument()
            },
            onError: (err) => console.log(err),
            enabled: !clientData?.docs && !!customerId,
        }
    )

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
                setClientData((prev) => {
                    if (!prev) return null
                    return {
                        ...(prev as IClientInfo),
                        docs: res?.data?.response,
                    }
                })
                handleGetRequiredDocument()
            },
            onError: (err) => console.log(err),
            enabled: !clientData?.docs && !!userId,
        }
    )

    const sendDocs = useMutation(
        ['submitDocs'],
        (
            data: Nullable<
                ISendUploadedDocs & {
                    isSaveAndExit: boolean
                }
            >
        ) => authAxios.post(getApiUrl('submitDocs'), data),
        {
            onSuccess: (_, payload) => {
                if (payload?.isSaveAndExit) {
                    setIsAddClientOpen(false)
                    getFetchedDocuments.refetch()
                    return
                }
                getFetchedDocuments.refetch().then(() => {
                    setActiveStep(EAddClientSteps.addBankAccounts)
                })
                toast.success('Documents uploaded successfully')
            },
            onError: (err) => console.log(err),
        }
    )

    const sendAgentDocs = useMutation(
        ['submitAgentDocs'],
        (data: Nullable<ISendUploadedDocs>) =>
            authAxios.post(getApiUrl('submitAgentDocs'), data),
        {
            onSuccess: () => {
                getFetchedAgentDocuments.refetch().then(() => {
                    setActiveStep(EAddClientSteps.addBankAccounts)
                })
            },
            onError: (err) => console.log(err),
        }
    )

    const handleUploadDocument = useCallback(
        (docs: Nullable<IUploadedDocs>, isSaveAndExit: boolean = false) => {
            if (!docs?.artifacts) {
                if (userType === 'agent') {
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
                }
                setActiveStep(EAddClientSteps.addBankAccounts)
                return
            }

            const docsToUpload = docs?.artifacts?.flatMap((doc) => {
                if (doc.type.length === 1) {
                    return {
                        ...doc,
                        type: doc.type[0],
                    }
                }
                const docsArray = doc.type.map((type) => ({ ...doc, type }))
                return docsArray
            })
            if (userType === 'agent') {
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
            } else {
                sendDocs.mutate({
                    customerId: docs.customerId,
                    artifacts: docsToUpload,
                    isSaveAndExit,
                })
            }
        },

        // eslint-disable-next-line react-hooks/exhaustive-deps
        [sendDocs.mutate, setActiveStep]
    )

    const onSaveAndExit = () => {
        if (uploadedDocs?.artifacts) {
            handleUploadDocument(uploadedDocs, true)
        } else {
            setIsAddClientOpen(false)
        }
    }
    useEffect(() => {
        setForwardAction({
            callback: () => handleUploadDocument(uploadedDocs, false),
        })

        return () => {
            setForwardAction({
                callback: () => {},
            })
        }
    }, [handleUploadDocument, setForwardAction, uploadedDocs])

    return {
        handleGetRequiredDocument,
        handleUploadDocument,
        handleSetUploadedDocs,
        onSaveAndExit,
    }
}
