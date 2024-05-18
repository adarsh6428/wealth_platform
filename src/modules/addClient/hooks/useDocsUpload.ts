import { useCallback, useEffect, useMemo, useState } from 'react'
import { useMutation, useQueryClient } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import { useAddClientContext } from 'src/providers'
import { ISendUploadedDocs, Nullable, makeBase64 } from 'src/utilities'
import { useCustomerStore } from '.'

export interface IDocDetail {
    file?: Nullable<File>
    url?: string
    name?: string
    type?: Nullable<string>
    id?: number
    label?: string
    proofType?: string
    shortName?: string
}

export const useDocsUpload = () => {
    const { requiredDocsFormat, clientData } = useAddClientContext()
    const queryClient = useQueryClient()
    const { customerId } = useCustomerStore()
    const [searchParam, setSearchParam] = useSearchParams()
    const [frontDocDetail, setFrontDocDetail] =
        useState<Nullable<IDocDetail>>(null)
    const [backDocDetail, setBackDocDetail] =
        useState<Nullable<IDocDetail>>(null)

    const documentType = useMemo(() => {
        const searchParams = searchParam.get('upload')
        return requiredDocsFormat?.find(
            ({ subtypevalue }) => subtypevalue === searchParams
        )
    }, [searchParam, requiredDocsFormat])

    const isDisabled = useMemo(() => {
        if (documentType?.doclabel === 'both')
            return !frontDocDetail?.url || !backDocDetail?.url
        return !frontDocDetail?.url
    }, [backDocDetail, documentType, frontDocDetail])

    const sides = useMemo(
        () =>
            documentType?.doclabel === 'both' ? ['front', 'back'] : ['front'],
        [documentType]
    )

    const resetAllDoc = () => {
        setFrontDocDetail(null)
        setBackDocDetail(null)
    }

    const onClose = useCallback(() => {
        resetAllDoc()
        searchParam.delete('upload')
        setSearchParam(searchParam, { replace: true })
    }, [searchParam, setSearchParam])

    const { mutate: sendDocs } = useMutation(
        ['submitDocs'],
        (data: Nullable<ISendUploadedDocs>) =>
            authAxios.post(getApiUrl('submitDocs'), data),
        {
            onSuccess: (_, payload) => {
                onClose()
                queryClient.refetchQueries(['getFetchedDocuments'])
                toast.success('Documents uploaded successfully')
            },
            onError: (err) => console.log(err),
        }
    )

    const getPayload = useCallback(async () => {
        if (isDisabled || !documentType) return null
        try {
            const artifacts = await Promise.all(
                sides?.flatMap(async (side) => {
                    const { file, id } =
                        side === 'front' ? frontDocDetail! : backDocDetail!
                    if (!file) {
                        return null
                    }
                    const base64File = await makeBase64(file)
                    return documentType.type?.map((type: string) => ({
                        custDocID: id ?? 0,
                        imagefile: base64File.slice(
                            base64File.indexOf(',') + 1
                        ),
                        type,
                        subtype: documentType?.subtypevalue,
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
        documentType,
        frontDocDetail,
        sides,
        isDisabled,
    ])

    const handleUploadedDocs = useCallback(async () => {
        const payload = await getPayload()
        if (!payload?.artifacts?.length) {
            onClose()
            return
        }
        sendDocs(payload)
    }, [getPayload, sendDocs, onClose])

    useEffect(() => {
        const uploadParam = searchParam.get('upload')
        const docDetail = clientData?.docs?.filter(
            (doc) => doc.shortname === uploadParam
        )
        if (!docDetail?.length) {
            return
        }

        docDetail.forEach((doc) => {
            const detail = {
                url: doc.docpath,
                file: null,
                name: doc.docName,
                type: doc.extension,
                id: doc.custDocId,
                label: doc.label,
                proofType: doc.type,
                shortName: doc.shortname,
            }
            if (doc.label === 'front') {
                setFrontDocDetail(detail)
            } else {
                setBackDocDetail(detail)
            }
        })
    }, [clientData?.docs, searchParam])

    return {
        documentType,
        onClose,
        frontDocDetail,
        setFrontDocDetail,
        backDocDetail,
        setBackDocDetail,
        handleUploadedDocs,
        isDisabled,
    }
}
