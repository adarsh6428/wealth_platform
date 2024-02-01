import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { pdfjs } from 'react-pdf'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import {
    AdminLogin,
    AgentProfile,
    HiringAgent,
    MyAgents,
} from './AgentManagerModules'
import { AppLayout } from './components'
import { AgentManagerLayout } from './components/layouts/agentMangerAppLayout'
import { Test } from './components/test'
import {
    AddKycCertiticates,
    AgentOnboardingLogin,
    OnboardingStepperForm,
} from './modules/AgentOnboardingLogin'
import { QuizQuestion } from './modules/AgentOnboardingLogin/Components/QuizQuestions'
import { Sell } from './modules/Sell'
import { Service } from './modules/Service'
import { AgentGenerateNewReport } from './modules/agentProfile/components/GenerateNewReport'
import { AgentEarning } from './modules/agentProfile/components/agentEarning'
import { AgentInfo } from './modules/agentProfile/components/agentInfo'
import { AgentMainProfile } from './modules/agentProfile/components/agentProfile'
import { AgentRatings } from './modules/agentProfile/components/agentRatings'
import { AgentReports } from './modules/agentProfile/components/agentReports'
import { AgentSales } from './modules/agentProfile/components/agentSales'
import { AgentProfileEditDetails } from './modules/agentProfile/components/editProfileDetails'
import { AgentGoalDetails } from './modules/agentProfile/components/goalDetails'
import { AgentGoalList } from './modules/agentProfile/components/goalList'
import { AgentProfileDetails } from './modules/agentProfile/components/profileDetails'
import { AgentProspectFunnel } from './modules/agentProfile/components/prospectFunnel'
import { ClientDetails, ClientProfile } from './modules/clientProfile'
import { CustomerAuthorisation } from './modules/customerAuthFlow'
import { TransactionSuccess } from './modules/customerAuthFlow/transactionSuccess'
import {
    FNAFinancialAssessmentReport,
    FinancialAnalysis,
    FnaInfo,
    FuturePlanning,
} from './modules/fnaV2'
import {
    CustomiseHealthPlan,
    HealthCoverage,
    HealthInsuranceOffers,
    HealthMemberStepper,
    HealthPlanDetails,
    InsuranceDisplay,
    PremiumBreakup,
    ProposalForm,
} from './modules/healthInsurance'
import { Policies } from './modules/lifeInsurance'
import { LifeInsuranceWrapper } from './modules/lifeInsurance/components/LifeInsurance'
import { CustomizePlanDialog } from './modules/lifeInsurance/components/quotationForm'
import { PaymentFailed } from './modules/lifeInsuranceV2'
import { AdditionalDocument } from './modules/lifeInsuranceV2/components/AdditionalDocument'
import { LifeInsuranceV2Stepper } from './modules/lifeInsuranceV2/components/LifeInsuranceV2Stepper'
import { PaymentSuccess } from './modules/lifeInsuranceV2/components/PaymentSuccess'
import { ReviewProposal } from './modules/lifeInsuranceV2/components/ReviewProposal'
import Login from './modules/login/login'
import {
    Cart,
    InvestmentOptions,
    MFSetupFormWrapper,
    Recommendations,
} from './modules/mutualFunds'
import { FundDetails } from './modules/mutualFunds/fundDetails'
import { Holdings } from './modules/mutualFunds/holdings'
import { MFDetails } from './modules/mutualFunds/mfDetailsPage'
import { Redemption } from './modules/mutualFunds/redemption'
import { SuggestedMutualFunds } from './modules/mutualFunds/suggestedFunds'
import { TransactionsPage } from './modules/mutualFunds/transactionsPage'
import { AuthStatus } from './modules/static'
import Goals from './pages/goals'
import {
    AddClientProvider,
    AgentOnboardAuthProvider,
    AgentOnboardingProvider,
    AppThemeProvider,
    CountryProvider,
    CustomerProvider,
    FnaGoalProvider,
    GlobalProvider,
    GoalsProvider,
    HealthMemberProvider,
    HealthProvider,
    LifeInsurancePolicyProvider,
    LifeInsuranceProvider,
    LifeInsuranceQuotationProvider,
    MutualFundsProvider,
    UserLoginAuthProvider,
} from './providers'
import { AddAgentProvider } from './providers/addAgent'
import { AgentManagerProvider } from './providers/agentManager'
import { AgentManagerAuthProvider } from './providers/authAgentManager'
import { HomePage } from './modules/Home'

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
                                <Route path="/test" element={<Test />} />
                                <Route
                                    path="/auth-status"
                                    element={<AuthStatus />}
                                />
                                <Route element={<AgentOnboardingProvider />}>
                                    <Route
                                        path="/"
                                        element={<UserLoginAuthProvider />}
                                    >
                                        <Route element={<CustomerProvider />}>
                                            <Route
                                                element={
                                                    <AddClientProvider userType="client" />
                                                }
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
                                                    <Route
                                                        path="/:customerId/profile"
                                                        element={
                                                            <ClientProfile />
                                                        }
                                                    />
                                                    <Route
                                                        path="/:customerId/profile/details"
                                                        element={
                                                            <ClientDetails />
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
                                                            path="/:customerId/mutual-funds/:goalId/:fundId/details"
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
                                                            path="/:customerId/mutual-funds/cart"
                                                            element={<Cart />}
                                                        />

                                                        <Route
                                                            path="/:customerId/mutual-funds/setupForm"
                                                            element={
                                                                <MFSetupFormWrapper />
                                                            }
                                                        />

                                                        <Route
                                                            path="/CustomerAuthorisation/:customerId/:BSEStarClientCode"
                                                            element={
                                                                <CustomerAuthorisation />
                                                            }
                                                        />
                                                        <Route
                                                            path="/CustomerAuthorisation/TransactionSuccess/:customerId/:BSEStarClientCode"
                                                            element={
                                                                <TransactionSuccess />
                                                            }
                                                        />
                                                        <Route
                                                            path="/mutual-funds/holdings/:customerId/"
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
                                                            path="/mutual-funds/redemption/:customerId/:BSEStarClientCode/:schemeCode/:folioNumber"
                                                            element={
                                                                <Redemption />
                                                            }
                                                        />
                                                        <Route
                                                            path="/mutual-funds/details/:customerId/:BSEStarClientCode/:schemeCode/:folioNumber"
                                                            element={
                                                                <MFDetails />
                                                            }
                                                        />
                                                    </Route>
                                                    <Route
                                                        path="/login"
                                                        element={<Login />}
                                                    />
                                                    <Route
                                                        element={
                                                            <FnaGoalProvider />
                                                        }
                                                    >
                                                        <Route
                                                            path="/:customerId/fna"
                                                            element={
                                                                <FnaInfo />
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
                                                    </Route>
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
                                                            path="/:customerId/life-insurance/policies"
                                                            element={
                                                                <Policies />
                                                            }
                                                        />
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
                                                                path="/:customerId/mutual-funds/cart"
                                                                element={
                                                                    <Cart />
                                                                }
                                                            />

                                                            <Route
                                                                path="/:customerId/mutual-funds/setupForm"
                                                                element={
                                                                    <MFSetupFormWrapper />
                                                                }
                                                            />

                                                            <Route
                                                                path="/CustomerAuthorisation/:customerId/:BSEStarClientCode"
                                                                element={
                                                                    <CustomerAuthorisation />
                                                                }
                                                            />
                                                            <Route
                                                                path="/CustomerAuthorisation/TransactionSuccess/:customerId/:BSEStarClientCode"
                                                                element={
                                                                    <TransactionSuccess />
                                                                }
                                                            />
                                                            <Route
                                                                path="/mutual-funds/holdings/:customerId/"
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
                                                                path="/mutual-funds/redemption/:customerId/:BSEStarClientCode"
                                                                element={
                                                                    <Redemption />
                                                                }
                                                            />
                                                            <Route
                                                                path="/mutual-funds/details/:customerId/:BSEStarClientCode"
                                                                element={
                                                                    <MFDetails />
                                                                }
                                                            />
                                                        </Route>
                                                        <Route
                                                            path="/login"
                                                            element={<Login />}
                                                        />
                                                        <Route
                                                            element={
                                                                <FnaGoalProvider />
                                                            }
                                                        >
                                                            <Route
                                                                path="/:customerId/fna"
                                                                element={
                                                                    <FnaInfo />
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
                                                        </Route>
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
                                                                path="/:customerId/life-insurance/policies"
                                                                element={
                                                                    <Policies />
                                                                }
                                                            />
                                                            <Route
                                                                element={
                                                                    <LifeInsuranceQuotationProvider />
                                                                }
                                                            >
                                                                <Route
                                                                    path="/:customerId/life-insurance/policies/:policyId/quotation-form"
                                                                    element={
                                                                        <CustomizePlanDialog />
                                                                    }
                                                                />
                                                            </Route>
                                                        </Route>
                                                        <Route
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
                                                        <Route
                                                            path="/life-insurance/additional-documents"
                                                            element={
                                                                <AdditionalDocument />
                                                            }
                                                        />
                                                        <Route
                                                            path="/life-insurance/payment-success"
                                                            element={
                                                                <PaymentSuccess />
                                                            }
                                                        />
                                                        <Route
                                                            path="/life-insurance/payment-fail"
                                                            element={
                                                                <PaymentFailed />
                                                            }
                                                        />
                                                    </Route>
                                                    <Route
                                                        element={
                                                            <GoalsProvider />
                                                        }
                                                    >
                                                        <Route
                                                            path="/:customerId/goals"
                                                            element={<Goals />}
                                                        />
                                                    </Route>

                                                    <Route
                                                        element={
                                                            <HealthProvider />
                                                        }
                                                    >
                                                        <Route
                                                            path="/:customerId/health-insurance"
                                                            element={
                                                                <InsuranceDisplay />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/health-insurance/plans"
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
                                                        <Route
                                                            path="/:customerId/health-insurance/premium-breakup"
                                                            element={
                                                                <PremiumBreakup />
                                                            }
                                                        />
                                                        <Route
                                                            path="/:customerId/health-insurance/coverage"
                                                            element={
                                                                <HealthCoverage />
                                                            }
                                                        />
                                                        <Route
                                                            path="/health-proposal-form"
                                                            element={
                                                                <ProposalForm />
                                                            }
                                                        />
                                                        <Route
                                                            element={
                                                                <HealthMemberProvider />
                                                            }
                                                        >
                                                            <Route
                                                                path="/:customerId/health-insurance/coverage-steps"
                                                                element={
                                                                    <HealthMemberStepper />
                                                                }
                                                            />
                                                        </Route>
                                                    </Route>
                                                </Route>
                                            </Route>
                                        </Route>
                                    </Route>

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
                                                    path="/agent-manager/hiring"
                                                    element={<HiringAgent />}
                                                />
                                                <Route
                                                    path="/agent-manager/my-agents"
                                                    element={<MyAgents />}
                                                />
                                                <Route
                                                    path="/agent-manager/quiz"
                                                    element={<QuizQuestion />}
                                                />
                                                <Route
                                                    path="/agent-manager/my-agents/agent-profile"
                                                    element={<AgentProfile />}
                                                />
                                                <Route path="/agent-manager/logout" />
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
