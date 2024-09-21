const mode = import.meta.env.VITE_APP_ENV

export const BASE_URL_PROD = 'https://api.wealth-right.com'
export const BASE_URL_DEV = 'https://dev.nvest.in:45804'
export const BASE_URL_HEALTH = 'https://dev.nvest.in:45806'
export const BASE_URL_LIFE = 'https://dev.nvest.in:45807'
export const BASE_URL_MUTUALFUND = 'https://dev.nvest.in:45803'
export const BASE_URL_MOTOR = 'https://dev.nvest.in:45808'
export const BASE_URL_USERMANAGEMENT = 'https://dev.nvest.in:45804'
export const common = 'https://dev.nvest.in:45801'
export const CUSTOMER = 'https://dev.nvest.in:45802'
export const TRANSACTION = 'https://dev.nvest.in:45805'

export const BASE_URL = mode === 'prod' ? BASE_URL_PROD : BASE_URL_DEV

export const API_BASE_URL = {
    mutualFunds: `${BASE_URL_MUTUALFUND}/api`,
    lifeInsurance: `${BASE_URL_LIFE}/api`,
    health: `${BASE_URL_HEALTH}`,
    motorInsurance: `${BASE_URL_MOTOR}/api`,
    notification: `https://dev.nvest.in:45801/api`,
    userManagement: `${BASE_URL_USERMANAGEMENT}/api`,
    customer: `${CUSTOMER}/api`,
    common: `${common}/api`,
    transaction: `${TRANSACTION}/api/TransactionDetail`,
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
