import { SaveOutlined } from '@mui/icons-material'
import { useTheme } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'

export const AgentProfileEditDetails = () => {
    const theme = useTheme()
    const navigate = useNavigate()

    return (
        <Header
            options={{
                text: {
                    title: 'Santosh Vijay Kumar',
                },
                icon: {
                    secondary: <SaveOutlined />,
                },
                iconAction: {
                    primary: () => navigate(-1),
                },
            }}
        />
    )
}
