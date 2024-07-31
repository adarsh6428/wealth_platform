import { useCallback, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import { IDocFormat } from 'src/modules/Home'
import { useCustomerContext, useLoginStore } from 'src/providers'
import { IComments, Nullable, makeBase64 } from 'src/utilities'

export const useCustomerNote = () => {
    const [docs, setDocs] = useState<Nullable<IDocFormat[]>>(null)
    const [prospectComments, setProspectComments] =
        useState<Nullable<IComments[]>>(null)
    const [isAddCommentOpen, setIsAddCommentOpen] = useState(false)
    const [
        isDeleteCommentAttachmentActive,
        setIsDeleteCommentAttachmentActive,
    ] = useState<boolean>(false)
    const [isDeleteCommentActive, setIsDeleteCommentActive] =
        useState<boolean>(false)
    const [activeComment, setActiveComment] = useState<string>('')
    const [commentText, setCommentText] = useState<string>('')
    const [isViewDocOpen, setIsViewDocOpen] = useState<boolean>(false)
    const [currentViewDoc, setCurrentViewDoc] = useState({ name: '', file: '' })
    const [commentMenuAnchorEl, setCommentMenuAnchorEl] =
        useState<null | HTMLElement>(null)
    const [openMenu, setOpenMenu] = useState<string>('')

    const { customerData } = useCustomerContext()

    // Get Customer Notes
    const getComments = useQuery(
        ['GetCustomerComment', customerData?.customerId],
        () =>
            authAxios.get(
                getApiUrl('GetCustomerComment', {
                    customerId: customerData?.customerId ?? '',
                    category: 'NOTES',
                })
            ),
        {
            enabled: !!customerData?.customerId,
            onSuccess: (res) => {
                const resData: IComments[] = res?.data?.response
                const sortedData = resData?.sort(
                    (c1, c2) =>
                        new Date(c2.createdOn).getTime() -
                        new Date(c1.createdOn).getTime()
                )
                setProspectComments(sortedData)
            },
        }
    )

    const postComment = useMutation(
        ['SaveCustomerComment'],
        (data: {
            comments: string
            customerId: string
            createdBy: string
            category: string
            lstdocument: {
                docfile: string
                docname: string
                contentyype: Nullable<string>
                id?: string
            }[]
        }) => authAxios.post(getApiUrl('SaveCustomerComment'), data),
        {
            onSuccess: () => {
                getComments.refetch()
                setCommentText('')
                setIsAddCommentOpen(false)
                setDocs(null)
                setCommentMenuAnchorEl(null)
                setActiveComment('')
                setOpenMenu('')
            },
        }
    )

    const handleDocs = useCallback(
        ({ imgList }: { imgList: FileList }) => {
            const uploaded = Array.from(imgList).map(async (file) => {
                if (
                    !file.type.startsWith('image/') &&
                    file.type !== 'application/pdf'
                ) {
                    toast.error('Only image and PDF files are allowed')
                    return null
                }
                if (file.size > 5 * 1024 * 1024) {
                    toast.error('File Size greater than 5MB')
                    return null
                }
                const toBeConvertedFile = file
                const base64File = await makeBase64(toBeConvertedFile)
                return { image: base64File, name: file.name }
            })

            Promise.all(uploaded).then((res) => {
                const validFiles = res.filter(
                    (file): file is { image: string; name: string } =>
                        file !== null
                )
                setDocs(validFiles)
            })
        },
        [setDocs]
    )

    const { loggedInData: userLoggedInData } = useLoginStore()
    const [addNoteSuccess, setAddNoteSuccess] = useState(false)
    const postCustomerNote = () => {
        postComment.mutate(
            {
                ...(activeComment && { id: activeComment }), // Edit Comment
                comments: commentText,
                customerId: customerData?.customerId ?? '',
                createdBy: userLoggedInData?.userid ?? '',
                category: 'NOTES',
                lstdocument: (docs ?? [])?.map((doc) => ({
                    docfile: doc.image.slice(doc.image.indexOf(',') + 1),
                    // docfile: makeBase64(doc.image),
                    docname: doc.name,
                    contentyype: doc.image.substring(
                        doc.image.indexOf('data:') + 5,
                        doc.image.indexOf(';')
                    ),
                })),
            },
            {
                onSuccess: () => {
                    setAddNoteSuccess(true)
                },
            }
        )
    }

    const handleDeleteDoc = (docName: string) => {
        setDocs((prevState) => {
            if (prevState) {
                const filteredDocs = prevState.filter(
                    (doc) => doc.name !== docName
                )
                return filteredDocs.length > 0 ? filteredDocs : null
            }
            return null
        })
    }

    const deleteComment = useMutation(
        ['DeleteCustomerCommentsAndDoc'],
        ({ id, delType }: { id: string; delType: string }) =>
            authAxios.post(getApiUrl('DeleteCustomerCommentsAndDoc'), {
                id,
                deleteType: delType,
                updatedBy: userLoggedInData?.userid,
            }),
        {
            onSuccess: () => {
                getComments.refetch()
                setActiveComment('')
            },
        }
    )
    const handleDeleteCommentAttachment = (documentId: string) => {
        deleteComment.mutate({
            delType: 'DOCUMENT',
            id: documentId.toString(),
        })
    }

    const handleDeleteComment = (commentId: string) => {
        deleteComment.mutate({
            delType: 'NOTES',
            id: commentId.toString(),
        })
    }

    return {
        getComments,
        prospectComments,
        setIsAddCommentOpen,
        setIsDeleteCommentAttachmentActive,
        isDeleteCommentAttachmentActive,
        setIsDeleteCommentActive,
        isDeleteCommentActive,
        setActiveComment,
        activeComment,
        setCommentText,
        commentMenuAnchorEl,
        setCommentMenuAnchorEl,
        openMenu,
        setOpenMenu,
        isAddCommentOpen,
        postComment,
        handleDocs,
        postCustomerNote,
        commentText,
        docs,
        setIsViewDocOpen,
        setCurrentViewDoc,
        currentViewDoc,
        handleDeleteDoc,
        isViewDocOpen,
        handleDeleteCommentAttachment,
        handleDeleteComment,
        addNoteSuccess,
        setAddNoteSuccess,
    }
}
