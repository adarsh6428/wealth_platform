export const parseData = (queryString: string, getQuery: string) => {
    const urlParams = new URLSearchParams(queryString)
    const data = urlParams.get(getQuery)
    return data ? JSON.parse(decodeURIComponent(data)) : null
}
