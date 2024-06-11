import { AxiosResponse } from 'axios'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import {
    EAddClientSteps,
    IClientInfo,
    useAddClientContext,
    useCustomerContext,
} from 'src/providers'
import {
    IArtifacts,
    ISendUploadedDocs,
    IUploadedDocs,
    Nullable,
    makeBase64,
} from 'src/utilities'
import { useCustomerStore } from '.'
import { IDocs } from '../components'

export const useDocs = () => {
    const { customerId, setAddClientStepStore } = useCustomerStore()
    const [searchParam, setSearchParam] = useSearchParams()
    const [uploadedDocs, setUploadedDocs] = useState<Nullable<IUploadedDocs>>({
        customerId,
    })

    const {
        clientData,
        setClientData,
        isSkippingKyc,
        setActiveStep,
        setIsAddClientOpen,
        setForwardAction,
        updateErrorMessage,
        setIsStepperNextDisable,
        requiredDocsFormat,
    } = useAddClientContext()

    const { getCustomer } = useCustomerContext()

    const documentFields = useMemo(
        () =>
            requiredDocsFormat?.reduce(
                (
                    acc: {
                        mandatory: IArtifacts[]
                        notMandatory: IArtifacts[]
                    },
                    curr: IArtifacts
                ) => {
                    if (curr.ismandatory) {
                        return { ...acc, mandatory: [...acc.mandatory, curr] }
                    }
                    return { ...acc, notMandatory: [...acc.notMandatory, curr] }
                },
                { mandatory: [], notMandatory: [] }
            ),
        [requiredDocsFormat]
    )

    const handleUploadDialog = useCallback(
        (type: string) => {
            searchParam.set('upload', type)
            setSearchParam(searchParam)
        },
        [searchParam, setSearchParam]
    )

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
                            custDocID: 0,
                            imagefile: base64File.slice(
                                base64File.indexOf(',') + 1
                            ),
                            type: value.type,
                            subtype: value.subtypevalue,
                            label: file.name,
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
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getFetchedDocuments', {
                    customerId: customerId ?? '',
                })
            ),

        {
            onSuccess: (res) => {
                setClientData((prev) =>
                    // if (!prev) return null
                    ({
                        ...(prev as IClientInfo),
                        docs: res?.data?.response,
                    })
                )
                handleGetRequiredDocument()
            },
            onError: (err) => console.log(err),
            enabled: !clientData?.docs && !!customerId,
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
                    if (areRequiredDocsUploaded) {
                        setActiveStep(EAddClientSteps.addBankAccounts)
                    }
                })
                toast.success('Documents uploaded successfully')
                getCustomer.refetch()
            },
            onError: (err) => console.log(err),
        }
    )

    const handleUploadDocument = useCallback(
        (docs: Nullable<IUploadedDocs>, isSaveAndExit: boolean = false) => {
            if (!docs?.artifacts) {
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
            sendDocs.mutate({
                customerId: docs.customerId,
                artifacts: docsToUpload,
                isSaveAndExit,
            })
        },

        // eslint-disable-next-line react-hooks/exhaustive-deps
        [sendDocs.mutate, setActiveStep]
    )

    const onSaveAndExit = () => {
        setAddClientStepStore(EAddClientSteps.addDoc)
        if (uploadedDocs?.artifacts) {
            handleUploadDocument(uploadedDocs, true)
            return
        }
        setIsAddClientOpen(false)
    }

    const fetchedDocsFormat: IDocs[] | undefined = useMemo(
        () =>
            clientData?.docs?.reduce((acc: IDocs[], current) => {
                const foundRepeatingObj = acc?.some(
                    (obj) => obj.shortname === current.shortname
                )
                if (foundRepeatingObj) {
                    const result = acc?.map((doc) => {
                        if (
                            doc.shortname === current.shortname &&
                            !doc.type.includes(current.type)
                        ) {
                            return {
                                ...doc,
                                type: [...doc.type, current.type],
                            }
                        }
                        return doc
                    })

                    return result
                }
                return [...acc, { ...current, type: [current.type] }]
            }, []),
        [clientData]
    )

    const areRequiredDocsUploaded = useMemo(
        () =>
            documentFields?.mandatory.every((doc) => {
                if (doc?.doclabel === 'both') {
                    return (
                        clientData?.docs?.some(
                            (fetchedDoc) =>
                                fetchedDoc.shortname === doc.subtypevalue &&
                                fetchedDoc.label === 'front'
                        ) &&
                        clientData?.docs?.some(
                            (fetchedDoc) =>
                                fetchedDoc.shortname === doc.subtypevalue &&
                                fetchedDoc.label === 'back'
                        )
                    )
                }
                return clientData?.docs?.some(
                    (fetchedDoc) => fetchedDoc.shortname === doc.subtypevalue
                )
            }),
        [documentFields?.mandatory, clientData?.docs]
    )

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

    useEffect(() => {
        setIsStepperNextDisable(!areRequiredDocsUploaded)
        return () => {
            setIsStepperNextDisable(false)
        }
    }, [areRequiredDocsUploaded, setIsStepperNextDisable])

    return {
        uploadedDocs,
        handleGetRequiredDocument,
        handleUploadDocument,
        handleSetUploadedDocs,
        onSaveAndExit,
        documentFields,
        areRequiredDocsUploaded,
        isApiCalling: sendDocs.isLoading,
        handleUploadDialog,
        isFetchingDocs: getFetchedDocuments.isFetching,
    }
}
