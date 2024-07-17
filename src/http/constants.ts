const mode = import.meta.env.VITE_APP_ENV

export const BASE_URL_PROD = 'https://api.wealth-right.com'
export const BASE_URL_DEV = 'https://dev.nvest.in:45687'
export const BASE_URL_HEALTH = 'https://dev.nvest.in:45700'

export const BASE_URL = mode === 'prod' ? BASE_URL_PROD : BASE_URL_DEV

export const API_BASE_URL = {
    mutualFunds: `${BASE_URL}/Mutualfund/api`,
    lifeInsurance: `${BASE_URL}/Life/api`,
    health: `${BASE_URL_HEALTH}`,
    motorInsurance: `https://dev.nvest.in:45698/api`,
    notification: `https://dev.nvest.in:45695/api`,
    userManagement: `${BASE_URL}/Usermgt/api`,
    customer: `${BASE_URL}/Customer/api`,
    common: `${BASE_URL}/Common/api`,
    transaction: `${BASE_URL}/Transaction/api/TransactionDetail`,
}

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

// export const API_BASE_URL =
//     APIBaseUrlByEnv[mode as keyof typeof APIBaseUrlByEnv] ?? APIBaseUrlByEnv.dev
