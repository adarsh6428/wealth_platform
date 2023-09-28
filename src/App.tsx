import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'

import {
    createBrowserRouter,
    Route,
    BrowserRouter as Router,
    Routes,
} from 'react-router-dom'
import { AppLayout } from './components'
import { InsuraceWrapper } from './modules/insurance/insurance'
import Login from './modules/login/login'
import ComponentDashboard from './pages/componentDashboard'
import Home from './pages/home'
import {
    AddClientProvider,
    AppThemeProvider,
    CountryProvider,
    GlobalProvider,
} from './providers'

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
])
function App() {
    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
            <AppThemeProvider>
                <GlobalProvider>
                    <CountryProvider>
                        <Router>
                            <AddClientProvider>
                                <Routes>
                                    <Route path="/" element={<AppLayout />}>
                                        <Route
                                            path="/login"
                                            element={<Login />}
                                        />
                                        {/* <Route
                                            path="/"
                                            element={<HomePage />}
                                        /> */}
                                        <Route
                                            path="/insurance"
                                            element={<InsuraceWrapper />}
                                        />
                                        <Route
                                            path="/component-dashboard"
                                            element={<ComponentDashboard />}
                                        />
                                    </Route>
                                </Routes>
                            </AddClientProvider>
                        </Router>
                    </CountryProvider>
                </GlobalProvider>
            </AppThemeProvider>
        </LocalizationProvider>
    )
}

export default App
