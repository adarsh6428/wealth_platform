import { SetStateAction } from 'react'
import { useMutation } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useLoginStore } from 'src/providers'
import { handleExternalSiteOpen } from 'src/utilities'

interface IDirectSaleResponse {
    cust_key: string
    message: string
    redirection_url: string
}

export const useDirectSale = (
    setShowLoader: React.Dispatch<SetStateAction<boolean>>
) => {
    const { customerId } = useParams()
    const { loggedInData: userLoggedInData } = useLoginStore()

    const handleProductSale = (link?: string) => {
        if (!link) return
        if (window.flutter_inappwebview) {
            handleExternalSiteOpen(link)
            return
        }
        window.open(link, '_blank')
    }

    const getLifeRedirectUrl = useMutation(
        ['getLifeRedirectUrl'],
        (productType: string) =>
            authAxios.post(
                getApiUrl('getLifeRedirectUrl', {
                    customerId: customerId ?? '',
                    userId: userLoggedInData?.userid ?? '',
                    producttype: productType,
                })
            ),
        {
            onSuccess: (res) => {
                const resData = res?.data.response as IDirectSaleResponse
                handleProductSale(resData?.redirection_url)
                setShowLoader(false)
            },
            onError: () => setShowLoader(false),
        }
    )

    return {
        getLifeRedirectUrl,
    }
}
