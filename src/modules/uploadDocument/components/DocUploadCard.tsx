import { Box, Card, IconButton, Stack, Typography } from '@mui/material'
import { SetStateAction } from 'react'
import { Document, Page } from 'react-pdf'
import { toast } from 'react-toastify'
import { AllowedTypes } from 'src/modules/addClient/constant'
import { compressImage } from 'src/utilities'
import { IDocDetail } from './UploadDocumentDialog'

interface IDocUploadCard {
    title: 'Front Side' | 'Back Side'
    docDetail: IDocDetail
    setDocDetail: React.Dispatch<SetStateAction<IDocDetail>>
}

export const DocUploadCard: React.FC<IDocUploadCard> = ({
    title,
    docDetail,
    setDocDetail,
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
        console.log(url)
        setDocDetail((pre) => ({
            id: pre?.id ?? 0,
            file: compressedFile,
            url,
            name: compressedFile.name,
            type: pre?.type,
            subType: pre?.subType,
            label: pre?.label,
        }))
    }
    console.log('docDetail', docDetail)

    const handleDelete = async () => {
        if (docDetail?.id !== 0) {
            // handleDeleteDocs()
            alert('how to delete')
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
