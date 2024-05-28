import {
    ArrowBack,
    ArrowDropDownOutlined,
    ArrowForward,
    Close,
    InfoOutlined,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Container,
    Dialog,
    Divider,
    IconButton,
    LinearProgress,
    Menu,
    MenuItem,
    Slider,
    Stack,
    Typography,
    linearProgressClasses,
    styled,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { BeltStars } from './BeltStars'

type TBeltName = 'white' | 'black' | 'green' | 'yellow'

export const AgentProfilePerformanceTier = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const [anchorProspectEl, setAnchorProspectEl] =
        useState<null | HTMLElement>(null)
    const handleProspectMeunClick = (
        event: React.MouseEvent<HTMLButtonElement>
    ) => {
        setAnchorProspectEl(event.currentTarget)
    }
    const prospectMenuOpen = Boolean(anchorProspectEl)
    const [contentShow, setContentShow] = useState<boolean>(false)
    const [currentMenuItem, setCurrentMenuItem] = useState<TBeltName>('white')
    const handleProspectMenuClose = () => {
        setAnchorProspectEl(null)
    }
    const handleProspectMenuSelect = (
        val: 'white' | 'black' | 'green' | 'yellow'
    ) => {
        setCurrentMenuItem(val)
        handleProspectMenuClose()
    }
    const Pparameter = [
        {
            parameterName: 'Sales',
        },
        {
            parameterName: 'Training',
        },
        {
            parameterName: 'Ticket Size',
        },
        {
            parameterName: 'Client’s Rating',
        },
        {
            parameterName: 'Persistency',
        },
    ]
    const marks = [
        {
            value: 20,
            label: 'White',
        },
        {
            value: 40,
            label: 'Green',
        },
        {
            value: 60,
            label: 'Yellow',
        },
        {
            value: 80,
            label: 'Black',
        },
    ]

    function valuetext(value: number) {
        return `${value}°C`
    }

    const handleContentShow = () => {
        setContentShow((contentShow) => !contentShow)
    }
    const beltNameMap: Record<TBeltName, string> = {
        white: 'White Belt',
        black: 'Black Belt',
        green: 'Green Belt',
        yellow: 'Yellow Belt',
    }
    const beltName = beltNameMap[currentMenuItem]
    return (
        <AgentProfilePerformanceTierStyles>
            <Header
                options={{
                    text: {
                        title: 'Sales Performance',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            <Card sx={{ px: '14px', py: '10px' }}>
                <Stack flexDirection="row" justifyContent="space-between">
                    <ArrowBack className="back-next-arrow" />
                    <Typography variant="body1">September 2023</Typography>
                    <ArrowForward className="back-next-arrow" />
                </Stack>
            </Card>

            <Container>
                <Stack>
                    <Stack className="content-between">
                        <Typography variant="h5">
                            Performance Ranking
                        </Typography>
                    </Stack>
                    <Stack flexDirection="row" sx={{ pt: 2 }}>
                        <Box
                            component="img"
                            src="/assets/images/cone-left.svg"
                        />
                        <Card
                            sx={{
                                flex: 1,
                                minHeight: 140,
                                display: 'flex',
                                p: 2,
                                borderRadius: 3,
                                justifyContent: 'space-between',
                            }}
                        >
                            <Stack justifyContent="space-between">
                                <Stack gap={0.5}>
                                    <Box
                                        sx={{ width: '24px', height: '24px' }}
                                        component="img"
                                        src="/assets/images/editor_choice.svg"
                                    />
                                    <Typography variant="h4" color="yellow">
                                        Yellow Belt
                                    </Typography>
                                </Stack>
                                <Typography
                                    variant="caption"
                                    sx={{ opacity: 0.5 }}
                                >
                                    Since 1-May-24
                                </Typography>
                            </Stack>
                            <BeltStars />
                        </Card>
                        <Box
                            component="img"
                            src="/assets/images/cone-right.svg"
                        />
                    </Stack>
                </Stack>
                <Box sx={{ px: 2, pt: 2 }}>
                    <Slider
                        aria-label="Custom marks"
                        defaultValue={20}
                        // eslint-disable-next-line react/jsx-no-bind
                        getAriaValueText={valuetext}
                        step={10}
                        valueLabelDisplay="auto"
                        marks={marks}
                        sx={{}}
                    />
                </Box>
                <Stack className="content-between">
                    <Typography variant="h5">Performance Parameters</Typography>
                </Stack>
                {Pparameter.map((item, index) => (
                    <Box key={item?.parameterName}>
                        <Stack direction="row" justifyContent="space-between">
                            <Stack
                                direction="row"
                                alignItems="center"
                                gap={1}
                                py={1}
                            >
                                <InfoOutlined
                                    className="east-icon"
                                    onClick={handleContentShow}
                                />
                                <Typography textTransform="capitalize">
                                    {item.parameterName}
                                </Typography>
                            </Stack>
                            <LinearProgress
                                variant="determinate"
                                value={56}
                                sx={{ width: '100px', pt: 1, mt: 2 }}
                            />
                        </Stack>
                        <Divider />
                        {index < Pparameter.length - 2 && <Divider />}
                    </Box>
                ))}
            </Container>

            <Box sx={{ p: 2.5 }}>
                <Stack>
                    <Typography>Tier Benefits</Typography>
                    <Box>
                        <Button
                            onClick={handleProspectMeunClick}
                            variant="text"
                            sx={{
                                textTransform: 'inherit',
                                color: 'white',
                                fontSize: '1.2em',
                            }}
                        >
                            {/* {(currentMenuItem === 'white' && 'White Belt') ||
                                (currentMenuItem === 'green' && 'Green Belt') ||
                                (currentMenuItem === 'yellow' &&
                                    'Yellow Belt') ||
                                (currentMenuItem === 'black' && 'Black Belt')}
                            {'  '} */}
                            {beltName}{' '}
                            <ArrowDropDownOutlined
                                sx={{ color: 'info.main' }}
                            />
                        </Button>
                        <Menu
                            anchorEl={anchorProspectEl}
                            open={prospectMenuOpen}
                            onClose={handleProspectMenuClose}
                            MenuListProps={{
                                sx: {
                                    backgroundColor: 'primary.dark',
                                },
                            }}
                        >
                            <MenuItem
                                onClick={() =>
                                    handleProspectMenuSelect('white')
                                }
                            >
                                White Belt
                            </MenuItem>
                            <MenuItem
                                onClick={() =>
                                    handleProspectMenuSelect('green')
                                }
                            >
                                Green Belt
                            </MenuItem>
                            <MenuItem
                                onClick={() =>
                                    handleProspectMenuSelect('yellow')
                                }
                            >
                                Yellow Belt
                            </MenuItem>
                            <MenuItem
                                onClick={() =>
                                    handleProspectMenuSelect('black')
                                }
                            >
                                Black Belt
                            </MenuItem>
                        </Menu>
                    </Box>
                </Stack>
                <Box>
                    <Stack flexDirection="row" gap={1} sx={{ py: 2 }}>
                        <Box
                            component="img"
                            src="/assets/icons/award_star.svg"
                            alt="award_star"
                        />
                        <Box>
                            <Typography variant="h5">
                                Higher commission rates
                            </Typography>
                            <Typography pt={1} sx={{ opacity: 0.7 }}>
                                You enjoy a high commission structure that
                                rewards your hard work and dedication.
                            </Typography>
                        </Box>
                    </Stack>
                    <Divider />
                </Box>

                <Box>
                    <Stack flexDirection="row" gap={1} sx={{ py: 2 }}>
                        <Box
                            component="img"
                            src="/assets/icons/award_star.svg"
                            alt="award_star"
                        />
                        <Box>
                            <Typography variant="h5">
                                Higher commission rates
                            </Typography>
                            <Typography pt={1} sx={{ opacity: 0.7 }}>
                                You enjoy a high commission structure that
                                rewards your hard work and dedication.
                            </Typography>
                        </Box>
                    </Stack>
                    <Divider />
                </Box>
            </Box>

            <Dialog
                open={contentShow}
                onClose={handleContentShow}
                PaperProps={{
                    style: {
                        padding: theme.spacing(3),
                        borderRadius: theme.spacing(2),
                        background: theme.palette.primary.dark,
                    },
                }}
            >
                <Stack flexDirection="row" justifyContent="space-between">
                    <Typography variant="h4" sx={{ pt: 0.5 }}>
                        Activity Management
                    </Typography>
                    <IconButton onClick={handleContentShow}>
                        <Close />
                    </IconButton>
                </Stack>
                <Typography sx={{ opacity: 0.5 }}>
                    Considerations for this score are...
                </Typography>
                <Box>
                    <Typography sx={{ py: 1 }}>
                        Number of policies / SIP sold vs target.
                    </Typography>
                    <Divider />
                </Box>
                <Box>
                    <Typography sx={{ py: 1 }}>
                        Number of client created (KYC)
                    </Typography>
                    <Divider />
                </Box>
                <Box>
                    <Typography sx={{ py: 1 }}>
                        Cold lead to warm lead (client creation) to conversion
                        rate
                    </Typography>
                </Box>
            </Dialog>
        </AgentProfilePerformanceTierStyles>
    )
}

const AgentProfilePerformanceTierStyles = styled(Box)(({ theme }) => ({
    '.content-between': {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: theme.spacing(3),
        marginBottom: theme.spacing(0.5),
    },
    '.east-icon': {
        color: theme.palette.info.light,
    },
    [`& .${linearProgressClasses.colorPrimary}`]: {
        backgroundColor: '#1B4753',
    },
    [`& .${linearProgressClasses.bar}`]: {
        borderRadius: 5,
        backgroundColor: 'green',
    },
    '.MuiLinearProgress-root': {
        borderRadius: 20,
        height: '8px',
    },
    '.MuiSlider-track': {
        height: '16px',
    },
    '.MuiSlider-rail': {
        height: '16px',
    },
    '.MuiSlider-mark': {
        height: '16px',
        backgroundColor: 'white',
    },
}))
