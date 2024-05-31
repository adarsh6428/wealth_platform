import { Check, ExpandLess, ExpandMore } from '@mui/icons-material'
import {
    Box,
    Collapse,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'

export const TopFeatures = ({
    openMenus,
    handleMenuToggle,
    healthOfferPlan,
}: {
    openMenus: boolean
    handleMenuToggle: () => void
    healthOfferPlan: {
        // TODO: interface to be updated
        ProductName: string
        coPay: string
        waitingPeriod: string
        ProductFeatures: {
            FeatureID: string
            FeaturesName: string
            Description: string
        }[]
        modalPrem: number
    }
}) => {
    const theme = useTheme()
    return (
        <>
            <Stack className="collapsible-feature-title">
                <Typography
                    variant="h6"
                    className="plan-desc-title"
                    gutterBottom
                >
                    Top Features
                </Typography>
                <IconButton onClick={() => handleMenuToggle()}>
                    {openMenus ? <ExpandLess /> : <ExpandMore />}
                </IconButton>
            </Stack>

            {healthOfferPlan?.ProductFeatures.map((item) => (
                <Collapse
                    className="collapse-item"
                    key={item.FeatureID}
                    in={openMenus}
                >
                    <Stack className="plan-details">
                        <IconButton className="customIconButton">
                            <Check className="collapse-item" />
                        </IconButton>
                        <Box flex="1">
                            <Typography className="product-feature-subtitle">
                                {item.FeaturesName}
                            </Typography>
                            <Typography className="product-feature-description">
                                {item.Description}
                            </Typography>
                        </Box>
                    </Stack>
                </Collapse>
            ))}
        </>
    )
}
