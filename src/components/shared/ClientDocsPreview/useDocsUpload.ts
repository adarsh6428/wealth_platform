import { useCallback, useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useMutation, useQueryClient } from 'react-query'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import {
    IArtifacts,
    ICustomerAllDetails,
    ISendUploadedDocs,
    Nullable,
    makeBase64,
} from 'src/utilities'
import { useRequiredDocs } from '.'

export interface IDocDetail {
    file?: Nullable<File>
    url?: string
    name?: string
    type?: Nullable<string>
    id?: number
}

export const useDocsUpload = ({
    customerId,
    uniqueDocs,
}: {
    customerId?: string
    uniqueDocs: (Omit<ICustomerAllDetails['docDetails'][number], 'type'> & {
        type: string[]
    })[]
}) => {
    const queryClient = useQueryClient()
    const [isOpen, setIsOpen] = useState(false)
    const [frontDocDetail, setFrontDocDetail] =
        useState<Nullable<IDocDetail>>(null)
    const [backDocDetail, setBackDocDetail] =
        useState<Nullable<IDocDetail>>(null)
    const [isDialogVersionOpen, setIsDialogVersionOpen] = useState(false)
    const { data } = useRequiredDocs({ customerId, JourneyType: 'KYC' })
    const additionData = data?.mandatory?.concat(data?.notMandatory)

    const documentOption = useMemo(
        () =>
            additionData?.map(
                ({ subtypedisplay, subtypevalue }: IArtifacts) => ({
                    label: subtypedisplay,
                    value: subtypevalue,
                    disabled: uniqueDocs?.some(
                        ({ shortname }) => shortname === subtypevalue
                    ),
                })
            ),
        [additionData, uniqueDocs]
    )
    const documentForm = useForm<{ document: string }>()
    const selectedDoc = useWatch({
        name: 'document',
        control: documentForm.control,
    })
    const documentType = useMemo(
        () =>
            additionData?.find(
                ({ subtypevalue }: IArtifacts) => subtypevalue === selectedDoc
            ),
        [selectedDoc, additionData]
    )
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
        documentForm.reset()
        setIsOpen(false)
    }, [documentForm])

    const { mutate: sendDocs } = useMutation(
        ['submitDocs'],
        (data: Nullable<ISendUploadedDocs>) =>
            authAxios.post(getApiUrl('submitDocs'), data),
        {
            onSuccess: (_, payload) => {
                onClose()
                queryClient.refetchQueries([
                    'getCustomerAllDetails',
                    customerId,
                ])
                toast.success('Documents uploaded successfully')
                setIsDialogVersionOpen(false)
            },
            onError: (err) => console.log(err),
        }
    )

    const getPayload = useCallback(async () => {
        if (isDisabled || !documentType) return null
        try {
            const artifacts = await Promise.all(
                sides?.flatMap(async (side) => {
                    const { file } =
                        side === 'front' ? frontDocDetail! : backDocDetail!
                    if (!file) {
                        return null
                    }
                    const base64File = await makeBase64(file)
                    return documentType.type?.map((type: string) => ({
                        custDocID: 0,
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

    const handleUploadDialogOpen = () => {
        setIsOpen(true)
    }

    return {
        documentType,
        onClose,
        frontDocDetail,
        setFrontDocDetail,
        backDocDetail,
        setBackDocDetail,
        handleUploadedDocs,
        isDisabled,
        documentForm,
        documentOption,
        isOpen,
        handleUploadDialogOpen,
        requireDoc: data,
        isDialogVersionOpen,
        setIsDialogVersionOpen,
    }
}
