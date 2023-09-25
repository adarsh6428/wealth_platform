import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/home'
import { AppThemeProvider } from './providers'
import { HomePage } from './modules/Home/home'

const router = createBrowserRouter([
    {
        path: '/',
        element: <Home />,
    },
    {
        path: '/home',
        element: <HomePage />,
    },
])
function App() {
    return (
        <AppThemeProvider>
            <RouterProvider router={router} />
        </AppThemeProvider>
    )
}

export default App
