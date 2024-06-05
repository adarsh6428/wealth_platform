import { Check, ExpandLess } from '@mui/icons-material'
import {
    Box,
    Collapse,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { useState } from 'react'
import { IFeatureList, Nullable } from 'src/utilities'

export const TopFeatures = ({
    featuresList,
    healthFeaturesPreferencesList,
}: {
    featuresList: string[] | undefined
    healthFeaturesPreferencesList: Nullable<IFeatureList[]>
}) => {
    const [openMenu, setOpenMenu] = useState<
        'Top Features' | 'Additional Features' | 'Value Added Services' | ''
    >('Top Features')

    const handleMenuToggle = (
        value: 'Top Features' | 'Additional Features' | 'Value Added Services'
    ) => {
        if (value === openMenu) {
            setOpenMenu('')
        } else {
            setOpenMenu(value)
        }
    }

    return (
        <Stack gap={2}>
            <Box>
                <Stack
                    className="collapsible-feature-title"
                    onClick={() => handleMenuToggle('Top Features')}
                >
                    <Typography variant="h6" className="plan-desc-title">
                        Top Features
                    </Typography>
                    <IconButton
                        sx={{
                            p: 0,
                            transform: `rotate(${openMenu === 'Top Features' ? '0' : '180deg'})`,
                            transition: '0.3s',
                        }}
                    >
                        <ExpandLess />
                    </IconButton>
                </Stack>

                <Collapse in={openMenu === 'Top Features'}>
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
            </Box>
            <Divider />
            {/* // TODO: Integrate the Additional Features */}
            <Box>
                <Stack
                    className="collapsible-feature-title"
                    onClick={() => handleMenuToggle('Additional Features')}
                >
                    <Typography variant="h6" className="plan-desc-title">
                        Additional Features
                    </Typography>
                    <IconButton
                        sx={{
                            p: 0,
                            transform: `rotate(${openMenu === 'Additional Features' ? '0' : '180deg'})`,
                            transition: '0.3s',
                        }}
                    >
                        <ExpandLess />
                    </IconButton>
                </Stack>

                <Collapse in={openMenu === 'Additional Features'}>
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
            </Box>
            <Divider />
            {/* // TODO: Integrate the Value Added services */}
            <Box>
                <Stack
                    className="collapsible-feature-title"
                    onClick={() => handleMenuToggle('Value Added Services')}
                >
                    <Typography variant="h6" className="plan-desc-title">
                        Value Added Services
                    </Typography>
                    <IconButton
                        sx={{
                            p: 0,
                            transform: `rotate(${openMenu === 'Value Added Services' ? '0' : '180deg'})`,
                            transition: '0.3s',
                        }}
                    >
                        <ExpandLess />
                    </IconButton>
                </Stack>

                <Collapse in={openMenu === 'Value Added Services'}>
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
            </Box>
        </Stack>
    )
}
