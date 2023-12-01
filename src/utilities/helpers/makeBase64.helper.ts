export const makeBase64 = (url: File) =>
    new Promise<string>((resolve) => {
        let baseURL = ''
        const reader = new FileReader()

        reader.readAsDataURL(url)

        reader.onload = () => {
            baseURL = reader.result as string
            resolve(baseURL)
        }
    })
