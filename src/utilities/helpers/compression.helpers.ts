import imageCompression, { Options } from 'browser-image-compression'
import { toast } from 'react-toastify'

const compressionOptions = {
    maxSizeMB: 4.9,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
}

export const compressImage = async (
    image: File,
    options?: Options,
    errorMsg?: string
) => {
    const compressedFile = await imageCompression(image, {
        ...compressionOptions,
        ...options,
    })
    if (
        compressedFile.size >
        (options?.maxSizeMB ?? compressionOptions.maxSizeMB + 0.1) * 1000000
    ) {
        toast.error(errorMsg ?? 'Upload file size is too large')
        return null
    }

    return compressedFile
}
