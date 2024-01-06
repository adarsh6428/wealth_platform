import { useMutation } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'

interface IUpdateBulkArguments {
    updateType: string
    statuscode?: string
    AssigendTo?: string
    loggedUserID: string
    lstUserID: string[]
}

export const useUpdateBulkStatus = () => {
    const saveAdminDocs = useMutation(
        ['updateUserStatusinBulk'],
        (values: IUpdateBulkArguments) =>
            authAxios.post(getApiUrl('updateUserStatusinBulk'), values),
        {
            onSuccess: (res) => {
                console.log(res)
            },
            onError: (err) => {
                console.log(err)
            },
        }
    )

    return {
        saveAdminDocs,
    }
}
