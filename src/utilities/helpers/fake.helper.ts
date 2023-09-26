export const fakeApiCall = async <T>(data: T) => {
    await new Promise((resolve) => {
        setTimeout(resolve, 3000)
    })

    return data
}
