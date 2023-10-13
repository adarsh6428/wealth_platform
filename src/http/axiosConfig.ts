import axios, { AxiosInstance } from 'axios'

export const authAxios: AxiosInstance = axios.create({
    baseURL: 'https://example.com/api',
    timeout: 5000,
})
