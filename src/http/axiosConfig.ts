import axios, { AxiosInstance } from 'axios'

export const authAxios: AxiosInstance = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com',
    timeout: 5000,
})
