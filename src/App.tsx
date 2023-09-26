import {
    createBrowserRouter,
    Route,
    BrowserRouter as Router,
    Routes,
} from 'react-router-dom'
import { HomePage } from './modules/Home/home'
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
        <AppThemeProvider>
            <GlobalProvider>
                <CountryProvider>
                    <Router>
                        <AddClientProvider>
                            <Routes>
                                <Route path="/login" element={<Login />} />
                                <Route path="/" element={<Home />} />
                                <Route path="/home" element={<HomePage />} />
                                <Route
                                    path="/insurance"
                                    element={<InsuraceWrapper />}
                                />
                                <Route
                                    path="/component-dashboard"
                                    element={<ComponentDashboard />}
                                />
                            </Routes>
                        </AddClientProvider>
                    </Router>
                </CountryProvider>
            </GlobalProvider>
        </AppThemeProvider>
    )
}

export default App
