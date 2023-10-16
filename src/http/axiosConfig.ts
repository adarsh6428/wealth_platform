import axios, { AxiosInstance, AxiosResponse } from 'axios'

export const authAxios: AxiosInstance = axios.create({
    baseURL: 'http://13.234.16.249:45689/api',
})

const onSuccessfulResponse = (response: AxiosResponse) => {
    if (response.data?.response !== undefined) {
        response.data.response = JSON.parse(response.data?.response)
        return response
    }
    return response
}

authAxios.interceptors.response.use(onSuccessfulResponse)
