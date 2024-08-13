import { useCallback, useMemo, useState } from 'react'
import { useMutation, useQueryClient } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import { useMFSetupFormContext, useMutualFundsContext } from 'src/providers'
import {
    IArtifacts,
    ISendUploadedDocs,
    Nullable,
    getIpAddress,
    makeBase64,
} from 'src/utilities'

export interface IDocDetailGeneric {
    file?: Nullable<File>
    url?: string
    name?: string
    type?: Nullable<string>
    id?: number
    label?: string
    proofType?: string
    shortName?: string
}

const ChequeArtifact: IArtifacts = {
    id: 0,
    type: ['ID_PROOF'],
    subtypedisplay: 'CHQ',
    subtypevalue: 'CHQ',
    journeyapplicable: '',
    ismandatory: false,
    doclabel: 'both',
    docpath: '',
    userDocId: 0,
}

export const useChequeUpload = (onDialogClose: () => void) => {
    const queryClient = useQueryClient()
    const { customerId } = useParams()
    const [searchParam, setSearchParam] = useSearchParams()
    const [frontDocDetail, setFrontDocDetail] =
        useState<Nullable<IDocDetailGeneric>>(null)
    const [backDocDetail, setBackDocDetail] =
        useState<Nullable<IDocDetailGeneric>>(null)
    const [searchParams] = useSearchParams()
    const {
        bseClientDetails,
        getBseClientDetails,
        toggleIsSetupStatusOpen,
        minorDetails,
    } = useMFSetupFormContext()

    const bseId = searchParams.get('bseId')
    const documentDetail = ChequeArtifact
    const { fundDetails } = useMutualFundsContext()
    // const documentDetail = useMemo(() => {
    //     const searchParams = searchParam.get('upload')
    //     return requiredDocsFormat?.find(
    //         ({ subtypevalue }) => subtypevalue === searchParams
    //     )
    // }, [searchParam, requiredDocsFormat])

    const isDisabled = useMemo(() => {
        if (documentDetail?.doclabel === 'both')
            return !frontDocDetail?.url || !backDocDetail?.url
        return !frontDocDetail?.url
    }, [backDocDetail, documentDetail, frontDocDetail])

    const sides = useMemo(
        () =>
            documentDetail?.doclabel === 'both' ? ['front', 'back'] : ['front'],
        [documentDetail]
    )

    const handleClose = useCallback(() => {
        setFrontDocDetail(null)
        setBackDocDetail(null)
        onDialogClose()
    }, [onDialogClose])

    const postClientAuth = useMutation(
        ['postMfSetupUpdateClientAuth'],
        (values: { status: 'Y' | 'N' }) =>
            authAxios.post(getApiUrl('postMfSetupUpdateClientAuth'), {
                bseClientCode:
                    bseClientDetails?.bseRegistrationId || bseId || '',
                status: values.status,
                productName: fundDetails?.fundName,
            }),
        {
            onSuccess: (res) => {
                getBseClientDetails?.refetch()
                toggleIsSetupStatusOpen(true, undefined, {
                    replace: true,
                })
            },
            onError: (err) => {
                console.log(err)
            },
        }
    )

    const { mutate: sendMessage } = useMutation(['sendMessage'], async () => {
        const ipaddress = await getIpAddress()
        return authAxios.post(getApiUrl('sendMessage'), {
            messagetype:
                bseClientDetails?.investingFor?.toLowerCase() === 'minor'
                    ? 'MFChequeUploadMinor'
                    : 'MFChequeUpload',
            uniqueid: customerId,
            // uniqueid: bseClientDetails?.investingFor?.toLowerCase() === 'minor'
            //     ? minorDetails?.customerId
            //     : customerId,
            ipaddress,
            isEmail: true,
            bseClientCode: bseClientDetails?.bseRegistrationId || bseId,
        })
    })

    const { mutate: sendDocs, isLoading } = useMutation(
        ['submitDocs'],
        (data: Nullable<ISendUploadedDocs>) =>
            authAxios.post(getApiUrl('submitDocs'), data),
        {
            onSuccess: (_, payload) => {
                postClientAuth.mutate({ status: 'Y' })
                sendMessage()
                toast.success('Documents uploaded successfully')
                handleClose()
            },
            onError: (err) => console.log(err),
        }
    )

    const getPayload = useCallback(async () => {
        if (isDisabled || !documentDetail) return null
        try {
            const artifacts = await Promise.all(
                sides?.flatMap(async (side) => {
                    const { file, id } =
                        side === 'front' ? frontDocDetail! : backDocDetail!
                    if (!file) {
                        return null
                    }
                    const base64File = await makeBase64(file)
                    return documentDetail.type?.map((type: string) => ({
                        custDocID: id ?? 0,
                        imagefile: base64File.slice(
                            base64File.indexOf(',') + 1
                        ),
                        type,
                        subtype: documentDetail?.subtypevalue,
                        label: side,
                        isOcrchecked: true,
                        contentyype: base64File.substring(
                            base64File.indexOf('data:') + 5,
                            base64File.indexOf(';')
                        ),
                    }))
                })
            )
            return {
                customerId,
                artifacts: artifacts
                    .flatMap((item) => item)
                    .filter(Boolean) as {
                    custDocID: number
                    imagefile: string
                    type: string
                    subtype: string
                    label: string
                    isOcrchecked: boolean
                    contentyype: string
                }[],
            }
        } catch (error) {
            console.error(error)
        }
    }, [
        backDocDetail,
        customerId,
        documentDetail,
        frontDocDetail,
        sides,
        isDisabled,
    ])

    const handleUploadedDocs = useCallback(async () => {
        const payload = await getPayload()
        if (!payload?.artifacts?.length) {
            handleClose()
            return
        }
        sendDocs(payload)
    }, [getPayload, sendDocs, handleClose])

    const deleteDocs = useMutation(['deleteDocs'], (id: string) =>
        authAxios.delete(getApiUrl('deleteDocs', { id }))
    )

    const handleDeleteDocs = async (label: 'front' | 'back') => {
        const setDocDetail =
            label === 'front' ? setFrontDocDetail : setBackDocDetail
        const docsToDelete = ['frontid', 'backid'] // TODO: docsToDelete id from API
        const deleteDocPromise = docsToDelete?.map((id) =>
            deleteDocs.mutateAsync(id?.toString() ?? '')
        )
        if (!deleteDocPromise) return
        await Promise.all(deleteDocPromise ?? [])
        // queryClient.refetchQueries('getFetchedDocuments')
        toast.success('Document Successfully Deleted')
        setDocDetail(() => ({ id: 0 }))
    }

    const handleDelete = async (label: 'front' | 'back') => {
        const docDetail = label === 'front' ? frontDocDetail : backDocDetail
        const setDocDetail =
            label === 'front' ? setFrontDocDetail : setBackDocDetail
        if (docDetail?.id !== 0) {
            handleDeleteDocs(label)
            return
        }
        setDocDetail((prev) => ({ id: prev?.id ?? 0 }))
    }

    return {
        documentDetail,
        handleClose,
        frontDocDetail,
        setFrontDocDetail,
        backDocDetail,
        setBackDocDetail,
        handleUploadedDocs,
        isDisabled,
        handleDelete,
        isLoading,
    }
}
