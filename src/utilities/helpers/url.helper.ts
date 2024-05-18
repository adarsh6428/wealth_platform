import { yup } from '..'

export const isWebUrl = (url: string) => {
    const yupUrl = yup.string().url()
    return yupUrl.isValidSync(url)
}
