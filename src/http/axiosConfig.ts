/* eslint-disable no-underscore-dangle */
import axios, {
    AxiosError,
    AxiosInstance,
    AxiosResponse,
    InternalAxiosRequestConfig,
} from 'axios'
import { toast } from 'react-toastify'
import {
    useAgentManagerStore,
    useAgentOnboardStore,
    useLoginStore,
} from 'src/providers'
import { ITokenDetails } from 'src/utilities'
import { getApiUrl } from '.'

export const authAxios: AxiosInstance = axios.create()

const onError = (error: AxiosError) => {
    if (error.response?.config?.url?.toLowerCase().includes('refreshtoken')) {
        return Promise.reject(error)
    }
    if (error.response?.status === 401) {
        return handleUnauthorized(error)
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const errorMsg = (error?.response?.data as any)?.errorMsg
    if (errorMsg && typeof errorMsg === 'string') {
        console.log(error)
        toast(errorMsg)
    } else if (error.message !== 'canceled') {
        console.log(error)
        toast(error.message)
    }
    return Promise.reject(error)
}
const onSuccessfulResponse = async (response: AxiosResponse) => {
    const originalRequestConfig = response?.config

    if (originalRequestConfig?.url?.toLowerCase().includes('refreshtoken'))
        return response

    if (response.data.statusCode !== 200 && response.data.statusCode !== 201) {
        toast(response.data.errorMsg)

        throw new AxiosError(
            response.data.errorMsg,
            response.data.statusCode,
            undefined,
            response
        )
    }

    return response
}

const storeToUse = () => {
    switch (true) {
        case !!useAgentManagerStore.getState()?.loggedInData:
            return useAgentManagerStore
        case !!useAgentOnboardStore.getState()?.loggedInData:
            return useAgentOnboardStore
        case !!useLoginStore.getState()?.loggedInData:
            return useLoginStore
        default:
            return useLoginStore
    }
}

const requestInterceptor = (config: InternalAxiosRequestConfig) => {
    const axiosConfig = config
    const store = storeToUse()
    const token = store.getState().loggedInData?.tokenDetails?.accessToken
    if (token && !config.url?.toLowerCase().includes('refreshtoken')) {
        axiosConfig.headers.Authorization = `Bearer ${token}`
    }
    return axiosConfig
}

authAxios.interceptors.request.use(requestInterceptor, onError)

authAxios.interceptors.response.use(onSuccessfulResponse, onError)

const handleUnauthorized = async (error: AxiosError) => {
    const response = error?.response
    const originalRequestConfig = response?.config as
        | (InternalAxiosRequestConfig & { _retry?: boolean })
        | undefined

    const store = storeToUse()
    const loggedInData = store?.getState()?.loggedInData
    const refreshToken = loggedInData?.tokenDetails?.refreshToken

    if (
        originalRequestConfig?._retry ||
        !refreshToken ||
        response?.config.url?.toLowerCase().includes('/refreshtoken')
    ) {
        store?.getState()?.expireLogin?.()
        return Promise.reject(error)
    }

    try {
        const response = await authAxios.get(
            getApiUrl('refreshToken', {
                refreshToken: encodeURIComponent(refreshToken),
            })
        )
        const res = response?.data?.response as ITokenDetails | null

        if (res) {
            store.getState()?.setLoggedInData?.({
                ...loggedInData,
                ...(!window?.flutter_inappwebview && { loginTime: new Date() }), // update loginTime in loginStore if not flutter app
                tokenDetails: {
                    accessToken: res?.accessToken,
                    refreshToken: res?.refreshToken,
                    expiresIn: res?.expiresIn,
                },
            })
        }
        // Re-run the original request that was intercepted
    } catch (error) {
        console.log(error)
    }

    if (originalRequestConfig) {
        originalRequestConfig._retry = true
        originalRequestConfig.headers.Authorization = `Bearer ${store?.getState()?.loggedInData?.tokenDetails?.accessToken}`
        return authAxios.request(originalRequestConfig)
    }

    // Return the original error if we can't handle it
    return Promise.reject(error)
}
