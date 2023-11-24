import { AxiosError } from 'axios'
import { useFormContext } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useAddClientContext } from 'src/providers'
import { useGoalsContext } from 'src/providers/goalsV2'

interface IFnaValues {
    customerId?: string
    fnaId?: string
    inputJson?: string
    outputJson?: string
    fNAScore?: number
    custFNAScore?: number
    custFNAComplPercent?: number
}
export const useFna = () => {
    const { updateErrorMessage } = useAddClientContext()
    const { customerId } = useParams()
    const { selectedLifeStage, setIsReadyToInitiate } = useGoalsContext()

    const form = useFormContext()

    const postUserFNA = useMutation(
        ['customerfna'],
        (values: IFnaValues) =>
            authAxios.post(getApiUrl('customerfna'), values),
        {
            onSuccess: () => console.log('Do something with this data'),
            onError: (error: AxiosError) => updateErrorMessage(error.message),
        }
    )

    const onFnaSubmit = (postBody: IFnaValues) => {
        postUserFNA.mutate(postBody)
    }

    return {
        onFnaSubmit,
    }
}
