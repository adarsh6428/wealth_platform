export const makeBase64 = (url: File | Blob) =>
    new Promise<string>((resolve) => {
        const reader = new FileReader()

        reader.readAsDataURL(url)

        reader.onload = () => {
            const baseURL = reader.result as string
            resolve(baseURL)
        }
    })

export const UrlToBase64 = async (url: string): Promise<string> => {
    const data = await fetch(url)
    const blob = await data.blob()
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.readAsDataURL(blob)
        reader.onloadend = () => {
            const base64data = reader.result as string
            resolve(base64data)
        }
        reader.onerror = reject
    })
}
