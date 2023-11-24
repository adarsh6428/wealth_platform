import { AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { IFundInfo, Nullable } from 'src/utilities'

export const useMutualFundDetails = () => {
    const [fundDetails, setFundDetails] = useState<Nullable<IFundInfo>>()

    const { fundId } = useParams()

    const getMutualFundDetails = useQuery(
        ['getMutualFundDetails'],
        (): Promise<AxiosResponse | null> => {
            if (fundId) {
                return authAxios.get(
                    getApiUrl('getMutualFundDetails', { fundId })
                )
            }
            return Promise.resolve(null)
        },

        {
            onSuccess: (res) => {
                setFundDetails(res?.data.response[0])
            },
            onError: (error) => console.log(error),
            enabled: !fundDetails,
        }
    )

    return { fundDetails }
}
