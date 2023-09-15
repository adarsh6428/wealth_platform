import { Provider as ReduxProvider } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/home'
import { AppThemeProvider } from './providers'
import { reduxStore } from './redux'
const router = createBrowserRouter([
    {
        path: '/',
        element: <Home />,
    },
])
function App() {
    return (
        <>
            <ReduxProvider store={reduxStore}>
                <AppThemeProvider>
                    <RouterProvider router={router} />
                </AppThemeProvider>
            </ReduxProvider>
        </>
    )
}

export default App
