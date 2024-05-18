import axios from 'axios'
import { useEffect } from 'react'
import { useMutation } from 'react-query'
import { getApiUrl } from 'src/http'
import {
    useAgentManagerStore,
    useAgentOnboardStore,
    useLoginStore,
} from 'src/providers'
import { ITokenDetails } from 'src/utilities'

export const useSession = () => {
    const storeToUse = () => {
        switch (true) {
            case !!useAgentManagerStore?.getState()?.loggedInData:
                return useAgentManagerStore
            case !!useAgentOnboardStore?.getState()?.loggedInData:
                return useAgentOnboardStore
            case !!useLoginStore?.getState()?.loggedInData:
                return useLoginStore
            default:
                return useLoginStore
        }
    }
    const refreshToken =
        storeToUse().getState()?.loggedInData?.tokenDetails?.refreshToken

    const { mutate: refreshTokenMutate } = useMutation(
        ['refreshToken'],
        (refreshToken: string) =>
            axios.get(
                getApiUrl('refreshToken', {
                    refreshToken: encodeURIComponent(refreshToken),
                })
            ),
        {
            onSuccess: (res) => {
                const tokenDetails = res?.data?.response as ITokenDetails
                const store = storeToUse()
                const loggedInData = store?.getState()?.loggedInData
                if (!loggedInData || !tokenDetails) return

                store.getState()?.setLoggedInData?.({
                    ...loggedInData,
                    ...(!window?.flutter_inappwebview && {
                        loginTime: new Date(),
                    }), // update loginTime in loginStore if not flutter app
                    tokenDetails,
                })
            },
        }
    )

    useEffect(() => {
        const store = storeToUse()
        const tokenDetails = store.getState().loggedInData?.tokenDetails
        if (!tokenDetails) return
        const timer = setTimeout(
            () => {
                refreshTokenMutate(tokenDetails.refreshToken)
            },
            Number(tokenDetails?.expiresIn) * 1000 - 30 * 1000 // 30 seconds before expiry
        )

        return () => clearTimeout(timer)
    }, [refreshTokenMutate, refreshToken])

    return null
}
