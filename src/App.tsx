import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { AppLayout } from './components'
import { Fna, StepController } from './modules/fna'
import {
    HealthCoverage,
    HealthInsurance,
    HealthMemberCover,
    HealthMemberStepper,
    InsuranceDisplay,
    ProposalForm,
} from './modules/healthInsurance'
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
import { HealthMemberProvider } from './providers/health/healthMemberProvider'
import { HealthProvider } from './providers/health/healthProvider'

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
                                            <Route element={<HealthProvider />}>
                                                <Route
                                                    path="/:customerId/health-insurance-plan"
                                                    element={
                                                        <HealthInsurance />
                                                    }
                                                />
                                            </Route>
                                            <Route
                                                path="/health-coverage"
                                                element={<HealthCoverage />}
                                            />
                                            <Route
                                                element={
                                                    <HealthMemberProvider />
                                                }
                                            >
                                                <Route
                                                    path="/health-insurance/health-coverage-steps"
                                                    element={
                                                        <HealthMemberStepper />
                                                    }
                                                />
                                            </Route>

                                            <Route
                                                path="/health-insurance/health-coverage-member"
                                                element={<HealthMemberCover />}
                                            />
                                            <Route
                                                path="/health-insurance/health-proposal-form"
                                                element={<ProposalForm />}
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
