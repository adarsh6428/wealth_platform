import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios'
import { toast } from 'react-toastify'

export const authAxios: AxiosInstance = axios.create({
    baseURL: 'https://dev.nvest.in:45689/api',
})

const onError = (error: AxiosError) => {
    toast(error.message)
    return Promise.reject(error)
}
const onSuccessfulResponse = (response: AxiosResponse) => {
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

authAxios.interceptors.response.use(onSuccessfulResponse, onError)
