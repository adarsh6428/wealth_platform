export const ORDER_TYPE_MAP = {
    Lumpsum: 'Purchase',
    SIP: 'Purchase',
    Redemption: 'Redemption',
    Switch: 'Redemption',
    STP: 'Redemption',
    SWP: 'Redemption',
} as const

export const FREQUENCIES_WITHOUT_DATE = ['DAILY', 'WEEKLY']

export const systematicPlanType = [
    'SIPCancellation',
    'STPCancellation',
    'SWPCancellation',
    'SIPPause',
]
