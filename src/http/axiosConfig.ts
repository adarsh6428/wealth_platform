import axios, { AxiosInstance } from 'axios'

export const authAxios: AxiosInstance = axios.create({
    baseURL: 'http://13.234.16.249:45689/api',
})
