import { Check, ExpandLess } from '@mui/icons-material'
import { Box, Collapse, IconButton, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { IFeatureList, Nullable } from 'src/utilities'

export const TopFeatures = ({
    featuresList,
    healthFeaturesPreferencesList,
}: {
    featuresList: string[] | undefined
    healthFeaturesPreferencesList: Nullable<IFeatureList[]>
}) => {
    const [openMenus, setOpenMenus] = useState<boolean>(true)

    const handleMenuToggle = () => {
        setOpenMenus((p) => !p)
    }
    return (
        <>
            <Stack
                className="collapsible-feature-title"
                onClick={() => handleMenuToggle()}
            >
                <Typography variant="h6" className="plan-desc-title">
                    Top Features
                </Typography>
                <IconButton
                    sx={{
                        p: 0,
                        transform: `rotate(${openMenus ? '0' : '180deg'})`,
                        transition: '0.3s',
                    }}
                >
                    <ExpandLess />
                </IconButton>
            </Stack>

            <Collapse in={openMenus}>
                <Stack mt={2} gap={2.5}>
                    {featuresList?.map((feature) => (
                        <Stack className="plan-details" key={feature}>
                            <IconButton className="list-check-item">
                                <Check />
                            </IconButton>
                            <Box flex="1">
                                <Typography
                                    variant="body1"
                                    className="product-feature-subtitle"
                                >
                                    {
                                        healthFeaturesPreferencesList?.find(
                                            (featureItem) =>
                                                featureItem.featureCode ===
                                                feature
                                        )?.featureName
                                    }
                                </Typography>
                                <Typography
                                    variant="body1"
                                    className="product-feature-description"
                                >
                                    {
                                        healthFeaturesPreferencesList?.find(
                                            (featureItem) =>
                                                featureItem.featureCode ===
                                                feature
                                        )?.description
                                    }
                                </Typography>
                            </Box>
                        </Stack>
                    ))}
                </Stack>
            </Collapse>

            {/* // TODO: Additional Features */}
            {/* // TODO: Value Added Services */}
        </>
    )
}
