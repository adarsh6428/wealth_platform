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

const MAX_TIMEOUT = 2147483647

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
        ['getTokenUser'],
        (userId: string) =>
            axios.get(
                getApiUrl('getTokenUser', {
                    userId,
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
        const userId = storeToUse().getState()?.loggedInData?.userid
        if (!tokenDetails || MAX_TIMEOUT < Number(tokenDetails?.expiresIn))
            return
        const timer = setTimeout(
            () => {
                refreshTokenMutate(userId ?? '')
            },
            Number(tokenDetails?.expiresIn) * 1000 - 30 * 1000 // 30 seconds before expiry
            // 2147483647 is max value for setTimeout current value on PROD is 2591970000
        )

        return () => clearTimeout(timer)
    }, [refreshTokenMutate, refreshToken])

    return null
}
