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

export const CoverageList = ({
    coveredFeatureList,
    notCoveredFeatureList,
}: {
    coveredFeatureList: Nullable<IFeaturestoDisplay[]>
    notCoveredFeatureList: Nullable<IFeaturestoDisplay[]>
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
            {(coveredFeatureList?.length ?? 0) > 0 && (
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
                            {coveredFeatureList?.map((coverFeat) => (
                                <Stack
                                    className="plan-details"
                                    key={coverFeat.FeaturesName}
                                >
                                    <IconButton className="list-check-item">
                                        <Check />
                                    </IconButton>
                                    <Box flex="1">
                                        <Typography
                                            variant="body1"
                                            className="product-feature-subtitle"
                                        >
                                            {decodeUnicode(
                                                coverFeat.FeaturesName
                                            )}
                                        </Typography>
                                        <Typography
                                            variant="body1"
                                            className="product-feature-description"
                                        >
                                            {decodeUnicode(
                                                coverFeat.Description
                                            )}
                                        </Typography>
                                    </Box>
                                </Stack>
                            ))}
                        </Stack>
                    </Collapse>
                </Box>
            )}
            {(notCoveredFeatureList?.length ?? 0) > 0 && (
                <>
                    <Divider />
                    <Box>
                        <Stack
                            className="collapsible-feature-title"
                            onClick={() => handleMenuToggle('Not Covered')}
                        >
                            <Typography
                                variant="h6"
                                className="plan-desc-title"
                            >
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
                                {notCoveredFeatureList?.map((notCoverFeat) => (
                                    <Stack
                                        className="plan-details"
                                        key={notCoverFeat.FeaturesName}
                                    >
                                        <IconButton className="list-check-item">
                                            <Check />
                                        </IconButton>
                                        <Box flex="1">
                                            <Typography
                                                variant="body1"
                                                className="product-feature-subtitle"
                                            >
                                                {decodeUnicode(
                                                    notCoverFeat.FeaturesName
                                                )}
                                            </Typography>
                                            <Typography
                                                variant="body1"
                                                className="product-feature-description"
                                            >
                                                {decodeUnicode(
                                                    notCoverFeat.Description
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
