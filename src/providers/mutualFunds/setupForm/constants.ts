export enum EFundSetupSteps {
    accountSetup = 'Investing Account Details',
    nomineeDetails = 'Nominee Details',
    mandateRegistration = 'Mandate Registration',
    fatcaRegistration = 'FATCA',
}
export enum EMinorAccountSetupSteps {
    detailsAndDocs = 'Details and Docs',
    addBankAccount = 'Bank Account Credentials',
}

export const fundStepStatusParam = 'stat' as const
