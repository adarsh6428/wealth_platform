type ApiArgs = Record<string, string>
const MUTUAL_FUNDS_BASE_URL = 'https://dev.nvest.in:45690/api'
const LIFE_INSURANCE_BASE_URL = 'https://dev.nvest.in:45691/api'
const AGENT_MANAGER_BASE_URL = 'https://dev.nvest.in:45693/api'
const CUSTOMER_BASE_URL = 'https://dev.nvest.in:45689/api'
const USER_MANAGEMENT_BASE_URL = 'https://dev.nvest.in:45695/api'

const routes = (apiArgs?: ApiArgs) => ({
    // for reference ================
    mockGetApi: `/todos/${apiArgs?.id}`,
    mockPostApi: `/todos/${apiArgs?.id}`,

    // ================
    // CUSTOMER
    getGoalForCustomer: `${CUSTOMER_BASE_URL}/${apiArgs?.customerId}/goals`,
    getCustomerAllDetails: `${CUSTOMER_BASE_URL}/GetCustomerAllDetails/${apiArgs?.customerId}`,
    postGoalsForCustomer: `${CUSTOMER_BASE_URL}/${apiArgs?.customerId}/goals`,
    postDataForKyc: `${CUSTOMER_BASE_URL}/customers/SendOTP`,
    otpVerification: `${CUSTOMER_BASE_URL}/customers/VerifyOTP`,
    addCustomer: `${CUSTOMER_BASE_URL}/addcustomers`,
    postAddress: `${CUSTOMER_BASE_URL}/customers/address`,
    postGoals: `${CUSTOMER_BASE_URL}/Insertgoalsdetails`,
    getGoals: `${CUSTOMER_BASE_URL}/Getgoaldetails/${apiArgs?.customerId}`,
    deleteGoal: `${CUSTOMER_BASE_URL}/deleteGoals/customer/${apiArgs?.customerId}/goal/${apiArgs?.goalId}`,
    customerfna: `${CUSTOMER_BASE_URL}/customerfna`,
    postBankAccounts: `${CUSTOMER_BASE_URL}/customers/bank/Addbankdetails`,
    getFetchedDocuments: `${CUSTOMER_BASE_URL}/GetDocs/${apiArgs?.customerId}`,
    getRequiredDocuments: `${CUSTOMER_BASE_URL}/GetDocsRequired`,
    submitDocs: `${CUSTOMER_BASE_URL}/SubmitDocs`,
    deleteDocs: `${CUSTOMER_BASE_URL}/DeleteDocs/${apiArgs?.id}`,
    getCustomerFNAs: `${CUSTOMER_BASE_URL}/Getcustomerfnas/${apiArgs?.customerId}`,
    getCustomerDetails: `${CUSTOMER_BASE_URL}/GetcustomerbyId/${apiArgs?.customerId}`,
    getBanks: `${CUSTOMER_BASE_URL}/customers/bank/GetBanksByCustomerId/${apiArgs?.customerId}`,
    deleteBank: `${CUSTOMER_BASE_URL}/customers/bank/Deletebankdetail/${apiArgs?.customerId}/${apiArgs?.bankId}`,
    updateBank: `${CUSTOMER_BASE_URL}/customers/bank/Updatebankdetail`,
    updateAddress: `${CUSTOMER_BASE_URL}/customers/UpdateCustomerAddress`,
    // MUTUAL FUNDS

    getRecommendedMutualFunds: `${MUTUAL_FUNDS_BASE_URL}/MF/api/GetMFRecommendations/${apiArgs?.customerId}`,
    getMFCartDetailsForAuth: `${MUTUAL_FUNDS_BASE_URL}/Auth/api/GetMFCartDetailsForAuth/${apiArgs?.customerId}/${apiArgs?.urlId}`,
    getMutualFundDetails: `${MUTUAL_FUNDS_BASE_URL}/MF/api/GetMFDetails/${apiArgs?.fundId}`,
    getSipLumpsumDetails: `${MUTUAL_FUNDS_BASE_URL}/MF/api/GetLumpsumAndSIPDetails/${apiArgs?.fundId}`,
    getMandates: `${MUTUAL_FUNDS_BASE_URL}/MF/api/GetMandates/${apiArgs?.customerId}`,
    getFolios: `${MUTUAL_FUNDS_BASE_URL}/MF/api/GetFolioDetails`,
    addToCart: `${MUTUAL_FUNDS_BASE_URL}/MF/api/AddToMFCart`,
    getMFCart: `${MUTUAL_FUNDS_BASE_URL}/MF/api/GetListOfCart/${apiArgs?.customerId}`,
    sendAuthenticationLink: `${MUTUAL_FUNDS_BASE_URL}/Auth/api/SendAuthLink/${apiArgs?.customerId}/${apiArgs?.BSEStarClientCode}`,
    sendOtp: `${MUTUAL_FUNDS_BASE_URL}/Auth/api/SendOtp`,
    VerifyOtp: `${MUTUAL_FUNDS_BASE_URL}/Auth/api/VerifyOtp`,
    removeFromMFCart: `${MUTUAL_FUNDS_BASE_URL}/MF/api/RemoveCart/${apiArgs?.id}`,
    selectMFCart: `${MUTUAL_FUNDS_BASE_URL}/MF/api/SelectCartForAuth/${apiArgs?.cartId}`,
    unselectMFCart: `${MUTUAL_FUNDS_BASE_URL}/MF/api/UnSelectCartForAuth/${apiArgs?.cartId}/${apiArgs?.user}`,
    getNavGraphValues: `${MUTUAL_FUNDS_BASE_URL}/MF/api/GetNavDetails/${apiArgs?.fundId}`,
    getAverageNavGraphValues: `${MUTUAL_FUNDS_BASE_URL}/MF/api/DataForCategoryGraph?mstarId=${apiArgs?.fundId}`,
    postInvestingAccountDetails: `${MUTUAL_FUNDS_BASE_URL}/mfsetup/createbseclient`,
    getMFMasterFilters: `${MUTUAL_FUNDS_BASE_URL}/MF/api/GetMFMasters`,
    applyMFFilters: `${MUTUAL_FUNDS_BASE_URL}/MF/api/GetMFListSkipRecommendation`,
    addUpdateNominee: `${MUTUAL_FUNDS_BASE_URL}/MFSetup/nominee/createupdatenominee`,
    getCustomerNominees: `${MUTUAL_FUNDS_BASE_URL}/MFSetup/nominee/GetNomineesByBseClientId/${apiArgs?.bseClientCode}`,
    addMandate: `${MUTUAL_FUNDS_BASE_URL}/MFSetup/Mandate/MandateRegistration`,
    getMandateDetailsFromBSEId: `${MUTUAL_FUNDS_BASE_URL}/MFSetup/Mandate/GetMandateDetails/${apiArgs?.clientCode}`,
    uploadPhysicalMandateForm: `${MUTUAL_FUNDS_BASE_URL}/MFSetup/UploadMandateForm`,
    getBankAccounts: `${MUTUAL_FUNDS_BASE_URL}/MFUploadService/api/GetCustomerBankDetails?CustomerId=${apiArgs?.customerId}`,
    authenticateNominee: `${MUTUAL_FUNDS_BASE_URL}/MFSetup/NomineeAuthentication/${apiArgs?.bseClientCode}`,
    addFatca: `${MUTUAL_FUNDS_BASE_URL}/MFSetup/FatcaDeclaration`,
    getFatcaDetails: `${MUTUAL_FUNDS_BASE_URL}/MFSetup/GetFATCADeclaration/${apiArgs?.bseId}/${apiArgs?.customerId}`,
    addMinorClient: `${MUTUAL_FUNDS_BASE_URL}/MFSetup/CreateMinorDetails`,
    getBSEClientDetails: `${MUTUAL_FUNDS_BASE_URL}/MFSetup/GetClientByBSEClientId/${apiArgs?.bseId}`,
    transactionInProgress: `${MUTUAL_FUNDS_BASE_URL}/MF/api/TransactionInProgress/${apiArgs?.BSEStarClientCode}`,
    CustomerHoldings: `${MUTUAL_FUNDS_BASE_URL}/MF/api/CustomerHoldings/${apiArgs?.BSEStarClientCode}`,
    AgentHoldings: `${MUTUAL_FUNDS_BASE_URL}/MF/api/AgentHoldings/${apiArgs?.userId}`,
    sendOtpForNomineeAuth: `${MUTUAL_FUNDS_BASE_URL}/MFSetup/SendOTPAuth`,
    verifyOtpForNomineeAuth: `${MUTUAL_FUNDS_BASE_URL}/MFSetup/VerifyOTPAuth`,
    getFamilyMembers: `${MUTUAL_FUNDS_BASE_URL}/MFSetup/api/GetFamilyDetails/${apiArgs?.customerId}`,
    getCustomerHoldings: `${MUTUAL_FUNDS_BASE_URL}/MF/api/RelatedCustomerHoldingsAndTransactions/${apiArgs?.customerId}`,
    AllTransactions: `${MUTUAL_FUNDS_BASE_URL}/MF/api/AllTransactions?clientCode=${apiArgs?.clientCode}`,
    getUserTransactions: `${MUTUAL_FUNDS_BASE_URL}/MF/api/Transactions`,
    HoldingBySchemeCodeAndFolioNo: `${MUTUAL_FUNDS_BASE_URL}/MF/api/HoldingBySchemeCodeAndFolioNo`,
    getMfSetupClientAuthentication: `${MUTUAL_FUNDS_BASE_URL}/MF/api/Clientauthentication/${apiArgs?.bseClientCode}`,
    postMfSetupUpdateClientAuth: `${MUTUAL_FUNDS_BASE_URL}/MF/api/Updateclientauthenticationstatus`,
    postExitLoad: `${MUTUAL_FUNDS_BASE_URL}/MF/api/ExitLoad`,
    // LIFE INSURANCE
    postLifeInsuranceRecommendations: `${LIFE_INSURANCE_BASE_URL}/MultiProduct/ProductRecomendation`,
    getLifePlanInitialValues: `${LIFE_INSURANCE_BASE_URL}/MultiProduct/InitialValues/${apiArgs?.productId}/${apiArgs?.id}`,
    postGenerateBI: `${LIFE_INSURANCE_BASE_URL}/MultiProduct/GenerateBI`,

    postGenerateMultipleQuote: `${LIFE_INSURANCE_BASE_URL}/MultiProduct/GenerateMultipleQuote`,
    // AGENT MANAGER
    postDataForAgentKyc: `${AGENT_MANAGER_BASE_URL}/SendKYCOTP`,
    agentOtpVerification: `${AGENT_MANAGER_BASE_URL}/VerifyKYCOTP/${apiArgs?.otp}/${apiArgs?.refId}`,
    bankAccountVerification: `${AGENT_MANAGER_BASE_URL}/BankAccountVerification`,
    postAgentBankAccounts: `${AGENT_MANAGER_BASE_URL}/Addbankdetails`,
    saveUserAddress: `${AGENT_MANAGER_BASE_URL}/SaveUserAddress`,
    submitAgentDocs: `${AGENT_MANAGER_BASE_URL}/SubmitDocs`,
    updateAgent: `${AGENT_MANAGER_BASE_URL}/UpdateUser`,
    getAgentDocs: `${AGENT_MANAGER_BASE_URL}/GetDocs/${apiArgs?.userId}`,
    getAllUserMaster: `${AGENT_MANAGER_BASE_URL}/GetALLUserMaster`,
    getRoleMasterData: `${AGENT_MANAGER_BASE_URL}/GetRoleMasterByUserID/${apiArgs?.userid}`,
    saveAgentUserMaster: `${AGENT_MANAGER_BASE_URL}/SaveUserMaster`,
    getAgentOnboardLogin: `${AGENT_MANAGER_BASE_URL}/ValidateUser`,
    getOTPvalidation: `${AGENT_MANAGER_BASE_URL}/VerifyOTP/${apiArgs?.otp}/${apiArgs?.refId}/${apiArgs?.otpScreen}`,
    getAgentUserDetail: `${AGENT_MANAGER_BASE_URL}/GetUserDetails/${apiArgs?.searchText}/${apiArgs?.searchType}`,
    addAgentDocs: `${AGENT_MANAGER_BASE_URL}/SubmitDocs`,
    deleteAgentDocs: `${AGENT_MANAGER_BASE_URL}/DeleteDocs/${apiArgs?.userdocid}`,
    sendOnboarding: `${AGENT_MANAGER_BASE_URL}/ShareMessage/${apiArgs?.userid}/${apiArgs?.statuscode}`,
    updateAgentDetail: `${AGENT_MANAGER_BASE_URL}/UpdateUser`,
    updateUserStatusinBulk: `${AGENT_MANAGER_BASE_URL}/UpdateUserStatusinBulk`,
    getAllAgentManager: `${AGENT_MANAGER_BASE_URL}/GetAllAgentManager/${apiArgs?.userId}`,
    getQuestionWithAnswer: `${AGENT_MANAGER_BASE_URL}/GetQuestionWithAnswer/${apiArgs?.category}`,
    saveUserQuestionAnswer: `${AGENT_MANAGER_BASE_URL}/SaveUserQuestionAnswer`,
    GetUserLeadDetails: `${AGENT_MANAGER_BASE_URL}/GetUserLeadDetails/${apiArgs?.userId}/${apiArgs?.tabValue}`,
    getAgentBanks: `${AGENT_MANAGER_BASE_URL}/GetBanksByUserId/${apiArgs?.userId}`,
    updateAgentBank: `${AGENT_MANAGER_BASE_URL}/Updatebankdetail`,

    getRhythmChartData: `${USER_MANAGEMENT_BASE_URL}/KafkaMessageConsume`,
    getEducationDropdownOptions: `${USER_MANAGEMENT_BASE_URL}/GetFieldMaster/USER_EDUCATION`,
    getUserQuestionWithAnswer: `${AGENT_MANAGER_BASE_URL}/GetUserQuestionWithAnswer/${apiArgs?.userId}`,
})

export type SupportedApiRoutes = keyof ReturnType<typeof routes>

export const getApiUrl = (key: SupportedApiRoutes, apiArgs?: ApiArgs) =>
    routes(apiArgs)[key]
