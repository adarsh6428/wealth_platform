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

export const CoverageList = ({
    coverageList,
    healthFeaturesPreferencesList,
}: {
    coverageList: string[] | undefined
    healthFeaturesPreferencesList: Nullable<IFeatureList[]>
}) => {
    const [openMenu, setOpenMenu] = useState<'Covered' | 'Not Covered' | ''>(
        'Covered'
    )

    const handleMenuToggle = (value: 'Covered' | 'Not Covered') => {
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
                    onClick={() => handleMenuToggle('Covered')}
                >
                    <Typography variant="h6" className="plan-desc-title">
                        What&apos;s Covered
                    </Typography>
                    <IconButton
                        sx={{
                            p: 0,
                            transform: `rotate(${openMenu === 'Covered' ? '0' : '180deg'})`,
                            transition: '0.3s',
                        }}
                    >
                        <ExpandLess />
                    </IconButton>
                </Stack>
                <Collapse in={openMenu === 'Covered'}>
                    <Stack mt={2} gap={2.5}>
                        {coverageList?.map((feature) => (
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
            <Box>
                <Stack
                    className="collapsible-feature-title"
                    onClick={() => handleMenuToggle('Not Covered')}
                >
                    <Typography variant="h6" className="plan-desc-title">
                        What&apos;s Not Covered
                    </Typography>
                    <IconButton
                        sx={{
                            p: 0,
                            transform: `rotate(${openMenu === 'Not Covered' ? '0' : '180deg'})`,
                            transition: '0.3s',
                        }}
                    >
                        <ExpandLess />
                    </IconButton>
                </Stack>
                <Collapse in={openMenu === 'Not Covered'}>
                    <Stack mt={2} gap={2.5}>
                        {coverageList?.map((coverage) => (
                            <Stack className="plan-details" key={coverage}>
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
                                                    coverage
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
                                                    coverage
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
