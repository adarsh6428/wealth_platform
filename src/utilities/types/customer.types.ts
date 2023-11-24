export interface ICustomer {
    title: string
    firstName: string
    lastName: string
    middleName: string
    fullName: string
    emailId: string
    mobileNo: string
    panNumber: string
    aadharNumber: string
    dob: string
    gender: string
    countryCode: string
    smokingStatus: boolean
    assignedTo: string
    occupation: string
    taxStatus: string
    parentCustomerId: string
    parentRelationship: string
    phoneNoBelongsTo: string
    emailBelongsTo: string
    countryOfResidence: string
    customerId: string
    fnaScore: number
    fnaPercentCompletion: number
    customerAddresses: CustomerAddress[]
    bankDetails: BankDetail[]
}

interface CustomerAddress {
    addressType: string
    addressLine1: string
    addressLine2: string
    addressLine3: string
    addressLine4: string
    addressLine5: string
    cityName: string
    stateName: string
    status: boolean
    countryName: string
    pinCode: string
    customerAddressId: number
}

interface BankDetail {
    accountType: string
    accountHolderName: string
    bankAccountNo: string
    ifscCode: string
    micrCode: string
    branchCode: string
    bankName: string
    isPrimary: boolean
    branchAddress: string
    branchPin: string
    branchCountry: string
    branchState: string
    branchCity: string
    branchEmail: string
    preferredCommunicationMode: string
    customerBankdetailsId: number
    customerId: string
}
