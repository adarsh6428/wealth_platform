import { useNavigate, useParams } from 'react-router-dom'
import { Header } from 'src/components'
import { useCustomerContext } from 'src/providers'
import { insuranceTypeValue } from '../../health.constants'

interface IHealthHeader {
    customTitle?: string
    customSubTitle?: string
    secondary?: React.ReactNode
    secondaryAction?: () => void
}

export const HealthHeader = ({
    customTitle,
    customSubTitle,
    secondary,
    secondaryAction,
}: IHealthHeader) => {
    const navigate = useNavigate()
    const { insuranceType } = useParams()

    const insuranceText =
        insuranceTypeValue[insuranceType as 'ACC' | 'INDM' | 'CI']
    const { customerData, userAge } = useCustomerContext()

    const customSubHeaderText = `${customerData?.firstName ?? ''} ${customerData?.lastName ?? ''} - ${userAge}${customerData?.gender.split('')[0].toUpperCase() ?? ''} - ${customerData?.customerAddresses.find((item) => item.addressType === 'Permanent')?.cityName ?? ''}`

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
