import { AxiosResponse } from 'axios'
import { useCallback } from 'react'
import { useMutation, useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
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
} from 'src/utilities'

export const useDocs = ({
    setUploadedDocs,
}: {
    setUploadedDocs: React.Dispatch<
        React.SetStateAction<Nullable<IUploadedDocs>>
    >
}) => {
    const [searchParam] = useSearchParams()
    const customerId = searchParam.get('id')
    const { clientData, setClientData, isSkippingKyc, setActiveStep } =
        useAddClientContext()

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
        (data: { customerId: string; JourneyType: string }) => {
            if (customerId) {
                return authAxios.post(getApiUrl('getRequiredDocuments'), data)
            }
            return Promise.resolve(null)
        },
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

    const handleGetRequiredDocument = () => {
        if (customerId) {
            getRequiredDocuments.mutate({
                customerId,
                JourneyType: isSkippingKyc ? 'PF' : 'KYC',
            })
        }
    }

    const getFetchedDocuments = useQuery(
        ['getFetchedDocuments'],
        (): Promise<AxiosResponse | null> => {
            if (customerId) {
                return authAxios.get(
                    getApiUrl('getFetchedDocuments', { customerId })
                )
            }
            return Promise.resolve(null)
        },
        {
            onSuccess: (res) => {
                handleGetRequiredDocument()
                setClientData({
                    ...clientData!,
                    docs: res?.data?.response,
                })
            },
            onError: (err) => console.log(err),
            enabled: !clientData?.docs,
        }
    )

    const sendDocs = useMutation(
        ['submitDocs'],
        (data: Nullable<ISendUploadedDocs>) =>
            authAxios.post(getApiUrl('submitDocs'), data),
        {
            onSuccess: () => setActiveStep(EAddClientSteps.addBankAccounts),
            onError: (err) => console.log(err),
        }
    )
    const makeBase64 = (url: File) =>
        new Promise<string>((resolve) => {
            let baseURL = ''
            const reader = new FileReader()

            reader.readAsDataURL(url)

            reader.onload = () => {
                baseURL = reader.result as string
                resolve(baseURL)
            }
        })

    const handleUploadDocument = (docs: Nullable<IUploadedDocs>) => {
        if (!docs?.artifacts) {
            setActiveStep(EAddClientSteps.addBankAccounts)
            return
        }
        const docsToUpload = docs.artifacts.flatMap((doc) => {
            if (doc.type.length === 1) {
                return {
                    ...doc,
                    type: doc.type[0],
                }
            }
            const docsArray = doc.type.map((type) => ({ ...doc, type }))
            return docsArray
        })

        sendDocs.mutate({
            customerId: docs.customerId,
            artifacts: docsToUpload,
        })
    }
    return {
        handleGetRequiredDocument,
        makeBase64,
        handleUploadDocument,
        handleSetUploadedDocs,
    }
}
