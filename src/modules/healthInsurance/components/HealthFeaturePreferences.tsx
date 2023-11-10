import EditNoteIcon from '@mui/icons-material/EditNote'
import {
    Box,
    Button,
    Checkbox,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { HealthFeaturesPreferencesList } from '../health.constants'

export const HealthFeaturePreferences = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { isDesktop } = useViewPort()

    return (
        <Box
            sx={{
                backgroundColor: theme.palette.background.paper,
                marginBottom: isDesktop ? '0' : '80px',
            }}
        >
            <Header
                options={{
                    icon: {
                        secondary: <EditNoteIcon />,
                    },
                    iconAction: {
                        secondary: () => navigate(-1),
                    },
                    text: {
                        title: 'Feature Preferences',
                        subtitle: 'Indemnity Health Coverage',
                    },
                }}
            />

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
                    <Stack sx={{ display: 'flex', flex: 1, gap: 1 }}>
                        <Typography fontSize={16} fontWeight={700}>
                            {feature.title}
                        </Typography>
                        <Typography fontSize={14} fontWeight={400}>
                            {feature.subtitle}
                        </Typography>
                    </Stack>

                    <Checkbox color="info" />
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
                <Button sx={{ flex: 1 }} variant="contained" color="info">
                    Apply Preferences
                </Button>
            </Stack>
        </Box>
    )
}
