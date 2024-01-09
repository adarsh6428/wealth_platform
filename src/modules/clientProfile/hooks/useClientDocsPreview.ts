import { AxiosResponse } from 'axios'
import { useMemo, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import { IDocs } from 'src/modules/addClient/components'

export const useClientDocsPreview = () => {
    const [fetchedDocs, setFetchedDocs] = useState<IDocs[]>()
    const { customerId } = useParams()
    const getFetchedDocuments = useQuery(
        ['getFetchedDocuments'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getFetchedDocuments', {
                    customerId: customerId ?? '',
                })
            ),

        {
            onSuccess: (res) => {
                setFetchedDocs(res?.data?.response)
            },
            onError: (err) => console.log(err),
            enabled: !fetchedDocs && !!customerId,
        }
    )

    const deleteDocs = useMutation(
        ['deleteDocs'],
        (id: string) => authAxios.delete(getApiUrl('deleteDocs', { id })),
        {
            onSuccess: () => {
                toast.success('Document deleted successfully')
                getFetchedDocuments.refetch()
            },
        }
    )
    const handleDeleteDocs = (id: string) => {
        deleteDocs.mutate(id)
    }
    const uniqueDocs = useMemo(() => {
        const documentMap = fetchedDocs?.reduce(
            (acc: IDocs[], document: IDocs) => {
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
    }, [fetchedDocs])

    return { fetchedDocs, getFetchedDocuments, handleDeleteDocs, uniqueDocs }
}
