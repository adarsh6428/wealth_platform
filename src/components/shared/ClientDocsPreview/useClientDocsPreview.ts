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
    compressImage,
    makeBase64,
} from 'src/utilities'

type ICustomerDocDetail = Omit<
    ICustomerAllDetails['docDetails'][number],
    'type'
> & { type: string[] }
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

    const handleDeleteDocs = async (doc: ICustomerDocDetail) => {
        customerData?.docDetails
            ?.filter((d) => d.shortname === doc.shortname)
            .forEach(({ custDocId }) =>
                deleteDocs.mutateAsync(custDocId.toString())
            )
    }
    const uniqueDocs = useMemo(() => {
        const documentMap = customerData?.docDetails
            ?.reverse()
            .reduce(
                (
                    acc: ICustomerDocDetail[],
                    current: ICustomerAllDetails['docDetails'][number]
                ) => {
                    const foundSubtypeObj = acc.find(
                        (obj) => obj.shortname === current.shortname
                    )
                    if (foundSubtypeObj) {
                        const result = acc.map((obj) => {
                            if (obj.shortname === current.shortname) {
                                return {
                                    ...obj,
                                    type: [...obj.type, current.type],
                                }
                            }
                            return obj
                        })
                        return result
                    }
                    return [...acc, { ...current, type: [current.type] }]
                },
                []
            )

        return documentMap?.filter(
            ({ shortname }: ICustomerDocDetail) =>
                shortname !== ProfileShortName
        )
    }, [customerData?.docDetails])

    const id = customerData?.docDetails?.find(
        (doc) => doc.shortname === ProfileShortName
    )?.custDocId

    const handlePostProfilePhoto = async (img: File) => {
        const file = img
        const compressedFile = await compressImage(file)
        if (!compressedFile) return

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
                    label: file.name,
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
