import { Close } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Container,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { FC, SetStateAction } from 'react'
import { Document, Page } from 'react-pdf'
import { useMutation, useQueryClient } from 'react-query'
import { toast } from 'react-toastify'
import { ButtonContainer } from 'src/components'
import { authAxios, getApiUrl } from 'src/http'
import { AllowedTypes } from 'src/modules/addClient/constant'
import { IDocDetail } from 'src/modules/addClient/hooks'
import { useAddClientContext } from 'src/providers'
import { IArtifacts, compressImage } from 'src/utilities'

interface IDocumentUploadCard {
    documentType?: IArtifacts
    onClose: () => void
    handleUploadedDocs: () => void
    isDisabled: boolean
    frontDocDetail: IDocDetail | null
    setFrontDocDetail: React.Dispatch<SetStateAction<IDocDetail | null>>
    backDocDetail: IDocDetail | null
    setBackDocDetail: React.Dispatch<SetStateAction<IDocDetail | null>>
}
export const DocumentUploadCard: FC<IDocumentUploadCard> = ({
    documentType,
    onClose,
    handleUploadedDocs,
    isDisabled,
    frontDocDetail,
    setFrontDocDetail,
    backDocDetail,
    setBackDocDetail,
}) => (
    <Container
        sx={{
            px: 0,
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
        }}
    >
        <Stack flex={1} bgcolor="background.default" p={2}>
            <IconButton sx={{ alignSelf: 'flex-start' }} onClick={onClose}>
                <Close />
            </IconButton>
            <Typography variant="h4" sx={{ fontWeight: 800, paddingY: 2 }}>
                Capture {documentType?.subtypedisplay ?? 'Document'}
            </Typography>
            <Stack gap={2} flex={1}>
                <DocUploadCard
                    title="Front Side"
                    docDetail={frontDocDetail}
                    setDocDetail={setFrontDocDetail}
                />
                {documentType?.doclabel === 'both' ? (
                    <DocUploadCard
                        title="Back Side"
                        docDetail={backDocDetail}
                        setDocDetail={setBackDocDetail}
                    />
                ) : null}
            </Stack>
        </Stack>
        <ButtonContainer>
            <Button
                variant="contained"
                fullWidth
                onClick={handleUploadedDocs}
                disabled={isDisabled}
            >
                Save Document
            </Button>
        </ButtonContainer>
    </Container>
)

interface IDocUploadCard {
    title: 'Front Side' | 'Back Side'
    docDetail: IDocDetail | null
    setDocDetail: React.Dispatch<SetStateAction<IDocDetail | null>>
}

export const DocUploadCard: React.FC<IDocUploadCard> = ({
    title,
    docDetail,
    setDocDetail,
}) => {
    const { clientData } = useAddClientContext()

    const handleImageChange = async (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0]
        if (!file) {
            return
        }
        const selectedFileType = file.type

        if (!AllowedTypes.includes(selectedFileType)) {
            return toast.error('Invalid File Type')
        }
        let compressedFile: File = file

        if (selectedFileType !== 'application/pdf') {
            compressedFile = (await compressImage(file)) as File
            if (!compressedFile) return
        }

        const blob = new Blob([compressedFile], { type: compressedFile.type })
        const url = URL.createObjectURL(blob)
        setDocDetail((pre) => ({
            id: pre?.id ?? 0,
            file: compressedFile,
            url,
            name: compressedFile.name,
            type: compressedFile.type,
            label: pre?.label ?? '',
            proofType: pre?.proofType ?? '',
        }))
    }

    const queryClient = useQueryClient()

    const deleteDocs = useMutation(['deleteDocs'], (id: string) =>
        authAxios.delete(getApiUrl('deleteDocs', { id }))
    )

    const handleDeleteDocs = async () => {
        const docsToDelete = clientData?.docs?.filter(
            (item) =>
                item.shortname === docDetail?.shortName &&
                item.label === docDetail?.label
        )
        const deleteDocPromise = docsToDelete?.map((doc) =>
            deleteDocs.mutateAsync(doc.custDocId?.toString() ?? '')
        )
        if (!deleteDocPromise) return
        await Promise.all(deleteDocPromise ?? [])
        queryClient.refetchQueries('getFetchedDocuments')
        toast.success('Document Successfully Deleted')
        setDocDetail(() => ({ id: 0 }))
    }

    const handleDelete = async () => {
        if (docDetail?.id !== 0) {
            handleDeleteDocs()
            return
        }
        setDocDetail((prev) => ({ id: prev?.id ?? 0 }))
    }

    return (
        <Card component={Stack} sx={{ p: 2, borderRadius: 2 }}>
            {docDetail?.url ? (
                <Box sx={{ p: 2, borderRadius: 2, width: '100%' }}>
                    {docDetail?.type === 'application/pdf' ? (
                        <Document file={docDetail.url}>
                            <Page
                                scale={0.5}
                                pageNumber={1}
                                renderTextLayer={false}
                                renderAnnotationLayer={false}
                            />
                        </Document>
                    ) : (
                        <Box
                            component="img"
                            sx={{
                                width: '100%',
                                objectFit: 'contain',
                                maxHeight: '40vh',
                            }}
                            src={docDetail?.url}
                        />
                    )}
                </Box>
            ) : null}
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <Stack gap={0.75}>
                    <Typography variant="h6">{title}</Typography>
                    <Typography
                        variant="caption"
                        sx={{ wordBreak: 'break-word' }}
                    >
                        {docDetail?.name ?? 'Filename appears here'}
                    </Typography>
                </Stack>
                {docDetail?.url ? (
                    <IconButton onClick={handleDelete}>
                        <Box
                            component="img"
                            src="/assets/icons/deleteIcon.svg"
                        />
                    </IconButton>
                ) : (
                    <Stack component="label">
                        <Box
                            sx={{
                                transform: 'rotate(180deg)',
                            }}
                            component="img"
                            src="/assets/icons/download.svg"
                        />
                        <input
                            type="file"
                            accept={AllowedTypes.join(',')}
                            onChange={handleImageChange}
                            hidden
                        />
                    </Stack>
                )}
            </Stack>
        </Card>
    )
}
