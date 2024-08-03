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
import { IFeaturestoDisplay, Nullable, decodeUnicode } from 'src/utilities'

interface ITopFeatures {
    topFeaturesList: Nullable<IFeaturestoDisplay[]>
    additionalFeaturesList: Nullable<IFeaturestoDisplay[]>
    valueAddedFeaturesList: Nullable<IFeaturestoDisplay[]>
}

export const TopFeatures = ({
    topFeaturesList,
    additionalFeaturesList,
    valueAddedFeaturesList,
}: ITopFeatures) => {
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
            {(topFeaturesList?.length ?? 0) > 0 && (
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
                            aria-label="Expand Top Features"
                        >
                            <ExpandLess />
                        </IconButton>
                    </Stack>

                    <Collapse in={openMenu === 'Top Features'}>
                        <Stack mt={2} gap={2.5}>
                            {topFeaturesList?.map((topfeat) => (
                                <Stack
                                    className="plan-details"
                                    key={topfeat.FeaturesName}
                                >
                                    <IconButton
                                        className="list-check-item"
                                        aria-label={topfeat.FeaturesName}
                                    >
                                        <Check />
                                    </IconButton>
                                    <Box flex="1">
                                        <Typography
                                            variant="body1"
                                            className="product-feature-subtitle"
                                        >
                                            {decodeUnicode(
                                                topfeat.FeaturesName
                                            )}
                                        </Typography>
                                        <Typography
                                            variant="body1"
                                            className="product-feature-description"
                                        >
                                            {decodeUnicode(topfeat.Description)}
                                        </Typography>
                                    </Box>
                                </Stack>
                            ))}
                        </Stack>
                    </Collapse>
                </Box>
            )}
            {(additionalFeaturesList?.length ?? 0) > 0 && (
                <>
                    <Divider />
                    <Box>
                        <Stack
                            className="collapsible-feature-title"
                            onClick={() =>
                                handleMenuToggle('Additional Features')
                            }
                        >
                            <Typography
                                variant="h6"
                                className="plan-desc-title"
                            >
                                Additional Features
                            </Typography>
                            <IconButton
                                sx={{
                                    p: 0,
                                    transform: `rotate(${openMenu === 'Additional Features' ? '0' : '180deg'})`,
                                    transition: '0.3s',
                                }}
                                aria-label="Expand Additional Features"
                            >
                                <ExpandLess />
                            </IconButton>
                        </Stack>

                        <Collapse in={openMenu === 'Additional Features'}>
                            <Stack mt={2} gap={2.5}>
                                {additionalFeaturesList?.map((addFeat) => (
                                    <Stack
                                        className="plan-details"
                                        key={addFeat.FeaturesName}
                                    >
                                        <IconButton
                                            className="list-check-item"
                                            aria-label={addFeat.FeaturesName}
                                        >
                                            <Check />
                                        </IconButton>
                                        <Box flex="1">
                                            <Typography
                                                variant="body1"
                                                className="product-feature-subtitle"
                                            >
                                                {decodeUnicode(
                                                    addFeat?.FeaturesName
                                                )}
                                            </Typography>
                                            <Typography
                                                variant="body1"
                                                className="product-feature-description"
                                            >
                                                {decodeUnicode(
                                                    addFeat?.Description
                                                )}
                                            </Typography>
                                        </Box>
                                    </Stack>
                                ))}
                            </Stack>
                        </Collapse>
                    </Box>
                </>
            )}
            {(valueAddedFeaturesList?.length ?? 0) > 0 && (
                <>
                    <Divider />
                    <Box>
                        <Stack
                            className="collapsible-feature-title"
                            onClick={() =>
                                handleMenuToggle('Value Added Services')
                            }
                        >
                            <Typography
                                variant="h6"
                                className="plan-desc-title"
                            >
                                Value Added Services
                            </Typography>
                            <IconButton
                                sx={{
                                    p: 0,
                                    transform: `rotate(${openMenu === 'Value Added Services' ? '0' : '180deg'})`,
                                    transition: '0.3s',
                                }}
                                aria-label="Expand Value Added Services"
                            >
                                <ExpandLess />
                            </IconButton>
                        </Stack>

                        <Collapse in={openMenu === 'Value Added Services'}>
                            <Stack mt={2} gap={2.5}>
                                {valueAddedFeaturesList?.map((valueFeat) => (
                                    <Stack
                                        className="plan-details"
                                        key={valueFeat.FeaturesName}
                                    >
                                        <IconButton
                                            className="list-check-item"
                                            aria-label={valueFeat.FeaturesName}
                                        >
                                            <Check />
                                        </IconButton>
                                        <Box flex="1">
                                            <Typography
                                                variant="body1"
                                                className="product-feature-subtitle"
                                            >
                                                {decodeUnicode(
                                                    valueFeat.FeaturesName
                                                )}
                                            </Typography>
                                            <Typography
                                                variant="body1"
                                                className="product-feature-description"
                                            >
                                                {decodeUnicode(
                                                    valueFeat.Description
                                                )}
                                            </Typography>
                                        </Box>
                                    </Stack>
                                ))}
                            </Stack>
                        </Collapse>
                    </Box>
                </>
            )}
        </Stack>
    )
}
