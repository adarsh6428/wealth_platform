import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/home'
import { AppThemeProvider } from './providers'

const router = createBrowserRouter([
    {
        path: '/',
        element: <Home />,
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
