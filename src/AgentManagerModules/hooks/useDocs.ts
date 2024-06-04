import { useMutation, useQueryClient } from 'react-query'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentDocs } from 'src/modules/addAgentV2/hooks'
import { useAgentBoardingContext } from 'src/providers'
import { IagentDetails, UserDoc } from 'src/utilities'

interface AddDocs {
    userid: string
    artifacts: [
        {
            imagefile: string
            type: string
            subtype: string
            label: string
            contentyype: string
            isOcrchecked: true
            userDocId?: number
        },
    ]
}

export const useAdminDocs = () => {
    const { agentDetailAPI, setAgentDetailAPI } = useAgentBoardingContext()
    const { handleFetchedDocuments } = useAgentDocs()
    const queryClient = useQueryClient()
    const saveAdminDocs = useMutation(
        ['addAgentDocs'],
        (values: AddDocs) => authAxios.post(getApiUrl('addAgentDocs'), values),
        {
            onSuccess: (res) => {
                setAgentDetailAPI((prevState) => {
                    if (!prevState) {
                        return {
                            userDocs: res.data.response as UserDoc[],
                        } as IagentDetails
                    }

                    return {
                        ...prevState,
                        userDocs: res.data.response as UserDoc[],
                    }
                })
                queryClient.refetchQueries('getAgentUserDetail')
            },
            onError: (err) => {
                console.log(err)
            },
        }
    )

    const deleteAdminDocs = useMutation(
        ['deleteAgentDocs'],
        (values: { docId: number }) =>
            authAxios.delete(
                getApiUrl(`deleteAgentDocs`, {
                    userdocid: values.docId.toString(),
                })
            ),
        {
            onSuccess: (res, values) => {
                toast(res.data.response)
                const userDocIdToRemove = values?.docId

                if (userDocIdToRemove && agentDetailAPI?.userDocs) {
                    const updatedUserDocs = agentDetailAPI.userDocs.filter(
                        (doc) => doc.userDocId !== userDocIdToRemove
                    )

                    setAgentDetailAPI({
                        ...agentDetailAPI,
                        userDocs: updatedUserDocs,
                    })
                }
                handleFetchedDocuments()
            },
            onError: (err) => {
                console.error(err)
            },
        }
    )

    return {
        saveAdminDocs,
        deleteAdminDocs,
    }
}
