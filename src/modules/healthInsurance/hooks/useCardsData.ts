import { useMutation } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useHealthContext } from 'src/providers/health'

export const useCustomApiRequest = () => {
    const { apiHeaderData } = useHealthContext()

    const customApiMutation = useMutation(
        ['getProductSuggestions'],
        () =>
            authAxios.post(
                getApiUrl('healthGetProductSuggestion'),
                apiHeaderData
            ),
        {
            onSuccess: ({ data }) => {
                console.log('API Response:', data)
            },
            onError: (error) => {
                console.error('API Error:', error)
            },
        }
    )

    return customApiMutation
}
