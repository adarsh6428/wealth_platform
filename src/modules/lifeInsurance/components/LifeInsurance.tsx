import { ArrowBack, MoreVert } from '@mui/icons-material'
import { Stack } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { LifeOfferOptions } from './LifeOfferOptions'

export const LifeInsuranceHeader = () => {
    const navigate = useNavigate()
    return (
        <Header
            options={{
                text: {
                    title: 'Life Insurance',
                    subtitle: 'Rohan Sharma - 22F - Non Smoking - 20L',
                },
                icon: {
                    primary: <ArrowBack />,
                    secondary: <MoreVert />,
                },
                iconAction: {
                    primary: () => navigate(-1),
                },
            }}
        />
    )
}

export function LifeInsuranceWrapper() {
    return (
        <Stack>
            <LifeInsuranceHeader />
            <LifeOfferOptions />
        </Stack>
    )
}
