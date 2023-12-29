import NavigateNextOutlinedIcon from '@mui/icons-material/NavigateNextOutlined'
import { Box, Button, Divider, Stack, Typography } from '@mui/material'
import { ChangeEvent, useRef, useState } from 'react'
import { AgentDocumentStyles } from '../..'
import { useProfileCertificate } from '../hooks'

export const ProfileCertificates = () => {
    const [activeDocNumber, setActiveDocNumber] = useState<number>(0)
    const maxCertificatesLength = 10

    const handleShowCertificate = (value: number) => {
        setActiveDocNumber(value)
    }

    const { profileCertificateForm } = useProfileCertificate()

    const handleAddCertificate = () => {
        const currentValues = profileCertificateForm.getValues('certificates')

        if (currentValues) {
            const newCertificateNumber = currentValues.length + 1
            const newCertificate = {
                name: `certificate ${newCertificateNumber}`,
                file: '',
                isRequired: false,
            }
            profileCertificateForm.setValue('certificates', [
                ...currentValues,
                newCertificate,
            ])
        }
    }

    const [isDragging, setIsDragging] = useState(false)

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        setIsDragging(false)
    }

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
    }

    const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        setIsDragging(false)

        const { files } = e.dataTransfer
        if (files.length > 0) {
            const file: File = files[0]
            const base64String = await convertFileToBase64(file)
            profileCertificateForm.setValue(
                `certificates.${activeDocNumber}.file`,
                base64String
            )
        }
    }

    const convertFileToBase64 = (file: File): Promise<string> =>
        new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.onloadend = () => resolve(reader.result as string)
            reader.onerror = reject
            reader.readAsDataURL(file)
        })

    const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { files } = e.target
        if (files && files.length > 0) {
            handleFileDrop(files)
        }
    }

    const handleFileDrop = async (files: FileList) => {
        const file = files[0]
        const base64String = await convertFileToBase64(file)
        profileCertificateForm.setValue(
            `certificates.${activeDocNumber}.file`,
            base64String
        )
    }

    const fileInputRef = useRef<HTMLInputElement | null>(null)

    return (
        <AgentDocumentStyles>
            <Box className="document-container">
                <Stack className="certificate-list">
                    {profileCertificateForm
                        .watch('certificates')
                        ?.map((item, index) => (
                            <Stack
                                key={item.name}
                                className={`document-list-item ${
                                    activeDocNumber === index ? 'active' : ''
                                }`}
                            >
                                <Typography className="title">
                                    {item.name}
                                </Typography>
                                {item.isRequired && (
                                    <Typography className="required-text">
                                        Required
                                    </Typography>
                                )}
                                <Divider flexItem />
                                {item.file === '' ? (
                                    <Button
                                        variant="text"
                                        className="document-list-btn"
                                        disableRipple
                                        onClick={() =>
                                            handleShowCertificate(index)
                                        }
                                    >
                                        Add Certificate
                                        <NavigateNextOutlinedIcon />
                                    </Button>
                                ) : (
                                    <Button
                                        variant="text"
                                        className="document-list-btn"
                                        disableRipple
                                        onClick={() =>
                                            handleShowCertificate(index)
                                        }
                                    >
                                        View / Edit Certificate
                                        <NavigateNextOutlinedIcon />
                                    </Button>
                                )}
                            </Stack>
                        ))}
                    {(profileCertificateForm.watch('certificates')?.length ??
                        0) < maxCertificatesLength && (
                        <Button
                            className="add-more-btn"
                            onClick={() => handleAddCertificate()}
                        >
                            Add More Certificates
                        </Button>
                    )}
                </Stack>
                {profileCertificateForm.watch('certificates')?.map(
                    (item, index) =>
                        index === activeDocNumber && (
                            <Stack key={item.name} className="image-container">
                                <Typography className="title">
                                    {item.name}
                                </Typography>
                                <Box
                                    className="upload-doc"
                                    onDragEnter={handleDragEnter}
                                    onDragLeave={handleDragLeave}
                                    onDragOver={handleDragOver}
                                    onDrop={(e) => handleDrop(e)}
                                    onClick={() =>
                                        fileInputRef?.current?.click()
                                    }
                                >
                                    <input
                                        type="file"
                                        accept="image/*"
                                        ref={fileInputRef}
                                        style={{
                                            display: 'none',
                                        }}
                                        onChange={(e) =>
                                            handleFileInputChange(e)
                                        }
                                    />
                                    {item.file ? (
                                        <img
                                            src={
                                                item.file.startsWith('data:')
                                                    ? item.file
                                                    : `data:image/png;base64,${item.file}`
                                            }
                                            alt="Uploaded"
                                            style={{
                                                maxWidth: '100%',
                                                maxHeight: '350px',
                                                objectFit: 'contain',
                                            }}
                                        />
                                    ) : (
                                        <>
                                            <Box
                                                width="24"
                                                component="img"
                                                className="upload-doc-img"
                                                src="/assets/icons/upload-doc.svg"
                                            />
                                            <Typography className="upload-doc-text">
                                                {isDragging
                                                    ? 'Drop here to upload'
                                                    : 'Drag & Drop / Click to Upload'}
                                            </Typography>
                                        </>
                                    )}
                                </Box>
                            </Stack>
                        )
                )}
            </Box>
        </AgentDocumentStyles>
    )
}
