type ApiArgs = Record<string, string>
const mutualFundsBaseURL = 'https://dev.nvest.in:45690/api'
const LIFE_INSURANCE_BASE_URL = 'https://dev.nvest.in:45691/api'
const AgentManagerBaseURL = 'https://dev.nvest.in:45693/api'

const routes = (apiArgs?: ApiArgs) => ({
    // for reference ================
    mockGetApi: `/todos/${apiArgs?.id}`,
    mockPostApi: `/todos/${apiArgs?.id}`,
    getGoalForCustomer: `/${apiArgs?.customerId}/goals`,
    postGoalsForCustomer: `/${apiArgs?.customerId}/goals`,
    // ================
    postDataForKyc: '/customers/SendOTP',
    otpVerification: '/customers/VerifyOTP',
    addCustomer: '/addcustomers',
    postAddress: '/customers/address',
    postGoals: '/Insertgoalsdetails',
    getGoals: `/Getgoaldetails/${apiArgs?.customerId}`,
    customerfna: `/customerfna`,
    postBankAccounts: '/customers/bank/Addbankdetails',
    getFetchedDocuments: `/GetDocs/${apiArgs?.customerId}`,
    getRequiredDocuments: '/GetDocsRequired',
    submitDocs: '/SubmitDocs',
    getRecommendedMutualFunds: `${mutualFundsBaseURL}/MF/api/GetMFRecommendations/${apiArgs?.customerId}/${apiArgs?.goalId}`,
    getMFCartDetailsForAuth: `${mutualFundsBaseURL}/Auth/api/GetMFCartDetailsForAuth/${apiArgs?.customerId}/${apiArgs?.urlId}`,
    getMutualFundDetails: `${mutualFundsBaseURL}/MF/api/GetMFDetails/${apiArgs?.fundId}`,
    getSipLumpsumDetails: `${mutualFundsBaseURL}/MF/api/GetLumpsumAndSIPDetails/${apiArgs?.fundId}`,
    getMandates: `${mutualFundsBaseURL}/MF/api/GetMandates/${apiArgs?.customerId}`,
    getFolios: `${mutualFundsBaseURL}/MF/api/GetFolioDetails`,
    addToCart: `${mutualFundsBaseURL}/MF/api/AddToMFCart`,
    getMFCart: `${mutualFundsBaseURL}/MF/api/GetListOfCart/${apiArgs?.customerId}`,
    sendAuthenticationLink: `${mutualFundsBaseURL}/Auth/api/SendAuthLink/${apiArgs?.customerId}/${apiArgs?.BSEStarClientCode}`,
    sendOtp: `${mutualFundsBaseURL}/Auth/api/SendOtp`,
    VerifyOtp: `${mutualFundsBaseURL}/Auth/api/VerifyOtp`,
    removeFromMFCart: `${mutualFundsBaseURL}/MF/api/RemoveCart/${apiArgs?.id}`,
    selectMFCart: `${mutualFundsBaseURL}/MF/api/SelectCartForAuth/${apiArgs?.cartId}`,
    unselectMFCart: `${mutualFundsBaseURL}/MF/api/UnSelectCartForAuth/${apiArgs?.cartId}/${apiArgs?.user}`,
    getCustomerFNAs: `/Getcustomerfnas/${apiArgs?.customerId}`,
    getCustomerDetails: `/GetcustomerbyId/${apiArgs?.customerId}`,
    postLifeInsuranceRecommendations: `${LIFE_INSURANCE_BASE_URL}/MultiProduct/ProductRecomendation`,
    getLifePlanInitialValues: `${LIFE_INSURANCE_BASE_URL}/MultiProduct/InitialValues/${apiArgs?.productId}/${apiArgs?.id}`,
    postGenerateBI: `${LIFE_INSURANCE_BASE_URL}/MultiProduct/GenerateBI`,
    getNavGraphValues: `${mutualFundsBaseURL}/MF/api/GetNavDetails/${apiArgs?.fundId}`,
    postInvestingAccountDetails: `${mutualFundsBaseURL}/mfsetup/createbseclient`,
    getMFMasterFilters: `${mutualFundsBaseURL}/MF/api/GetMFMasters`,
    applyMFFilters: `${mutualFundsBaseURL}/MF/api/GetMFListSkipRecommendation`,
    addUpdateNominee: `${mutualFundsBaseURL}/MFSetup/nominee/createupdatenominee`,
    getCustomerNominees: `${mutualFundsBaseURL}/MFSetup/nominee/GetNomineesByBseClientId/${apiArgs?.bseClientCode}`,
    addMandate: `${mutualFundsBaseURL}/MFSetup/Mandate/MandateRegistration`,
    getMandateDetailsFromBSEId: `${mutualFundsBaseURL}/MFSetup/Mandate/GetMandateDetails/${apiArgs?.clientCode}`,
    getBankAccounts: `${mutualFundsBaseURL}/MFUploadService/api/GetCustomerBankDetails?CustomerId=${apiArgs?.customerId}`,
    authenticateNominee: `${mutualFundsBaseURL}/MFSetup/NomineeAuthentication/${apiArgs?.bseClientCode}`,
    addFatca: `${mutualFundsBaseURL}/MFSetup/FatcaDeclaration`,
    getFatcaDetails: `${mutualFundsBaseURL}/MFSetup/GetFATCADeclaration/${apiArgs?.bseId}/${apiArgs?.customerId}`,
    addMinorClient: `${mutualFundsBaseURL}/MFSetup/CreateMinorDetails`,
    getBSEClientDetails: `${mutualFundsBaseURL}/MFSetup/GetClientByBSEClientId/${apiArgs?.bseId}`,
    transactionInProgress: `${mutualFundsBaseURL}/MF/api/TransactionInProgress/${apiArgs?.BSEStarClientCode}`,
    CustomerHoldings: `${mutualFundsBaseURL}/MF/api/CustomerHoldings/${apiArgs?.BSEStarClientCode}`,

    getHiringAgentData: `${AgentManagerBaseURL}/GetALLUserMaster/${apiArgs?.stageCode}/${apiArgs?.pageIndex}/${apiArgs?.pageSize}`,
    getRoleMasterData: `${AgentManagerBaseURL}/GetRoleMasterByUserID/${apiArgs?.userid}`,
    saveAgentUserMaster: `${AgentManagerBaseURL}/SaveUserMaster`,
    getAgentOnboardLogin: `${AgentManagerBaseURL}/ValidateUser`,
    getOTPvalidation: `${AgentManagerBaseURL}/VerifyOTP/${apiArgs?.otp}/${apiArgs?.refId}/${apiArgs?.otpScreen}`,
    getAgentUserDetail: `${AgentManagerBaseURL}/GetUserDetails/${apiArgs?.searchText}/${apiArgs?.searchType}`,
    addAgentDocs: `${AgentManagerBaseURL}/SubmitDocs`,
    getAgentDocs: `${AgentManagerBaseURL}/GetDocs/${apiArgs?.userId}`,
    deleteAgentDocs: `${AgentManagerBaseURL}/DeleteDocs/${apiArgs?.userdocid}`,
    sendOnboarding: `${AgentManagerBaseURL}/ShareMessage/${apiArgs?.userid}/${apiArgs?.statuscode}`,
    updateAgentDetail: `${AgentManagerBaseURL}/UpdateUser`,
})

export type SupportedApiRoutes = keyof ReturnType<typeof routes>

export const getApiUrl = (key: SupportedApiRoutes, apiArgs?: ApiArgs) =>
    routes(apiArgs)[key]
