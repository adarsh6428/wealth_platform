const mode = import.meta.env.VITE_APP_ENV
const PROD_API_GATEWAY = 'https://34.93.246.38/api'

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
    mutualFunds: PROD_API_GATEWAY,
    lifeInsurance: PROD_API_GATEWAY,
    userManagement: PROD_API_GATEWAY,
    customer: PROD_API_GATEWAY,
    common: PROD_API_GATEWAY,
}
const APIBaseUrlByEnv = {
    dev,
    stage,
    prod,
}

export const API_BASE_URL =
    APIBaseUrlByEnv[mode as keyof typeof APIBaseUrlByEnv] ?? APIBaseUrlByEnv.dev
