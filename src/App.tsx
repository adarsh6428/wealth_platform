import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { AppLayout } from './components'
import { Fna, StepController } from './modules/fna'
import {
    HealthCoverage,
    HealthFeaturePreferences,
    HealthInsuranceFilters,
    HealthInsuranceOffers,
    HealthPlanDetails,
    InsuranceDisplay,
} from './modules/healthInsurance'
import { CustomiseHealthPlan } from './modules/healthInsurance/components/CustomiseHealthPlan'
import { PremiumBreakup } from './modules/healthInsurance/components/PremiumBreakup'
import Login from './modules/login/login'
import Goals from './pages/goals'
import Home from './pages/home'
import {
    AddClientProvider,
    AppThemeProvider,
    CountryProvider,
    FNAProvider,
    GlobalProvider,
} from './providers'
import { GoalsProvider } from './providers/goalsV2'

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
                            <AddClientProvider>
                                <FNAProvider>
                                    <Routes>
                                        <Route path="/" element={<AppLayout />}>
                                            <Route
                                                path="/"
                                                element={<Home />}
                                            />
                                            <Route
                                                path="/login"
                                                element={<Login />}
                                            />

                                            <Route
                                                path="/:customerId/fna"
                                                element={<Fna />}
                                            >
                                                <Route
                                                    path=":stepName"
                                                    element={<StepController />}
                                                />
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
                                            <Route
                                                path="/health-insurance-filters"
                                                element={
                                                    <HealthInsuranceFilters />
                                                }
                                            />
                                            <Route
                                                path="/health-insurance-Offers"
                                                element={
                                                    <HealthInsuranceOffers />
                                                }
                                            />
                                            <Route
                                                path="/health-coverage"
                                                element={<HealthCoverage />}
                                            />
                                            <Route
                                                path="/health-feature-preferences"
                                                element={
                                                    <HealthFeaturePreferences />
                                                }
                                            />
                                            <Route
                                                path="/health-plan-details"
                                                element={<HealthPlanDetails />}
                                            />
                                            <Route
                                                path="/health-customise-plan"
                                                element={
                                                    <CustomiseHealthPlan />
                                                }
                                            />
                                            <Route
                                                path="/premium-breakup-table"
                                                element={<PremiumBreakup />}
                                            />
                                        </Route>
                                    </Routes>
                                </FNAProvider>
                            </AddClientProvider>
                        </CountryProvider>
                    </GlobalProvider>
                </LocalizationProvider>
            </AppThemeProvider>
        </Router>
    )
}
export default App
