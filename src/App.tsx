import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'

import {
    Route,
    BrowserRouter as Router,
    Routes,
    createBrowserRouter,
} from 'react-router-dom'
import { AppLayout } from './components'
import { Fna, StepController } from './modules/fna'
import { GoalToIntiatePlaning } from './modules/goals/components'
import { InsuraceWrapper } from './modules/insurance/insurance'
import Login from './modules/login/login'
import ComponentDashboard from './pages/componentDashboard'
import Goals from './pages/goals'
import Home from './pages/home'
import {
    AddClientProvider,
    AppThemeProvider,
    CountryProvider,
    FNAProvider,
    GlobalProvider,
    useAddClientContext,
} from './providers'
import { HomePage } from './modules/Home'

const router = createBrowserRouter([
    {
        path: '/',
        element: <Home />,
    },
    {
        path: '/component-dashboard',
        element: <ComponentDashboard />,
    },
    {
        path: '/login',
        element: <Login />,
    },
    {
        path: '/insurance',
        element: <InsuraceWrapper />,
    },
    {
        path: '/goals',
        element: <Goals />,
    },
    {
        path: '/intiateplaning',
        element: <GoalToIntiatePlaning />,
    },
])

function App() {
    const { setIsAddClientOpen } = useAddClientContext()
    return (
        <AppThemeProvider>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
                <GlobalProvider>
                    <CountryProvider>
                        <Router>
                            <AddClientProvider>
                                <FNAProvider>
                                    <Routes>
                                        <Route path="/" element={<AppLayout />}>
                                            <Route
                                                path="/"
                                                element={<HomePage />}
                                            />

                                            <Route
                                                path="/login"
                                                element={<Login />}
                                            />

                                            <Route
                                                path="/insurance"
                                                element={<InsuraceWrapper />}
                                            />
                                            <Route
                                                path="/:customerId/fna"
                                                element={<Fna />}
                                                // element={<Fna />}
                                            >
                                                <Route
                                                    path=":stepName"
                                                    element={<StepController />}
                                                />
                                            </Route>

                                            <Route
                                                path="/goals"
                                                element={<Goals />}
                                            />
                                            <Route
                                                path="/intiateplaning"
                                                element={
                                                    <GoalToIntiatePlaning />
                                                }
                                            />
                                            <Route
                                                path="/goals"
                                                element={<Goals />}
                                            />
                                        </Route>
                                    </Routes>
                                </FNAProvider>
                            </AddClientProvider>
                        </Router>
                    </CountryProvider>
                </GlobalProvider>
            </LocalizationProvider>
        </AppThemeProvider>
    )
}
export default App
