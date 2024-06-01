import { Stack, Typography, useTheme } from '@mui/material'

export const CoverageList = ({
    coverageList,
}: {
    coverageList: string[] | undefined
}) => {
    const theme = useTheme()
    // const [openMenus, setOpenMenus] = useState<boolean>(true)

    // const handleMenuToggle = () => {
    //     setOpenMenus((p) => !p)
    // }

    return (
        <>
            <Stack className="collapsible-feature-title">
                <Typography variant="h6" className="plan-desc-title">
                    What&apos;s Covered
                </Typography>
            </Stack>

            {/* 
            // TODO: Fix the coverage listing, to add Collapse
            {healthOfferPlan?.ProductFeatures.map((item) => (
                <Stack className="plan-details" key={item.FeatureID}>
                    <IconButton className="list-check-item">
                        <Check
                            sx={{
                                fontSize: '16px',
                            }}
                        />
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
            ))} */}
            <Stack className="collapsible-feature-title">
                <Typography variant="h6" className="plan-desc-title">
                    What&apos;s Not Covered
                </Typography>
            </Stack>

            {/*
            // TODO: Fix the coverage listing, to add Collapse
            {healthOfferPlan?.ProductFeatures.map((item) => (
                <Stack
                    className="plan-details"
                    key={item.FeatureID}
                >
                    <IconButton className="list-check-item">
                        <Close  />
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
            ))}
            */}
        </>
    )
}
