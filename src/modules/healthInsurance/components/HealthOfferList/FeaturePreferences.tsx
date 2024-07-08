import { Close } from '@mui/icons-material'
import {
    Box,
    Button,
    Checkbox,
    Dialog,
    DialogTitle,
    FormControlLabel,
    IconButton,
    Paper,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { IFeatureList, Nullable } from 'src/utilities'
import { insuranceTypeValue } from '../../health.constants'

interface IHealthFeaturePreferences {
    isDialogOpen: boolean
    onCloseDialog: () => void
    selectedFeatures: Nullable<string[]>
    handleFeaturePreferenceChange: (title: string) => void
    healthFeaturesPreferencesList: Nullable<IFeatureList[]>
}

export const HealthFeaturePreferences = ({
    isDialogOpen,
    onCloseDialog,
    selectedFeatures,
    handleFeaturePreferenceChange,
    healthFeaturesPreferencesList,
}: IHealthFeaturePreferences) => {
    const { insuranceType } = useParams()
    const { isMobile, isDesktop } = useViewPort()

    return (
        <Dialog
            fullWidth
            PaperComponent={Paper}
            maxWidth="md"
            fullScreen={isMobile}
            open={isDialogOpen}
            onClose={onCloseDialog}
            sx={{
                '& .MuiDialog-paper': {
                    margin: '0',
                    height: '100%',
                    maxHeight: '100%',
                },
                paddingBottom: isDesktop ? '0' : '72px',
            }}
        >
            <FeaturePreferencesStyle>
                <DialogTitle component={Stack} className="dialog-title">
                    <Stack flex={1}>
                        <Typography variant="h6" className="text-content">
                            {`${insuranceTypeValue[insuranceType as 'ACC' | 'INDM' | 'CI']} Features Preferences`}
                        </Typography>
                        <Typography variant="body2" className="text-content">
                            Health Coverage
                        </Typography>
                    </Stack>

                    <IconButton onClick={() => onCloseDialog()}>
                        <Close />
                    </IconButton>
                </DialogTitle>

                {healthFeaturesPreferencesList?.map((feature) => (
                    <Stack className="label-content" key={feature.featureCode}>
                        <label
                            htmlFor={`checkbox-${feature.featureName}`}
                            style={{ flex: 1 }}
                        >
                            <Stack gap={0.5}>
                                <Typography variant="h6">
                                    {feature.featureName}
                                </Typography>
                                <Typography variant="body2">
                                    {feature.description}
                                </Typography>
                            </Stack>
                        </label>
                        <FormControlLabel
                            control={
                                <Checkbox
                                    id={`checkbox-${feature.featureName}`}
                                    color="secondary"
                                    checked={selectedFeatures?.includes(
                                        feature.featureCode
                                    )}
                                />
                            }
                            sx={{
                                '& .MuiButtonBase-root': {
                                    color: 'common.white',
                                },
                            }}
                            label=""
                            labelPlacement="start"
                            onChange={() =>
                                handleFeaturePreferenceChange(
                                    feature.featureCode
                                )
                            }
                        />
                    </Stack>
                ))}

                <Stack className="footer-container">
                    <Button
                        color="info"
                        variant="contained"
                        onClick={onCloseDialog}
                    >
                        Apply Preferences
                    </Button>
                </Stack>
            </FeaturePreferencesStyle>
        </Dialog>
    )
}

export const FeaturePreferencesStyle = styled(Box)(({ theme }) => ({
    '.dialog-title': {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing(2),
        justifyContent: 'flex-end',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        padding: theme.spacing(1),
        backgroundColor: theme.palette.common.black,
        border: 0,
    },
    '.label-content': {
        alignItems: 'flex-start',
        flexDirection: 'row',
        padding: theme.spacing(2.5),
    },
    '.footer-container': {
        gap: theme.spacing(1.5),
        bottom: 0,
        left: 0,
        right: 0,
        padding: theme.spacing(2),
        alignItems: 'center',
        flexDirection: 'row',
        backgroundColor: theme.palette.common.black,
        marginTop: 0,
        justifyContent: 'center',
        position: 'fixed',
        [theme.breakpoints.up('md')]: {
            backgroundColor: 'none',
            marginTop: theme.spacing(2),
            justifyContent: 'flex-end',
            position: 'relative',
        },
        '& button': {
            flex: 1,
            [theme.breakpoints.up('md')]: {
                flex: 'none',
            },
        },
    },
}))
