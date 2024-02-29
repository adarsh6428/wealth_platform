import { Close } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import { Box, Card, IconButton, Stack, Typography } from '@mui/material'
import { FC, SetStateAction } from 'react'
import { Document, Page } from 'react-pdf'
import { toast } from 'react-toastify'
import { ButtonContainer } from 'src/components'
import { AllowedTypes } from 'src/modules/addClient/constant'
import { IArtifacts, compressImage } from 'src/utilities'
import { IDocDetailGeneric } from '../hooks/useUploadCheque'

interface IDocumentUploadCard {
    isLoading: boolean
    documentDetail?: IArtifacts
    onClose: () => void
    handleUploadDocs: () => void
    isDisabled: boolean
    frontDocDetail: IDocDetailGeneric | null
    setFrontDocDetail: React.Dispatch<SetStateAction<IDocDetailGeneric | null>>
    backDocDetail: IDocDetailGeneric | null
    setBackDocDetail: React.Dispatch<SetStateAction<IDocDetailGeneric | null>>
    handleDelete: (side: 'front' | 'back') => void
}
export const DocumentUploadCheque: FC<IDocumentUploadCard> = ({
    isLoading,
    documentDetail,
    onClose,
    handleUploadDocs,
    isDisabled,
    frontDocDetail,
    setFrontDocDetail,
    backDocDetail,
    setBackDocDetail,
    handleDelete,
}) => (
    <>
        <Stack bgcolor="background.default" p={2}>
            <IconButton
                sx={{ alignSelf: 'flex-start', px: 0 }}
                onClick={onClose}
            >
                <Close />
            </IconButton>
            <Typography variant="h4" sx={{ fontWeight: 800, paddingY: 2 }}>
                Upload Cheque
            </Typography>
            <Stack gap={2} flex={1}>
                <DocUploadCard
                    title="Front Side"
                    subtitle="IFSC, A/C Number should be clearly visible"
                    docDetail={frontDocDetail}
                    setDocDetail={setFrontDocDetail}
                    handleDelete={() => handleDelete('front')}
                />
                {documentDetail?.doclabel === 'both' ? (
                    <DocUploadCard
                        title="Back Side"
                        subtitle="Signature to be present & clearly visible"
                        docDetail={backDocDetail}
                        setDocDetail={setBackDocDetail}
                        handleDelete={() => handleDelete('back')}
                    />
                ) : null}
            </Stack>
        </Stack>
        <ButtonContainer>
            <LoadingButton
                loading={isLoading}
                variant="contained"
                fullWidth
                onClick={handleUploadDocs}
                disabled={isDisabled}
            >
                Save Document
            </LoadingButton>
        </ButtonContainer>
    </>
)

interface IDocUploadCard {
    title: 'Front Side' | 'Back Side'
    subtitle?: string
    docDetail: IDocDetailGeneric | null
    setDocDetail: React.Dispatch<SetStateAction<IDocDetailGeneric | null>>
    handleDelete: () => void
}

const DocUploadCard: React.FC<IDocUploadCard> = ({
    title,
    subtitle,
    docDetail,
    setDocDetail,
    handleDelete,
}) => {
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

        const compressedFile = await compressImage(file)
        if (!compressedFile) return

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
                    {subtitle && (
                        <Typography
                            variant="body2"
                            sx={{ wordBreak: 'break-word' }}
                        >
                            {subtitle}
                        </Typography>
                    )}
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
