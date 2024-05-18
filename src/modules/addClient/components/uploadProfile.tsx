import { Camera, Close } from '@mui/icons-material'
import {
    Box,
    Button,
    Container,
    Dialog,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { FC, SetStateAction } from 'react'
import { toast } from 'react-toastify'
import { Nullable, compressImage } from 'src/utilities'
import { AllowedTypes } from '../constant'
import { IDocDetail } from '../hooks'

interface IProfileUpload {
    isOpen: boolean
    onClose: () => void
    docDetail: Nullable<IDocDetail>
    setDocDetail: React.Dispatch<SetStateAction<Nullable<IDocDetail>>>
    handleUploadedDocs: () => void
}

export const UploadProfile: FC<IProfileUpload> = ({
    isOpen,
    onClose,
    docDetail,
    setDocDetail,
    handleUploadedDocs,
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
        setDocDetail({
            file: compressedFile,
            url,
            name: compressedFile.name,
            type: compressedFile.type,
        })
    }

    const resetImageUrl = () => {
        setDocDetail(null)
    }

    return (
        <Dialog open={isOpen} fullScreen onClose={onClose}>
            <Container sx={{ px: 0, height: '100%' }}>
                <Stack bgcolor="background.default" height="100%" p={2}>
                    <IconButton
                        sx={{ alignSelf: 'flex-start' }}
                        onClick={onClose}
                    >
                        <Close />
                    </IconButton>
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 800,
                            paddingY: 2,
                        }}
                    >
                        Capture Profile Photo
                    </Typography>

                    {docDetail ? (
                        <Stack alignItems="center" gap={2} height="100%">
                            <Box
                                component="img"
                                src={docDetail.url}
                                alt="profile"
                                sx={{
                                    width: '100%',
                                    borderRadius: 2,
                                    objectFit: 'cover',
                                }}
                            />
                            <Box flex={1} />
                            <Button
                                variant="text"
                                fullWidth
                                onClick={resetImageUrl}
                            >
                                Retake
                            </Button>
                            <Divider sx={{ width: '100%' }} />
                            <Button
                                variant="contained"
                                fullWidth
                                onClick={handleUploadedDocs}
                            >
                                Save Photo
                            </Button>
                        </Stack>
                    ) : (
                        <Stack alignItems="center" gap={2} height="100%">
                            <Box flex={1} />
                            <Stack
                                sx={{
                                    padding: '24px',
                                    backgroundColor: 'info.dark',
                                    borderRadius: '50%',
                                    width: '64px',
                                    height: '64px',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                                component="label"
                            >
                                <Camera />
                                <input
                                    type="file"
                                    accept="image/*"
                                    capture="user"
                                    onChange={handleImageChange}
                                    hidden
                                />
                            </Stack>
                            <Divider sx={{ width: '100%' }} />
                            <Button variant="text" component="label">
                                Select From Gallery
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    hidden
                                />
                            </Button>
                        </Stack>
                    )}
                </Stack>
            </Container>
        </Dialog>
    )
}
