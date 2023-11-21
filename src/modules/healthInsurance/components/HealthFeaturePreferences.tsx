import { Close } from '@mui/icons-material'
import {
    Button,
    Checkbox,
    Dialog,
    DialogTitle,
    FormControlLabel,
    IconButton,
    Paper,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useViewPort } from 'src/hooks'
import { useHealthContext } from 'src/providers/health'
import { HealthFeaturesPreferencesList } from '../health.constants'

interface HealthFeaturePreferencesProps {
    onCloseDialog: () => void
}

export const HealthFeaturePreferences: React.FC<
    HealthFeaturePreferencesProps
> = ({ onCloseDialog }) => {
    const theme = useTheme()
    const { isMobile, isDesktop } = useViewPort()

    const { selectedFeatures, handleCheckboxChange } = useHealthContext()

    return (
        <Dialog
            fullWidth
            PaperComponent={Paper}
            maxWidth="md"
            fullScreen={isMobile}
            open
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
            <DialogTitle
                component={Stack}
                direction="row"
                alignItems="center"
                gap={2}
                justifyContent="flex-end"
                position="sticky"
                top={0}
                zIndex={100}
                sx={{
                    p: 1,
                    backgroundColor: theme.palette.common.black,
                }}
                border={0}
            >
                <Stack flex={1}>
                    <Typography variant="h6" className="text-content">
                        Features Preferences
                    </Typography>
                    <Typography variant="body2" className="text-content">
                        Indemnity Health Coverage
                    </Typography>
                </Stack>

                <IconButton onClick={() => onCloseDialog()}>
                    <Close />
                </IconButton>
            </DialogTitle>

            {HealthFeaturesPreferencesList.map((feature) => (
                <Stack
                    sx={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        flexDirection: 'row',
                        padding: '20px',
                    }}
                    key={feature.id}
                >
                    <label
                        htmlFor={`checkbox-${feature.title}`}
                        style={{ flex: '1' }}
                    >
                        <Stack sx={{ display: 'flex', gap: 1 }}>
                            <Typography fontSize={16} fontWeight={700}>
                                {feature.title}
                            </Typography>
                            <Typography fontSize={14} fontWeight={400}>
                                {feature.subtitle}
                            </Typography>
                        </Stack>
                    </label>

                    <FormControlLabel
                        control={
                            <Checkbox
                                id={`checkbox-${feature.title}`}
                                color="secondary"
                                checked={selectedFeatures.includes(
                                    feature.title
                                )}
                            />
                        }
                        sx={{
                            '& .MuiButtonBase-root': { color: '#FFF' },
                            marginRight: 0,
                        }}
                        label=""
                        labelPlacement="start"
                        onChange={() => handleCheckboxChange(feature.title)}
                    />
                </Stack>
            ))}

            <Stack
                sx={{
                    gap: 1.5,
                    position: isDesktop ? 'relative' : 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    backgroundColor: isDesktop ? '' : '#000',
                    padding: 2,
                    justifyContent: isDesktop ? 'flex-end' : 'center',
                    marginTop: isDesktop ? 2 : 0,
                    alignItems: 'center',
                    flexDirection: 'row',
                }}
            >
                <Button
                    sx={{
                        flex: isDesktop ? 'none' : '1',
                    }}
                    variant="contained"
                    color="info"
                    onClick={onCloseDialog}
                >
                    Apply Preferences
                </Button>
            </Stack>
        </Dialog>
        // <Box
        //     sx={{
        //         backgroundColor: theme.palette.background.paper,
        //         marginBottom: isDesktop ? '0' : '80px',
        //     }}
        // >
        //     <Header
        //         options={{
        //             icon: {
        //                 secondary: <EditNoteIcon />,
        //             },
        //             iconAction: {
        //                 secondary: () => navigate(-1),
        //             },
        //             text: {
        //                 title: 'Feature Preferences',
        //                 subtitle: 'Indemnity Health Coverage',
        //             },
        //         }}
        //     />

        //     {HealthFeaturesPreferencesList.map((feature) => (
        //         <Stack
        //             sx={{
        //                 display: 'flex',
        //                 alignItems: 'flex-start',
        //                 flexDirection: 'row',
        //                 padding: '20px',
        //             }}
        //             key={feature.id}
        //         >
        //             <Stack sx={{ display: 'flex', flex: 1, gap: 1 }}>
        //                 <Typography fontSize={16} fontWeight={700}>
        //                     {feature.title}
        //                 </Typography>
        //                 <Typography fontSize={14} fontWeight={400}>
        //                     {feature.subtitle}
        //                 </Typography>
        //             </Stack>

        //             <Checkbox color="info" />
        //         </Stack>
        //     ))}

        //     <Stack
        //         sx={{
        //             gap: 1.5,
        //             position: isDesktop ? 'relative' : 'fixed',
        //             bottom: 0,
        //             left: 0,
        //             right: 0,
        //             backgroundColor: isDesktop ? '' : '#000',
        //             padding: 2,
        //             justifyContent: isDesktop ? 'flex-end' : 'center',
        //             marginTop: isDesktop ? 2 : 0,
        //             alignItems: 'center',
        //             flexDirection: 'row',
        //         }}
        //     >
        //         <Button sx={{ flex: 1 }} variant="contained" color="info">
        //             Apply Preferences
        //         </Button>
        //     </Stack>
        // </Box>
    )
}
