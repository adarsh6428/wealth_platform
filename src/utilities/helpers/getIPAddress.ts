interface IpifyResponse {
    ip: string
}

export const getIpAddress = async (): Promise<string> => {
    try {
        const response = await fetch('https://api64.ipify.org?format=json')
        const data: IpifyResponse = await response.json()
        return data.ip
    } catch (error) {
        console.error('Error fetching IP address:', error)
        return 'Error fetching IP address'
    }
}
