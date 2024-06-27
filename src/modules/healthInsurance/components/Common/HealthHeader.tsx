import { useNavigate, useParams } from 'react-router-dom'
import { Header } from 'src/components'
import { useCustomerContext } from 'src/providers'
import { calculateAge } from 'src/utilities'
import { insuranceTypeValue } from '../../health.constants'

export const HealthHeader = ({
    customTitle,
    customSubTitle,
    secondary,
    secondaryAction,
}: {
    customTitle?: string
    customSubTitle?: string
    secondary?: React.ReactNode
    secondaryAction?: () => void
}) => {
    const navigate = useNavigate()
    const { insuranceType } = useParams()

    const insuranceText =
        insuranceTypeValue[insuranceType as 'ACC' | 'INDM' | 'CI']
    const { customerData } = useCustomerContext()

    const customSubHeaderText = `${customerData?.firstName ?? ''} ${customerData?.lastName ?? ''} - ${
        calculateAge(customerData?.dob ?? '') ?? ''
    }${customerData?.gender.split('')[0].toUpperCase() ?? ''} - ${customerData?.customerAddresses.find((item) => item.addressType === 'Permanent')?.cityName ?? ''}`

    return (
        <Header
            options={{
                text: {
                    title: customTitle ?? `${insuranceText} Health Coverage`,
                    subtitle: customSubTitle ?? customSubHeaderText,
                },
                icon: {
                    secondary,
                },
                iconAction: {
                    primary: () => navigate(-1),
                    secondary: secondaryAction,
                },
            }}
        />
    )
}
