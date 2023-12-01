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
    HealthPlanDetails,
    InsuranceDisplay,
    PremiumBreakup,
    ProposalForm,
} from './modules/healthInsurance'
import { HealthInsuranceOffers } from './modules/healthInsurance/components/HealthInsuranceOffers'
import { InsuraceWrapper } from './modules/insurance/insurance'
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
} from './providers'
import { GoalsProvider } from './providers/goalsV2'
import { HealthProvider } from './providers/health/healthProvider'
import { MutualFundsProvider } from './providers/mutualFunds'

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

                                            <Route
                                                path="/insurance"
                                                element={<InsuraceWrapper />}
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
                                                    path="/:customerId/health-insurance-plan"
                                                    element={
                                                        <HealthInsuranceOffers />
                                                    }
                                                />
                                                <Route
                                                    path="/:customerId/health-plan-details"
                                                    element={
                                                        <HealthPlanDetails />
                                                    }
                                                />
                                                <Route
                                                    path="/:customerId/customise-health-plan"
                                                    element={
                                                        <CustomiseHealthPlan />
                                                    }
                                                />
                                                <Route
                                                    path="/:customerId/premium-breakup"
                                                    element={<PremiumBreakup />}
                                                />
                                                <Route
                                                    path="/health-coverage"
                                                    element={<HealthCoverage />}
                                                />
                                                <Route
                                                    path="/health-proposal-form"
                                                    element={<ProposalForm />}
                                                />
                                            </Route>
                                            <Route element={<GoalsProvider />}>
                                                <Route
                                                    path="/:customerId/goals"
                                                    element={<Goals />}
                                                />
                                            </Route>
                                        </Route>
                                        <Route element={<GoalsProvider />}>
                                            <Route
                                                path="/goals"
                                                element={<Goals />}
                                            />
                                        </Route>
                                        <Route
                                            path="/:customerId/health-insurance"
                                            element={<InsuranceDisplay />}
                                        />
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
