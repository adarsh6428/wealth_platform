import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined'
import EditNoteIcon from '@mui/icons-material/EditNote'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import OpenInFullIcon from '@mui/icons-material/OpenInFull'
import SearchIcon from '@mui/icons-material/Search'
import ShareIcon from '@mui/icons-material/Share'
import {
    Box,
    Button,
    Card,
    Container,
    Grid,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'

export const HealthInsuranceOffers = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { isDesktop } = useViewPort()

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
                    <OpenInFullIcon />
                </Box>
            </Stack>

            <Stack
                sx={{
                    gap: 2,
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
                    }}
                >
                    23 offers found!
                </Typography>

                <Stack
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 2,
                    }}
                >
                    <SearchIcon />
                    <ShareIcon />
                </Stack>
            </Stack>

            <Card
                sx={{
                    borderRadius: 4,
                    padding: 1.5,
                    marginTop: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    background: theme.palette.primary.main,
                }}
            >
                <Stack
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        flexDirection: 'row',
                        gap: 2,
                    }}
                >
                    <Box
                        sx={{
                            width: 100,
                            height: 50,
                            background: theme.palette.common.black,
                        }}
                    />

                    <Typography
                        variant="body1"
                        fontSize={16}
                        lineHeight={1.5}
                        fontWeight={700}
                        flex={1}
                    >
                        Family Health Protector
                    </Typography>

                    <MoreVertIcon />
                </Stack>

                <Grid container spacing={1} sx={{ marginTop: 2 }}>
                    <Grid item xs={6}>
                        <Typography
                            fontSize={14}
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: '1',
                                WebkitBoxOrient: 'vertical',
                            }}
                        >
                            Single Private A/C Room
                        </Typography>
                    </Grid>
                    <Grid item xs={6}>
                        <Typography
                            fontSize={14}
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: '1',
                                WebkitBoxOrient: 'vertical',
                            }}
                        >
                            10% Co-Pay
                        </Typography>
                    </Grid>
                    <Grid item xs={6}>
                        <Typography
                            fontSize={14}
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: '1',
                                WebkitBoxOrient: 'vertical',
                            }}
                        >
                            3Y Waiting Period
                        </Typography>
                    </Grid>
                    <Grid item xs={6}>
                        <Typography
                            fontSize={14}
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: '1',
                                WebkitBoxOrient: 'vertical',
                            }}
                        >
                            25% No Claim Bonus
                        </Typography>
                    </Grid>
                </Grid>

                <Stack
                    sx={{
                        display: 'flex',
                        gap: 2,
                        marginTop: 3,
                    }}
                >
                    <Button
                        variant="contained"
                        color="info"
                        sx={{
                            borderRadius: 2,
                        }}
                    >
                        Sum Assured - 5L
                    </Button>
                    <Button
                        variant="outlined"
                        color="info"
                        sx={{
                            borderRadius: 2,
                        }}
                    >
                        <Stack
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                flexDirection: 'coloum',
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: 14,
                                }}
                            >
                                ₹6,550 / M
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: 11,
                                }}
                            >
                                ₹12,400 / Y
                            </Typography>
                        </Stack>
                    </Button>
                </Stack>
            </Card>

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
                >
                    Reset Filters
                </Button>
                <Button sx={{ flex: 1 }} variant="contained" color="info">
                    Next Step
                </Button>
            </Stack>
        </Container>
    )
}
