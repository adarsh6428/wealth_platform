import {
    createBrowserRouter,
    Route,
    BrowserRouter as Router,
    Routes,
} from 'react-router-dom'
import { Layout } from './components/layout'
import { HomePage } from './modules/Home/home'
import { InsuraceWrapper } from './modules/insurance/insurance'
import Login from './modules/login/login'
import ComponentDashboard from './pages/componentDashboard'
import {
    AddClientProvider,
    AppThemeProvider,
    CountryProvider,
    GlobalProvider,
} from './providers'

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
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
                                <Route path="/" element={<Layout />}>
                                    <Route
                                        path="/home"
                                        element={<HomePage />}
                                    />{' '}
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
    )
}

export default App
