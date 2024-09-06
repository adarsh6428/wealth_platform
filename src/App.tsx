import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { Chart, Filler } from 'chart.js'
import annotationPlugin from 'chartjs-plugin-annotation'
import { pdfjs } from 'react-pdf'
import {
    Navigate,
    Route,
    BrowserRouter as Router,
    Routes,
} from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import {
    ActivityList,
    AdminLogin,
    AgentProfile,
    HiringAgent,
    MyAgents,
} from './AgentManagerModules'
import { AgentManagerDashboard } from './AgentManagerModules/AgentManagerDashboard'
import { AgentManagerLayout, AppLayout } from './components'
import {
    AddKycCertiticates,
    AgentOnboardingLogin,
    DownloadApp,
    OnboardingStepperForm,
} from './modules/AgentOnboarding'
import { HomePage } from './modules/Home'
import { Sell } from './modules/Sell'
import { Service } from './modules/Service'
import { AddProspectPage } from './modules/addProspect'
import {
    AgentEarning,
    AgentGenerateNewReport,
    AgentGoalDetails,
    AgentGoalList,
    AgentInfo,
    AgentMainProfile,
    AgentMfAUMDashboard,
    AgentProfileDetails,
    AgentProfileEditDetails,
    AgentProfilePerformanceTier,
    AgentProspectFunnel,
    AgentRatings,
    AgentReports,
    AgentReviews,
    AgentSales,
    AllClientHoldings,
    Productivity,
} from './modules/agentProfile'
import {
    ClientDetails,
    ClientProfile,
    DirectSale,
} from './modules/clientProfile'
import { CustomerAuthorisation } from './modules/customerAuthFlow'
import { CustomerNotes } from './modules/customerNotes'
import {
    FdDetails,
    FdInvestStepper,
    FdOffers,
    FdReview,
} from './modules/fixedDeposits'
import {
    FNAFinancialAssessmentReport,
    FinancialAnalysis,
    FnaInfo,
    FuturePlanning,
} from './modules/fnaV2'
import { FnaReportV2 } from './modules/fnaV2/components/FnaReportPdf/FnaReportV2'
import {
    CustomiseHealthPlan,
    HealthCoverage,
    HealthInsuranceOffers,
    HealthMemberStepper,
    HealthPlanDetails,
} from './modules/healthInsurance'
import {
    CustomizePlanDialog,
    LifeInsuranceWrapper,
    ProductsRecommendationPage,
} from './modules/lifeInsurance'
import { AdditionalDocument } from './modules/lifeInsuranceV2'
import Login from './modules/login/login'
import {
    MotorOffersList,
    NewVehicleDetails,
    PlanDetails,
    VehicleDetails,
    VehicleFuel,
    VehicleMake,
    VehicleModel,
    VehicleNumber,
    VehiclePolicy,
    VehicleRegistration,
    VehicleVariant,
} from './modules/motorInsurance'
import {
    Cart,
    FundDetails,
    Holdings,
    InvestmentOptions,
    MFDetails,
    MFSetupFormWrapper,
    Recommendations,
    Redemption,
    SuggestedMutualFunds,
    Switch,
    SystematicTransferPlan,
    SystematicWithdrawalPlan,
    TransactionsPage,
} from './modules/mutualFunds'
import { Proposal } from './modules/proposalForm'

import { InsuranceAuthorisation } from './modules/InsuranceAuthorisation'

import { PaymentFailed, PoliciesPayment } from './modules/payment'
import { ReferEarn } from './modules/referal/component'
import { AuthStatus } from './modules/static'
import { UploadDocumentsPage } from './modules/uploadDocument'
import {
    AddClientProvider,
    AgentManagerAuthProvider,
    AgentManagerProvider,
    AgentOnboardAuthProvider,
    AgentOnboardingProvider,
    AgentProvider,
    AppThemeProvider,
    CountryProvider,
    CustomerProvider,
    FixedDepositProvider,
    FnaGoalProvider,
    GlobalProvider,
    HealthProvider,
    HoldingsProvider,
    LifeInsurancePolicyProvider,
    LifeInsuranceQuotationProvider,
    MotorInsuranceProvider,
    MutualFundsProvider,
    UserLoginAuthProvider,
} from './providers'
import { AddAgentProvider } from './providers/addAgent'
import { ProposalProvider } from './providers/proposal'

Chart.register(Filler, annotationPlugin)

function App() {
    pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        'pdfjs-dist/build/pdf.worker.min.js',
        import.meta.url
    ).toString()
    return (
        <Router>
            <AppThemeProvider>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <GlobalProvider>
                        <ToastContainer
                            position="top-right"
                            autoClose={5000}
                            newestOnTop={false}
                            closeOnClick
                            rtl={false}
                            pauseOnFocusLoss
                            pauseOnHover
                            theme="dark"
                        />
                        <CountryProvider>
                            <Routes>
                                <Route
                                    path="/auth-status/:customerId/:BSEStarClientCode"
                                    element={<AuthStatus />}
                                />
                                <Route
                                    path="/CustomerAuthorisation/:customerId/:BSEStarClientCode"
                                    element={<CustomerAuthorisation />}
                                />
                                <Route
                                    path="/:customerId/agent-profile/reviews"
                                    element={<AgentReviews />}
                                />
                                <Route
                                    path="/InsuranceAuthorisation/:customerId/:proposalId"
                                    element={<InsuranceAuthorisation />}
                                />
                                <Route
                                    path="/"
                                    element={<UserLoginAuthProvider />}
                                >
                                    <Route element={<AgentProvider />}>
                                        <Route element={<CustomerProvider />}>
                                            <Route
                                                element={<AddClientProvider />}
                                            >
                                                <Route
                                                    path="/"
                                                    element={<AppLayout />}
                                                >
                                                    <Route
                                                        path="/:agentId/agent-profile"
                                                        element={
                                                            <AgentMainProfile />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:agentId/refer-earn"
                                                        element={<ReferEarn />}
                                                    />
                                                    <Route
                                                        path="/:agentId/productivity"
                                                        element={
                                                            <Productivity />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:agentId/agent-profile/details"
                                                        element={
                                                            <AgentProfileDetails />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:agentId/agent-profile/edit"
                                                        element={
                                                            <AgentProfileEditDetails />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:agentId/agent-profile/goals"
                                                        element={
                                                            <AgentGoalList />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:agentId/agent-profile/goals/:goalId"
                                                        element={
                                                            <AgentGoalDetails />
                                                        }
                                                    />

                                                    <Route
                                                        path="/:agentId/agent-profile/ratings"
                                                        element={
                                                            <AgentRatings />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:agentId/agent-profile/reports"
                                                        element={
                                                            <AgentReports />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:agentId/agent-profile/sales"
                                                        element={<AgentSales />}
                                                    />
                                                    <Route
                                                        path="/:agentId/agent-profile/earning"
                                                        element={
                                                            <AgentEarning />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:agentId/agent-profile/mf-dashboard"
                                                        element={
                                                            <AgentMfAUMDashboard />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:agentId/agent-profile/all-clients-holdings"
                                                        element={
                                                            <AllClientHoldings />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:agentId/agent-profile/performance-tier"
                                                        element={
                                                            <AgentProfilePerformanceTier />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:agentId/agent-profile/info"
                                                        element={<AgentInfo />}
                                                    />
                                                    <Route
                                                        path="/:agentId/agent-profile/reports/new"
                                                        element={
                                                            <AgentGenerateNewReport />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:agentId/agent-profile/prospect-funnel"
                                                        element={
                                                            <AgentProspectFunnel />
                                                        }
                                                    />
                                                    {/* <Route
                                                        path="/:customerId/profile"
                                                        element={
                                                            <ClientProfile />
                                                        }
                                                    /> */}
                                                    <Route
                                                        path="/:customerId/profile/details"
                                                        element={
                                                            <ClientDetails />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:customerId/customer-notes"
                                                        element={
                                                            <CustomerNotes />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:customerId/profile/:user-name"
                                                        element={
                                                            <ClientDetails />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:customerId/profile/sell"
                                                        element={<DirectSale />}
                                                    />
                                                    <Route
                                                        path="/:customerId/prospect-profile"
                                                        element={
                                                            <AddProspectPage />
                                                        }
                                                    />
                                                    <Route
                                                        path="/"
                                                        element={<HomePage />}
                                                    />

                                                    <Route
                                                        path="/sell"
                                                        element={<Sell />}
                                                    />
                                                    <Route
                                                        path="/services"
                                                        element={<Service />}
                                                    />

                                                    <Route
                                                        element={
                                                            <FixedDepositProvider />
                                                        }
                                                    >
                                                        <Route
                                                            path="/:customerId/fixed-deposits/details"
                                                            element={
                                                                <FdDetails />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/fixed-deposits/offers"
                                                            element={
                                                                <FdOffers />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/fixed-deposits/instructions"
                                                            element={
                                                                <FdInvestStepper />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/fixed-deposits/review"
                                                            element={
                                                                <FdReview />
                                                            }
                                                        />
                                                    </Route>

                                                    <Route
                                                        element={
                                                            <MotorInsuranceProvider />
                                                        }
                                                    >
                                                        <Route
                                                            path="/:customerId/:motor/motor-insurance"
                                                            element={
                                                                <VehicleNumber />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/:motor/motor-insurance/vehicle-make"
                                                            element={
                                                                <VehicleMake />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/:motor/motor-insurance/vehicle-model"
                                                            element={
                                                                <VehicleModel />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/:motor/motor-insurance/vehicle-variant"
                                                            element={
                                                                <VehicleVariant />
                                                            }
                                                        />

                                                        <Route
                                                            path="/:customerId/:motor/motor-insurance/vehicle-fuel"
                                                            element={
                                                                <VehicleFuel />
                                                            }
                                                        />

                                                        <Route
                                                            path="/:customerId/:motor/motor-insurance/vehicle-registration"
                                                            element={
                                                                <VehicleRegistration />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/:motor/motor-insurance/vehicle-policy"
                                                            element={
                                                                <VehiclePolicy />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/:motor/motor-insurance/newvehicle-details"
                                                            element={
                                                                <NewVehicleDetails />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/:motor/motor-insurance/vehicle-details"
                                                            element={
                                                                <VehicleDetails />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/:motor/motor-insurance/offers-list"
                                                            element={
                                                                <MotorOffersList />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/:motor/motor-insurance/plan-details"
                                                            element={
                                                                <PlanDetails />
                                                            }
                                                        />
                                                    </Route>

                                                    <Route
                                                        element={
                                                            <MutualFundsProvider />
                                                        }
                                                    >
                                                        <Route
                                                            path="/:customerId/recommendations"
                                                            element={
                                                                <Recommendations />
                                                            }
                                                        />

                                                        <Route
                                                            path="/:customerId/mutual-funds/:goalId?"
                                                            element={
                                                                <SuggestedMutualFunds />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/mutual-funds/:goalId?/:fundId/details"
                                                            element={
                                                                <FundDetails />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/mutual-funds/:goalId?/:fundId/invest"
                                                            element={
                                                                <InvestmentOptions />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/mutual-funds/cart/:BSEStarClientCode"
                                                            element={<Cart />}
                                                        />

                                                        <Route
                                                            path="/:customerId/mutual-funds/setupForm"
                                                            element={
                                                                <MFSetupFormWrapper />
                                                            }
                                                        />
                                                        <Route
                                                            path="/"
                                                            element={
                                                                <HoldingsProvider />
                                                            }
                                                        >
                                                            <Route
                                                                path="/mutual-funds/holdings/:customerId"
                                                                element={
                                                                    <Holdings />
                                                                }
                                                            />
                                                            <Route
                                                                path="/mutual-funds/allTransactions/:customerId/:BSEStarClientCode"
                                                                element={
                                                                    <TransactionsPage />
                                                                }
                                                            />
                                                            <Route
                                                                path="/mutual-funds/details/:customerId/:BSEStarClientCode/:schemeCode/:folioNumber"
                                                                element={
                                                                    <MFDetails />
                                                                }
                                                            />
                                                            <Route
                                                                path="/mutual-funds/redemption/:customerId/:BSEStarClientCode/:schemeCode/:folioNumber"
                                                                element={
                                                                    <Redemption />
                                                                }
                                                            />
                                                            <Route
                                                                path="/mutual-funds/switch/:customerId/:BSEStarClientCode/:schemeCode/:folioNumber"
                                                                element={
                                                                    <Switch />
                                                                }
                                                            />
                                                            <Route
                                                                path="/mutual-funds/stp/:customerId/:BSEStarClientCode/:schemeCode/:folioNumber"
                                                                element={
                                                                    <SystematicTransferPlan />
                                                                }
                                                            />
                                                            <Route
                                                                path="/mutual-funds/swp/:customerId/:BSEStarClientCode/:schemeCode/:folioNumber"
                                                                element={
                                                                    <SystematicWithdrawalPlan />
                                                                }
                                                            />
                                                        </Route>
                                                    </Route>

                                                    <Route
                                                        path="/login"
                                                        element={<Login />}
                                                    />
                                                    <Route
                                                        path="/upload-documents"
                                                        element={
                                                            <UploadDocumentsPage />
                                                        }
                                                    />
                                                    <Route
                                                        element={
                                                            <FnaGoalProvider />
                                                        }
                                                    >
                                                        <Route
                                                            path="/:customerId/profile"
                                                            element={
                                                                <ClientProfile /> // For downloading PDF, the component is moved to FnaProvider
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/fna"
                                                            element={
                                                                <FnaInfo />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/fna/test"
                                                            element={
                                                                <FnaReportV2 />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/fna/assessment-report"
                                                            element={
                                                                <FNAFinancialAssessmentReport />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/fna/financial-analysis"
                                                            element={
                                                                <FinancialAnalysis />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/goals"
                                                            element={
                                                                <FuturePlanning />
                                                            }
                                                        />
                                                        <Route
                                                            element={
                                                                <LifeInsurancePolicyProvider />
                                                            }
                                                        >
                                                            <Route
                                                                path="/:customerId/life-insurance"
                                                                element={
                                                                    <LifeInsuranceWrapper />
                                                                }
                                                            />
                                                            <Route
                                                                path="/:customerId/life-insurance/products"
                                                                element={
                                                                    <ProductsRecommendationPage />
                                                                }
                                                            />
                                                            <Route
                                                                element={
                                                                    <LifeInsuranceQuotationProvider />
                                                                }
                                                            >
                                                                <Route
                                                                    path="/:customerId/life-insurance/products/:productId/quotation-form"
                                                                    element={
                                                                        <CustomizePlanDialog />
                                                                    }
                                                                />

                                                                <Route
                                                                    element={
                                                                        <ProposalProvider />
                                                                    }
                                                                >
                                                                    <Route
                                                                        path="/:customerId/:insuranceType/proposal-form/:proposalId"
                                                                        element={
                                                                            <Proposal />
                                                                        }
                                                                    />
                                                                </Route>
                                                            </Route>
                                                        </Route>
                                                    </Route>
                                                    <Route
                                                        path="/:customerId/:insuranceType/products/:productId/pay-premium/:quotationId/:proposalId"
                                                        element={
                                                            <PoliciesPayment />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:customerId/:insuranceType/:productId/:quotationId/payment-fail/:proposalId"
                                                        element={
                                                            <PaymentFailed />
                                                        }
                                                    />

                                                    {/* <Route
                                                        element={
                                                            <LifeInsuranceProvider />
                                                        }
                                                    >
                                                        <Route
                                                            path="/life-insurance/life-insurance"
                                                            element={
                                                                <LifeInsuranceV2Stepper />
                                                            }
                                                        />
                                                    </Route>
                                                    <Route
                                                        path="/life-insurance/review-proposal"
                                                        element={
                                                            <ReviewProposal />
                                                        }
                                                    />
                                                    */}
                                                    <Route
                                                        path="/life-insurance/additional-documents"
                                                        element={
                                                            <AdditionalDocument />
                                                        }
                                                    />

                                                    {/* Health Pages */}
                                                    <Route
                                                        element={
                                                            <HealthProvider />
                                                        }
                                                    >
                                                        <Route
                                                            path="/:customerId/health-insurance/:insuranceType"
                                                            element={
                                                                <HealthCoverage />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/health-insurance/:insuranceType/coverage-steps"
                                                            element={
                                                                <HealthMemberStepper />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/health-insurance/:insuranceType/plans"
                                                            element={
                                                                <HealthInsuranceOffers />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/health-insurance/health-plan-details"
                                                            element={
                                                                <HealthPlanDetails />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/health-insurance/customise-health-plan"
                                                            element={
                                                                <CustomiseHealthPlan />
                                                            }
                                                        />
                                                    </Route>
                                                </Route>
                                            </Route>
                                        </Route>
                                    </Route>
                                </Route>

                                <Route element={<AgentOnboardingProvider />}>
                                    <Route
                                        element={<AgentManagerAuthProvider />}
                                    >
                                        <Route
                                            element={<AgentManagerProvider />}
                                        >
                                            <Route
                                                path="/agent-manager"
                                                element={<AgentManagerLayout />}
                                            >
                                                <Route
                                                    path="/agent-manager/dashboard"
                                                    element={
                                                        <AgentManagerDashboard />
                                                    }
                                                />
                                                <Route
                                                    path="/agent-manager/hiring"
                                                    element={<HiringAgent />}
                                                />
                                                <Route
                                                    path="/agent-manager/my-agents"
                                                    element={<MyAgents />}
                                                />
                                                <Route
                                                    path="/agent-manager/my-agents/agent-profile"
                                                    element={<AgentProfile />}
                                                />
                                                <Route
                                                    path="/agent-manager/activities"
                                                    element={<ActivityList />}
                                                />
                                                <Route
                                                    path=""
                                                    element={
                                                        <Navigate
                                                            to="dashboard"
                                                            replace
                                                        />
                                                    }
                                                />
                                            </Route>

                                            <Route
                                                path="/agent-manager/login"
                                                element={<AdminLogin />}
                                            />
                                        </Route>
                                    </Route>

                                    <Route
                                        element={<AgentOnboardAuthProvider />}
                                    >
                                        <Route
                                            element={
                                                <AddAgentProvider userType="agent" />
                                            }
                                        >
                                            <Route
                                                path="/agent-onboarding/login"
                                                element={
                                                    <AgentOnboardingLogin />
                                                }
                                            />
                                            <Route
                                                path="/agent-onboarding/kyc/:userId"
                                                element={
                                                    <OnboardingStepperForm />
                                                }
                                            />
                                            <Route
                                                path="/agent-onboarding/certificate/:userId"
                                                element={<AddKycCertiticates />}
                                            />
                                            <Route
                                                path="/agent-onboarding/certificate/:userId/appdownload"
                                                element={<DownloadApp />}
                                            />
                                            <Route path="/agent-onboarding/logout" />
                                        </Route>
                                    </Route>
                                </Route>
                            </Routes>
                        </CountryProvider>
                    </GlobalProvider>
                </LocalizationProvider>
            </AppThemeProvider>
        </Router>
    )
}
export default App
