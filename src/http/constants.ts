const mode = import.meta.env.VITE_APP_ENV

const dev = {
    mutualFunds: 'https://dev.nvest.in:45690/api',
    lifeInsurance: 'https://dev.nvest.in:45691/api',
    userManagement: 'https://dev.nvest.in:45693/api',
    customer: 'https://dev.nvest.in:45689/api',
    common: 'https://dev.nvest.in:45695/api',
}

const stage = {
    // alpha urls
    mutualFunds: 'https://dev.nvest.in:45803/api',
    lifeInsurance: 'https://dev.nvest.in:45691/api', // unchanged- same as dev
    userManagement: 'https://dev.nvest.in:45804/api',
    customer: 'https://dev.nvest.in:45802/api',
    common: 'https://dev.nvest.in:45801/api',
}

const prod = {
    mutualFunds: 'https://34.100.129.186/api',
    lifeInsurance: 'https://34.93.54.47/api',
    userManagement: 'https://34.93.56.175/api',
    customer: 'https://34.100.224.123/api',
    common: 'https://34.100.168.94/api',
}
const APIBaseUrlByEnv = {
    dev,
    stage,
    prod,
}

export const API_BASE_URL =
    APIBaseUrlByEnv[mode as keyof typeof APIBaseUrlByEnv] ?? APIBaseUrlByEnv.dev
