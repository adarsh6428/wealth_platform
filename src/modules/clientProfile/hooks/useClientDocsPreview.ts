import imageCompression from 'browser-image-compression'
import { useMemo } from 'react'
import { useMutation } from 'react-query'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import { ProfileShortName } from 'src/modules/addClient/constant'
import { useCustomerContext } from 'src/providers'
import {
    ICustomerAllDetails,
    ISendUploadedDocs,
    Nullable,
    makeBase64,
} from 'src/utilities'

export const useClientDocsPreview = () => {
    const { customerId } = useParams()
    const { getCustomer, customerData } = useCustomerContext()

    const deleteDocs = useMutation(
        ['deleteDocs'],
        (id: string) => authAxios.delete(getApiUrl('deleteDocs', { id })),
        {
            onSuccess: () => {
                toast.success('Document deleted successfully')
                getCustomer.refetch()
            },
        }
    )

    const submitProfilePhoto = useMutation(
        ['submitProfilePhoto'],
        (data: Nullable<ISendUploadedDocs>) =>
            authAxios.post(getApiUrl('submitDocs'), data),
        {
            onSuccess: () => {
                getCustomer.refetch()
                toast.success('Profile updated successfully')
            },
            onError: (err) => console.log(err),
        }
    )

    const handleDeleteDocs = (id: string) => {
        deleteDocs.mutate(id)
    }
    const uniqueDocs = useMemo(() => {
        const documentMap = customerData?.docDetails?.reduce(
            (
                acc: ICustomerAllDetails['docDetails'],
                document: ICustomerAllDetails['docDetails'][0]
            ) => {
                const existingDocument = acc.find(
                    (d) => d.custDocId === document.custDocId
                )
                if (!existingDocument) {
                    acc.push(document)
                }
                return acc
            },
            []
        )

        return documentMap
    }, [customerData?.docDetails])

    const id = customerData?.docDetails?.find(
        (doc) => doc.shortname === ProfileShortName
    )?.custDocId

    const handlePostProfilePhoto = async (img: File) => {
        const file = img

        const compressionOptions = {
            maxSizeMB: 4.9,
            maxWidthOrHeight: 1920,
            useWebWorker: true,
        }
        const compressedFile = await imageCompression(file, compressionOptions)

        if (compressedFile.size > 5000000) {
            toast.error('Upload compressed image')
            return Promise.reject()
        }
        const base64File = await makeBase64(compressedFile)
        submitProfilePhoto.mutate({
            customerId: customerId ?? '',
            artifacts: [
                {
                    custDocID: id ?? 0,
                    imagefile:
                        base64File?.slice(base64File.indexOf(',') + 1) ?? '',
                    type: 'ID_PROOF',
                    subtype: ProfileShortName,
                    label: '',
                    isOcrchecked: true,
                    contentyype:
                        base64File?.substring(
                            base64File.indexOf('data:') + 5,
                            base64File?.indexOf(';')
                        ) ?? '',
                },
            ],
        })
    }

    return { handleDeleteDocs, uniqueDocs, handlePostProfilePhoto }
}
