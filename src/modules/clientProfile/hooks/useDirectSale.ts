import { useState } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useLoginStore } from 'src/providers'

interface IDirectSaleResponse {
    cust_key: string
    message: string
    redirection_url: string
}

export const useDirectSale = () => {
    const [directSaleResponse, setDirectSaleResponse] =
        useState<IDirectSaleResponse>()
    const [productType, setProductType] = useState('')
    const { customerId } = useParams()
    const { userLoggedInData } = useLoginStore()

    const getLifeRedirectUrl = useQuery(
        ['getLifeRedirectUrl', productType],
        () =>
            authAxios.post(
                getApiUrl('getLifeRedirectUrl', {
                    customerId: customerId ?? '',
                    userId: userLoggedInData?.userid ?? '',
                    producttype: productType,
                })
            ),
        {
            onSuccess: (res) => {
                const resData = res?.data.response
                setDirectSaleResponse(resData)
            },
            enabled: !!productType,
        }
    )

    return {
        getLifeRedirectUrl,
        directSaleResponse,
        setProductType,
        productType,
    }
}
