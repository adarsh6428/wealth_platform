import { Close } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Dialog,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import React, { SetStateAction } from 'react'
import { Document, Page } from 'react-pdf'
import { toast } from 'react-toastify'
import { ButtonContainer } from 'src/components'
import { UploadProfile } from '.'
import { AllowedTypes, ProfileShortName } from '../constant'
import { IDocDetail, useDocsUpload } from '../hooks'

export const UploadDocument = () => {
    const {
        documentType,
        onClose,
        frontDocDetail,
        setFrontDocDetail,
        backDocDetail,
        setBackDocDetail,
        handleUploadedDocs,
        isDisabled,
    } = useDocsUpload()

    if (documentType?.subtypevalue === ProfileShortName) {
        return (
            <UploadProfile
                isOpen={documentType?.subtypevalue === ProfileShortName}
                onClose={onClose}
                docDetail={frontDocDetail}
                setDocDetail={setFrontDocDetail}
                handleUploadedDocs={handleUploadedDocs}
            />
        )
    }

    return (
        <Dialog
            open={Boolean(documentType)}
            fullScreen
            onClose={onClose}
            PaperProps={{
                sx: {
                    bgcolor: 'background.default',
                },
            }}
        >
            <Stack bgcolor="background.default" p={2}>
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
        </Dialog>
    )
}

interface IDocUploadCard {
    title: 'Front Side' | 'Back Side'
    docDetail: IDocDetail | null
    setDocDetail: React.Dispatch<SetStateAction<IDocDetail | null>>
}

const DocUploadCard: React.FC<IDocUploadCard> = ({
    title,
    docDetail,
    setDocDetail,
}) => {
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) {
            return
        }
        const selectedFileType = file.type

        if (!AllowedTypes.includes(selectedFileType)) {
            return toast.error('Invalid File Type')
        }
        const blob = new Blob([file], { type: file.type })
        const url = URL.createObjectURL(blob)
        setDocDetail({ file, url, name: file.name, type: file.type })
    }
    const handleDelete = () => {
        setDocDetail(null)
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
                    <Typography variant="caption">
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
                        <Box component="img" src="/assets/icons/download.svg" />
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
