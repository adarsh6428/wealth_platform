import { Close } from '@mui/icons-material'
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined'
import EditNoteIcon from '@mui/icons-material/EditNote'
import OpenInFullIcon from '@mui/icons-material/OpenInFull'
import SearchIcon from '@mui/icons-material/Search'
import ShareIcon from '@mui/icons-material/Share'
import {
    Box,
    Button,
    Collapse,
    Container,
    Divider,
    Drawer,
    FormControlLabel,
    IconButton,
    InputAdornment,
    Radio,
    RadioGroup,
    Stack,
    TextField,
    Typography,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { HealthOffers } from '../health.constants'
import { HealthFeaturePreferences } from './HealthFeaturePreferences'
import { HealthOffersList } from './HealthOffersList'

export const HealthInsuranceOffers = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { isDesktop } = useViewPort()

    const [isSearchExpanded, setIsSearchExpanded] = useState(false)
    const [isSortDialogOpen, setIsSortDialogOpen] = useState(false)
    const [isFeaturePreferenceDialogOpen, setIsFeaturePreferenceDialogOpen] =
        useState(false)

    const handleSearchIconClick = () => {
        setIsSearchExpanded(!isSearchExpanded)
    }

    const handleSortDialog = () => {
        setIsSortDialogOpen(!isSortDialogOpen)
    }

    const handleDialogFeaturePreferences = (setting: boolean) => {
        setIsFeaturePreferenceDialogOpen(setting)
    }

    return (
        <Container sx={{ backgroundColor: theme.palette.background.default }}>
            <Header
                options={{
                    icon: {
                        secondary: <EditNoteIcon />,
                    },
                    iconAction: {
                        secondary: () => navigate(-1),
                    },
                    text: {
                        title: 'Indemnity Health Coverage',
                        subtitle: '7 members',
                    },
                }}
            />

            <Stack
                sx={{
                    p: 2,
                    gap: 2,
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    borderRadius: 3.51,
                    background: theme.palette.primary.main,
                }}
            >
                <Box>
                    <CategoryOutlinedIcon
                        sx={{
                            width: 24,
                            height: 24,
                            objectFit: 'cover',
                            objectPosition: 'center',
                        }}
                    />
                </Box>

                <Stack
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        flex: 1,
                    }}
                >
                    <Typography variant="body1" fontWeight="bold" fontSize={16}>
                        Feature Preferences
                    </Typography>
                    <Typography variant="body2" fontSize={11}>
                        0 Selected
                    </Typography>
                </Stack>

                <Box>
                    <OpenInFullIcon
                        onClick={() => handleDialogFeaturePreferences(true)}
                    />
                </Box>
            </Stack>

            <Stack
                sx={{
                    marginTop: 3,
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                <Typography
                    variant="body1"
                    sx={{
                        fontSize: '24',
                        fontWeight: 700,
                        lineHeight: 1.5,
                        flex: 1,
                    }}
                >
                    {HealthOffers.length} offers found!
                </Typography>

                <IconButton
                    type="button"
                    sx={{ p: '10px' }}
                    onClick={handleSearchIconClick}
                >
                    <SearchIcon />
                </IconButton>
                <IconButton type="button" sx={{ p: '10px' }}>
                    <ShareIcon />
                </IconButton>
            </Stack>

            <Collapse in={isSearchExpanded}>
                <Stack>
                    <TextField
                        sx={{
                            '& .MuiInputBase-root': {
                                backgroundColor: '#006681',
                                color: theme.palette.common.white,
                            },
                        }}
                        variant="outlined"
                        color="info"
                        label="Search"
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <SearchIcon color="secondary" />
                                </InputAdornment>
                            ),
                        }}
                    />
                </Stack>
            </Collapse>

            <HealthOffersList />

            {/* Filter Buttons */}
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
                        flex: 1,
                        fontSize: 14,
                    }}
                    variant="text"
                    color="secondary"
                    href="/health-insurance-filters"
                >
                    Filters
                </Button>
                <Button
                    sx={{ flex: 1 }}
                    variant="contained"
                    color="info"
                    onClick={handleSortDialog}
                >
                    Sort
                </Button>
            </Stack>

            <Drawer
                open={isSortDialogOpen}
                onClose={handleSortDialog}
                anchor="bottom"
                PaperProps={{
                    style: {
                        borderRadius: '20px',
                        padding: '12px',
                        margin: '16px',
                        background: '#006681',
                    },
                }}
            >
                <Stack
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 2,
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    <Typography
                        variant="h4"
                        sx={{ flex: 1, fontWeight: '700' }}
                    >
                        Sort By
                    </Typography>
                    <IconButton onClick={handleSortDialog} type="button">
                        <Close />
                    </IconButton>
                </Stack>

                <RadioGroup name="sort-group">
                    <FormControlLabel
                        value="Sum Assured - High to Low"
                        control={<Radio color="info" />}
                        sx={{ padding: '8px 0' }}
                        label="Sum Assured - High to Low"
                    />

                    <Divider />

                    <FormControlLabel
                        value="Premium - Low to High"
                        control={<Radio color="info" />}
                        label="Premium - Low to High"
                    />
                </RadioGroup>
            </Drawer>

            {isFeaturePreferenceDialogOpen && (
                <HealthFeaturePreferences
                    onCloseDialog={() => handleDialogFeaturePreferences(false)}
                />
            )}
        </Container>
    )
}
