import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { AppLayout } from './components'
import { HomePage } from './modules/Home'
import { Fna, StepController } from './modules/fna'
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
import {
    CustomizePlanDialog,
    LifeInsuranceWrapper,
    Policies,
    QuotationSummary,
} from './modules/lifeInsurance'
import {
    AdditionalDocument,
    LifeInsuranceV2Stepper,
    PaymentFailed,
    PaymentSuccess,
    ReviewProposal,
} from './modules/lifeInsuranceV2'
import Login from './modules/login/login'
import { Cart, InvestmentOptions, Recommendations } from './modules/mutualFunds'
import { FundDetails } from './modules/mutualFunds/fundDetails'
import { FundSetupForm } from './modules/mutualFunds/setup/mutualFundsSetup'
import { SuggestedMutualFunds } from './modules/mutualFunds/suggestedFunds'
import Goals from './pages/goals'
import Home from './pages/home'
import {
    AddClientProvider,
    AppThemeProvider,
    CountryProvider,
    CustomerProvider,
    FNAProvider,
    GlobalProvider,
    GoalsProvider,
    LifeInsurancePolicyProvider,
    LifeInsuranceProvider,
    LifeInsuranceQuotationProvider,
    MutualFundsProvider,
} from './providers'
import { HealthProvider } from './providers/health'
import { HealthMemberProvider } from './providers/health/healthMemberProvider'

function App() {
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
                                <Route path="/" element={<AppLayout />}>
                                    <Route element={<AddClientProvider />}>
                                        <Route element={<CustomerProvider />}>
                                            <Route
                                                path="/"
                                                element={<Home />}
                                            />
                                            <Route
                                                path="/"
                                                element={<HomePage />}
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
                                                    path="/:customerId/mutual-funds/:goalId"
                                                    element={
                                                        <SuggestedMutualFunds />
                                                    }
                                                />
                                                <Route
                                                    path="/:customerId/mutual-funds/:goalId/:fundId/details"
                                                    element={<FundDetails />}
                                                />
                                                <Route
                                                    path="/:customerId/mutual-funds/:goalId/:fundId/invest"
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
                                                    element={<FundSetupForm />}
                                                />
                                            </Route>
                                            <Route
                                                path="/login"
                                                element={<Login />}
                                            />
                                            <Route element={<FNAProvider />}>
                                                <Route
                                                    path="/:customerId/fna"
                                                    element={<Fna />}
                                                    // element={<Fna />}
                                                >
                                                    <Route
                                                        path=":stepName"
                                                        element={
                                                            <StepController />
                                                        }
                                                    />
                                                </Route>
                                            </Route>
                                            <Route element={<GoalsProvider />}>
                                                <Route
                                                    path="/:customerId/goals"
                                                    element={<Goals />}
                                                />
                                            </Route>
                                            <Route element={<HealthProvider />}>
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
                                                    element={<PremiumBreakup />}
                                                />
                                                <Route
                                                    path="/:customerId/health-insurance/coverage"
                                                    element={<HealthCoverage />}
                                                />
                                                <Route
                                                    path="/health-proposal-form"
                                                    element={<ProposalForm />}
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
                                                    element={<Policies />}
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
                                                    <Route
                                                        path="/:customerId/life-insurance/policies/:policyId/quotation-form/summary"
                                                        element={
                                                            <QuotationSummary />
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
                                                element={<ReviewProposal />}
                                            />
                                            <Route
                                                path="/life-insurance/additional-documents"
                                                element={<AdditionalDocument />}
                                            />
                                            <Route
                                                path="/life-insurance/payment-success"
                                                element={<PaymentSuccess />}
                                            />
                                            <Route
                                                path="/life-insurance/payment-fail"
                                                element={<PaymentFailed />}
                                            />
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
