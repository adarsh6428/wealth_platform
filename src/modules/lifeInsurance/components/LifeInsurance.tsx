import { ArrowBack, MoreVert } from '@mui/icons-material'
import { Stack } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useCustomerContext } from 'src/providers'
import { getDifferenceInYearsFromNow } from 'src/utilities'
import { LifeOfferOptions } from './LifeOfferOptions'

export const LifeInsuranceHeader = () => {
    const navigate = useNavigate()
    const { customerData } = useCustomerContext()
    const headerSubTitle = `${customerData?.fullName} - ${getDifferenceInYearsFromNow(customerData?.dob ?? '')}${customerData?.gender.toUpperCase()} - ${customerData?.smokingStatus ? 'Smoker' : 'Non Smoker'} - 20L`
    return (
        <Header
            options={{
                text: {
                    title: 'Life Insurance',
                    subtitle: headerSubTitle,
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
