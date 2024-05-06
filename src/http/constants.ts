const mode = import.meta.env.VITE_APP_ENV

export const BASE_URL_PROD = 'https://api.wealth-right.com'
export const BASE_URL_DEV = 'https://dev.nvest.in:45687'

// const dev = {
//     mutualFunds: 'https://dev.nvest.in:45690/api',
//     lifeInsurance: 'https://dev.nvest.in:45691/api',
//     userManagement: 'https://dev.nvest.in:45693/api',
//     customer: 'https://dev.nvest.in:45689/api',
//     common: 'https://dev.nvest.in:45695/api',
// }

// const stage = {
//     // alpha urls
//     mutualFunds: 'https://dev.nvest.in:45803/api',
//     lifeInsurance: 'https://dev.nvest.in:45691/api', // unchanged- same as dev
//     userManagement: 'https://dev.nvest.in:45804/api',
//     customer: 'https://dev.nvest.in:45802/api',
//     common: 'https://dev.nvest.in:45801/api',
// }

const prod = {
    mutualFunds: `${BASE_URL_PROD}/Mutualfund/api`,
    lifeInsurance: `${BASE_URL_PROD}/Life/api`,
    userManagement: `${BASE_URL_PROD}/Usermgt/api`,
    customer: `${BASE_URL_PROD}/Customer/api`,
    common: `${BASE_URL_PROD}/Common/api`,
}

const dev = {
    mutualFunds: `${BASE_URL_DEV}/Mutualfund/api`,
    lifeInsurance: `${BASE_URL_DEV}/Life/api`,
    userManagement: `${BASE_URL_DEV}/Usermgt/api`,
    customer: `${BASE_URL_DEV}/Customer/api`,
    common: `${BASE_URL_DEV}/Common/api`,
}

// const dev = prod
const stage = dev

const APIBaseUrlByEnv = {
    dev,
    stage,
    prod,
}

export const API_BASE_URL =
    APIBaseUrlByEnv[mode as keyof typeof APIBaseUrlByEnv] ?? APIBaseUrlByEnv.dev
