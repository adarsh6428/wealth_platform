import { Maybe } from 'yup'
import { LabelWithValue, Nullable } from '.'
import { TDividendReinvestmentCode } from '../masters'

export interface IFilterOptions {
    Category?: string[]
    subCategory?: LabelWithValue[]
    risk?: string[]
    rating?: (number | string)[]
    AMC?: LabelWithValue[]
}

export interface ISortOptionsProps {
    showSortOptions: boolean
    setShowSortOptions: React.Dispatch<React.SetStateAction<boolean>>
}
export interface IFilterOptionsProps {
    showFilters: boolean
    setShowFilters: React.Dispatch<React.SetStateAction<boolean>>
    filterOptions: IFilterOptions
    setFilterOptions: React.Dispatch<React.SetStateAction<IFilterOptions>>
    handleParamsOnApplyFilter: () => void
}

export interface ICartDetails {
    fundName?: string
    fundId?: string
    investmentType: 'SIP' | 'Lumpsum'
    bseregistrationid: string
    folioNumber: Nullable<string>
    formValues: {
        amount: number
        date?: string
        frequency?: string
        installments?: number
        folio: string
        mandate: string
        goal: string
        orderType?: string
        allRedeem?: boolean
        dividendreinestmentflag: string
    }
}
export interface ICart {
    cartid: number
    customerid: string
    mstarid: string
    type: string
    amount: number
    sipdate: number
    sipfreq: string
    noOfInstallments: number
    folionumber: string
    orderType: string
    fundname: string
    mandateid: number
    mandatename: string
    mandateAccountno: string
    mandateType: string
    goalorfinancialsecuritylink: string
    isdeleted: boolean
    sipStartDate: string
    sipEndDate: string
    updatedAt: string
    createdAt: string
    description: string
    status: string
    toSchemename: Nullable<string>
    ceaseBseCode?: Nullable<string>
    reason?: Nullable<string>
}

export interface IMFResp {
    mobile: string
    emailId: string
    customerName: string
    cartList: ICart[]
}

export interface IUnselectCart {
    cartId: string
    user: string
}

export interface IMFCartDetailForAuth {
    customerid: string
    urlId: number
}

export interface ISendOTP {
    customerId?: string
    cartIds?: number[]
    emailOtpRefId?: number
    mobileOtpRefId?: number
    status?: string
    emailId?: string
    phoneNo?: string
    ipAddress?: string
}

export interface IVerifyOTP {
    type?: string
    otp?: string
    otpRefId?: number
    cartIds?: number[]
    bseStarClientCode?: string
    emailId?: string
    phoneNo?: string
    statusCode?: number
    statusMsg?: string
    errorMsg?: string
    response?: ICart[]
}

export type IRiskProfile =
    | 'Very High Risk'
    | 'Moderately High Risk'
    | 'Moderate Risk'
    | 'Low to Moderate Risk'
    | 'Very Low Risk'

export interface IFundDetails {
    mStarID: string
    providerCompanyName: string
    fundName: string
    broadCategoryGroup: string
    fundLevelCategoryName: string
    netExpenseRatio: string
    indianRiskLevel: IRiskProfile
    return1Yr: string
    ratingOverall: string
    dividendReinvestmentFlag?: TDividendReinvestmentCode
}

export interface IFundInfo {
    categoryId: string
    deferloadvalue: number
    mStarID: string
    sIPAvailability: boolean
    inceptionDate: string
    dayEndNAV: number
    dayEndNAVDate: string
    nAVChange: number
    return1Week: number
    return1Mth: number
    return3Mth: number
    return6Mth: number
    returnYTD: number
    return1Yr: number
    return2Yr: number
    return3Yr: number
    return4Yr: number
    return5Yr: number
    return7Yr: number
    return10Yr: number
    returnSinceInception: number
    nAV52wkHigh: number
    nAV52wkLow: number
    ratingOverall: number
    netExpenseRatio: Nullable<number>
    alpha15yr: number
    alpha1yr: number
    alpha20yr: number
    alpha10yr: number
    alpha3yr: number
    alpha5yr: number
    beta15yr: number
    beta1yr: number
    beta20yr: number
    beta10yr: number
    beta3yr: number
    beta5yr: number
    trackingerror20yr: number
    trackingerror10yr: number
    trackingerror15yr: number
    trackingerror1yr: number
    trackingerror3yr: number
    trackingerror5yr: number
    treynorratio20yr: number
    treynorratio10yr: number
    treynorratio15yr: number
    treynorratio1yr: number
    treynorratio3yr: number
    treynorratio5yr: number
    sharperatio10yr: number
    sharperatio15yr: number
    sharperatio20yr: number
    sharperatio1yr: number
    sharperatio3yr: number
    sharperatio5yr: number
    stddev10yr: number
    stddev15yr: number
    stddev20yr: number
    stddev1yr: number
    stddev3yr: number
    stddev5yr: number
    minimumSipInvestment: number
    minimumLumpsumInvestment: number
    dividendReInvestmentOptions: TDividendReinvestmentCode
    fundName: string
}

export interface ISipDetails {
    schemecode: string
    siptransactionmode: string
    sipfrequency: string
    sipdates: string
    sipminimumgap: number
    sipmaximumgap: number
    sipinstallmentgap: number
    sipstatus: number
    sipminimuminstallmentamount: number
    sipmaximuminstallmentamount: number
    sipmultiplieramount: number
    sipminimuminstallmentnumbers: number
    sipmaximuminstallmentnumbers: number
}

export interface ILumpSumDetails {
    schemecode: string
    minimumpurchaseamount: number
    additionalpurchaseamount: number
    maximumpurchaseamount: number
    purchaseamountmultiplier: number
    purchasecutofftime: string
}

export interface IInvestmentOptionsDetails {
    mStarId: string
    sips: ISipDetails[]
    lumpsums: ILumpSumDetails[]
}

export interface IMinorClientDetails {
    customerId: string
    fnaScore: null
    fnaPercentCompletion: null
    customerAddresses: IMinorClientAddress[]
    bankDetails: BankDetail[]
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
    assignedTo: null
    occupation: null
    taxStatus: null
    parentCustomerId: string
    parentRelationship: string
    phoneNoBelongsTo: string
    emailBelongsTo: string
    countryOfResidence: string
}
export interface IMinorClientAddress {
    customerAddressId: number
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
}

export interface BankDetail {
    customerBankdetailsId: number
    customerId: string
    accType: string
    accHoldername: string
    bankAccountNo: string
    ifscCode: string
    micrCode: string
    branchCode: string
    bankName: string
    isPrimary: boolean
    branchAddress: null
    branchPin: null
    branchCountry: null
    branchState: null
    branchCity: null
    branchEmail: null
    preferredCommunicationMode: string
}

interface TaxResidency {
    taxResidencyId?: number
    countryCode: string
    identificationDocumentType: string
    identificationNumber: string
}

export interface IPostForFatca {
    bseClientRegId: string
    customerId: string
    addressType: string
    birthPlace: string
    birthCountry: string
    taxResidencies: TaxResidency[]
    sourceOfWealth: string
    incomeSlab: string
    politicalExposure: string
    preferredCommunication: Nullable<string>
    dividendPayPreference: Nullable<string>
    createdUpdatedBy?: string
}
export interface IGetFatcaDetails {
    fatcaId: number
    bseClientRegId: string
    customerId: string
    requestString: string
    responseString: string
    failedMessage: string | null
    isActive: boolean
    isFatcaSuccess: boolean
    lastUpdate: string
    lastApiStatus: string
    addressType: string | null
    birthPlace: string | null
    birthCountry: string | null
    sourceOfWealth: string | null
    incomeSlab: string | null
    politicalExposure: string | null
    preferredCommunication: string | null
    dividendPayPreference: string | null
    taxResidencies: TaxResidency[]
}

interface Nominee {
    nomineeName: string
    relationshipwithcustomer: string
    dob: string
    pan: string
    authenticationmode: string
    sharevalue: number
    leinumber: string | null
    leivalidity: string | null
    nomineeId: string | null
    isactive: boolean
}

export interface NomineeDetails {
    bseclientRegId: string
    nominees: Nominee[]
}

export interface INomineeDetailsResponse {
    customerid: string
    isMinor: boolean
    nomineeName: string
    relationshipwithcustomer: string
    dob: string
    pan: string
    authenticationmode: string
    sharevalue: number
    leinumber: null | string
    leivalidity: null | string
    nomineeId: string
    isactive: boolean
    guardianName: Nullable<string>
    guardianPan: Nullable<string>
}

export interface INomineeAuthenticationDetails {
    customerId: string
    isAuthenticated: boolean
}

export interface IBseClientOption {
    id: number
    bseRegistrationId: string
    parentCustomerId: string
    selfCustomerId: Nullable<string>
    minorCustomerId: Nullable<string>
    jointLife1CustomerId: string
    jointLife2CustomerId: Nullable<string>
    requestString: Nullable<string>
    responseString: Nullable<string>
    failedMessage: Nullable<string>
    isActive: boolean
    registeredOnBse: boolean
    lastUpdate: string
    lastApiStatus: Nullable<string>
    isNomineeAuthenticated: boolean
    investingFor: string
    primaryCustomerId: string
    nominineeAuthenticationReturnUrl: Nullable<string>
    createdby: Nullable<string>
    updatedby: Nullable<string>
    isClientAuthenticated: Nullable<string>
    clientAuthenticationReturnUrl: Nullable<string>
    isdeleted: boolean
    mandataregistrations: IBseClientDetails['mandataregistrations'][]
    tblMfNominees: IBseClientDetails['nominees'][]
}

export interface IBseClientDetails {
    id: number
    bseRegistrationId: string
    parentCustomerId: string
    selfCustomerId: string
    minorCustomerId: Nullable<string>
    jointLife1CustomerId: Nullable<string>
    jointLife2CustomerId: Nullable<string>
    requestString: string
    responseString: string
    failedMessage: string
    isActive: boolean
    registeredOnBse: boolean
    lastUpdate: string
    lastApiStatus: string
    isNomineeAuthenticated: boolean
    investingFor: string
    primaryCustomerId: string
    nomineeAuthenticationReturnUrl: Nullable<string>
    createdBy: Nullable<string>
    updatedBy: Nullable<string>
    isClientAuthenticated: boolean
    clientAuthenticationReturnUrl: Nullable<string>
    nominees: BseNominee[]
    mandataregistrations: MandateRegistration[]
    fatcaDeclarations: FatcaDeclaration[]
    isCustomerAuthenticated: boolean
    isMandateRegistrationDone: boolean
    isFatcDeclarationDone: boolean
    isElogAuthentication: boolean
    eligibleFatcaDeclarationCustomerIds: string[]
    pendingFatcaDeclarationCustomerIds: string[]
}

export interface BseNominee extends INomineeDetailsResponse {
    bseclientRegId: string
    isSyncedWithBseStar: boolean
    isNomineeAuthenticated: boolean
}

interface FatcaDeclaration {
    fatcaId: number
    bseClientRegId: string
    customerId: string
    requestString: string
    responseString: string
    failedMessage: string
    isActive: boolean
    isFatcaSuccess: boolean
    lastUpdate: string
    lastApiStatus: string
    addressType: string
    birthPlace: string
    birthCountry: string
    sourceOfWealth: string
    incomeSlab: string
    politicalExposure: string
    preferredCommunication: string
    dividendPayPreference: string
    taxResidencies: TaxResidency[]
}

interface MandateRegistration {
    amount: number
    mandatetype: string
    mandatename: string
    accountno: string
    accounttype: string
    ifsccode: string
    micrcode: string
    startdate: string
    enddate: string
    addedon: string
    isdeleted: boolean
    status: string
    updatedon: string
    isMandateSuccess: boolean
    requestString: string
    responseString: string
    bseclientRegistrationId: string
    customerId: string
    mandateStatus: string
    bseRegisteredMandateid: number
    mandateId: number
    customerBankId: string
}

export interface IAddMandateSignedForm {
    fileBytes: string
    imageType: string
    mandateId: number
}

export interface IHoldings {
    parentCustomerId: string
    parentCustomerName: string
    overAllXirr: number
    relatedCustomerTransactionsAndHoldings: RelatedCustomerTransactionsAndHolding[]
}

export interface RelatedCustomerTransactionsAndHolding {
    clientCode: string
    self: Nullable<JointHolderDetails>
    minor: Nullable<JointHolderDetails>
    jointLifeHolder1: Nullable<JointHolderDetails>
    jointLifeHolder2: Nullable<JointHolderDetails>
    customerHoldings: CustomerHoldings
    allTransactions: AllTransaction[]
}

export interface AllTransaction {
    fundName: string
    amount: string
    date: string
    type: string
    sipdate: string
    freqencyType: string
    foliono: number
    units: Nullable<number>
    toscheme: string
}

export interface IMfHoldings {
    clientCode: string
    currentvalue: number
    fullname: string
    parentCustomerId: string
    investingFor: string
    return: number
    transactionCount: number
    xirr: number
    overAllXirr: number
    jointLife1CustomerName: Nullable<string>
    jointLife2CustomerName: Nullable<string>
    minorCustomerName: Nullable<string>
}

export interface CustomerHoldings {
    xirrOverAll: Nullable<number>
    holdings: Holding[]
}

export interface Holding {
    units: number
    bseId?: string
    schemeCode: string
    folioNumber: string
    schemeName: string
    oneDayAmountChange: number
    navDate: string
    amountInvested: number
    currentValue: number
    differenceInValue: number
    distinctOrderType: Nullable<string[]>
    goal: string
    xirr: number
    systematicInvestmentResponse: SystematicPlanHolding[]
}
export type GroupedHoldings = {
    [folioNumber: string]: Holding[]
}
export interface SystematicPlanHolding {
    id: number
    fromschemename: string
    fromschemecode: string
    toschemename: string
    toschemecode: string | null
    amount: number
    regdate?: string
    frequency?: string
    ceasedate?: string
    startdate?: string
    enddate?: string
    trtype: string
    bseregistrationno: string
    bseId: string | undefined
    folioNumber: string
    mstarid: string
    status: string
    statustag: string
}

export interface JointHolderDetails {
    customerId: string
    customerName: string
}

export type IFundType =
    | 'Lumpsum'
    | 'SIP'
    | 'Redemption'
    | 'Switch'
    | 'STP'
    | 'SWP'

export interface IAddToCartRequest {
    bseregistrationid: string
    agentId: string
    customerid?: string
    mstarid?: string
    type: IFundType
    amount: number
    sipdate?: Nullable<number>
    sipfreq?: string
    noOfInstallments?: number
    folioId?: Nullable<string>
    mandateid?: number
    goalorfinancialsecuritylink?: string
    dividendreinestmentflag?: string
    orderType: string
    allRedeem: boolean
    bankId?: number
    schemeCode?: string
    folionumber: Nullable<string>
    toMstarid?: Nullable<string>
}

export interface IAddToCartRequestMF {
    bseregistrationid: string
    agentId: string
    customerid: string
    mstarid?: string
    toMstarid?: Nullable<string>
    noOfInstallments?: number
    amount?: number
    type: string
    schemeCode?: string
    orderType: string
    folionumber?: Nullable<string>
    registrationNumber: string
    bsecode?: string | null
    reason?: Maybe<string | undefined>
    sipdate?: Nullable<number>
    sipfreq?: string
}

export interface IHoldingDetailsResp {
    folioNo: string
    currentValue: number
    goal: string
    orderType: string[]
    mstarId: string
    amountInvested: number
    returns: number
    nav: number
    units: number
    redemptionAllowed: string
    oneDayAmountChange: number
    xirr: number
    bseschememaster: IBseSchemeMaster
    systematicInvestmentResponse: SystematicPlanHolding[] | []
}

export interface IBseSchemeMaster {
    uniqueno: string
    schemecode: string
    rtaschemecode: string
    amcschemecode: string
    isin: string
    amccode: string
    schemetype: string
    schemeplan: string
    schemename: string
    purchaseallowed: string
    purchasetransactionmode: string
    minimumpurchaseamount: number
    additionalpurchaseamount: number
    maximumpurchaseamount: number
    purchaseamountmultiplier: number
    purchasecutofftime: string
    redemptionallowed: string
    redemptiontransactionmode: string
    minimumredemptionquantity: number
    redemptionqtymultiplier: number
    maximumredemptionqty: number
    redemptionamountminimum: number
    redemptionamountmaximum: number
    redemptionamountmultiple: number
    redemptioncutofftime: string
    rtaagentcode: string
    amcactiveflag: number
    dividendreinvestmentflag: string
    sipflag: string
    stpflag: string
    swpflag: string
    switchflag: string
    settlementtype: string
    amcInd: null
    facevalue: number
    startdate: string
    enddate: string
    exitloadflag: string
    exitload: string
    lockinperiodflag: string
    lockinperiod: number
    channelpartnercode: string
    updateddate: null
    reopeningdate: null
    opencloseendedscheme: null
    isdeleted: boolean
}

export interface IPurchaseOrderPayload {
    cartIds: number[]
    bseStarClientCode: string
    emailId: string
    phoneNo: string
}

export interface IExitLoadDetail {
    schemeCode: string
    folioNo: string
    orderdate: string
    ordertype: string
    transactionType: string
    units: number
    exitPercentage: number
    redeemedUnits: number
    remainingUnits: number
    lockedUnits: number
    avaialableUnits: number
}

export interface IGetMandateDetailsById {
    amount: number
    mandatetype: string
    mandatename: string
    accountno: string
    accounttype: string
    ifsccode: string
    micrcode: string | null
    startdate: string
    enddate: string
    addedon: string
    isdeleted: boolean
    status: string
    updatedon: string
    isMandateSuccess: boolean
    requestString: string
    responseString: string
    bseclientRegistrationId: string
    customerId: string
    mandateStatus: string
    bseRegisteredMandateid: number
    mandateId: number
    customerBankId: string
    isMandateUploadedToBse: boolean
    mandateDocId: string | null
    signedMandateDocId: string | null
    updatedby: string
    createdby: string
    approveddate: string | null
    dateofupload: string | null
    bseclientRegistration: string | null
}

export interface IGetAUMGrowth {
    totalAUM: number
    totalclient: number
    aumGrowthCharts: AUMAndSIPGrowth[]
    sipAmountGrowthCharts: AUMAndSIPGrowth[]
    sipCountGrowthCharts: AUMAndSIPGrowth[]
}
export interface AUMAndSIPGrowth {
    caption: string
    labelName: string
    value: number
}
export interface IGetSPHoldings {
    totalcount: number
    totalClients: number
    investmentsDeatils: InvestmentDetail[]
}

export interface InvestmentDetail {
    totalcount: number
    self: Customer | null
    parent: Customer | null
    minor: Customer | null
    jointLifeHolder1: Customer | null
    jointLifeHolder2: Customer | null
    customerHoldings: Customer | null
    systematicInvestmentResponse: SystematicInvestment[]
}
export interface SystematicInvestment {
    startdate: string
    enddate: string
    ceasedate: string | null
    amount: number
    trtype: string
    status: string | null
    fromschemename: string
    toschemename: string
    fromschemecode: string
    toschemecode: string | null
    bseregistrationno: string
    statustag: string
    mstarid: string
}

interface Customer {
    customerId: string
    customerName: string
}

export interface SPreportinput {
    customerid: string | null
    ClientCode?: string
    userid: string
    transcationtype: string
    reportType: string
}
