import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios'

export const authAxios: AxiosInstance = axios.create({
    baseURL: 'http://13.234.16.249:45689/api',
})

const onSuccessfulResponse = (response: AxiosResponse) => {
    if (response.data?.response !== null) {
        response.data.response = JSON.parse(response.data?.response)
        return response
    }

    if (response.data.statusCode !== 200 && response.data.statusCode !== 201) {
        throw new AxiosError(
            response.data.errorMsg,
            response.data.statusCode,
            undefined,
            response
        )
    }

    return response
}

authAxios.interceptors.response.use(onSuccessfulResponse)
