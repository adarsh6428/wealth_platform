import {
    ArrowBack,
    CategoryOutlined,
    CheckCircleOutline,
    HighlightOff,
    PhoneOutlined,
    Search,
    SensorOccupied,
} from '@mui/icons-material'
import {
    Box,
    Card,
    Dialog,
    DialogTitle,
    IconButton,
    OutlinedInput,
    Stack,
    Switch,
    Typography,
    alpha,
    styled,
    useTheme,
} from '@mui/material'
import { SetStateAction, useState } from 'react'
import { DarkPaper } from 'src/components'
import { useViewPort } from 'src/hooks'
import { quickLinks } from './dummyData'

export const QuickLinks = () => {
    const { isMobile } = useViewPort()
    let sum = 0

    for (let i = 0; i < quickLinks.length; i += 1) {
        sum += parseInt(quickLinks[i].value, 10)
    }

    const [dialogOpen, setDialogOpen] = useState(false)
    const [currentQuickLink, setCurrentQuickLink] = useState('')
    const [isActive, setIsActive] = useState(false)

    const handleSwitchToggle = () => {
        setIsActive(!isActive)
    }

    const handleCallButtonClick = (ele: string) => {
        window.location.href = `tel:${ele}`
    }
    const theme = useTheme()
    const [searchValue, setSearchValue] = useState('')
    const handleSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const filterData = quickLinks.flatMap(
        (data) =>
            data?.pendingUser?.filter((employee) =>
                employee.name.toLowerCase().includes(searchValue.toLowerCase())
            )
    )

    return (
        <QuickLinksStyled direction="column">
            <Box display="flex" gap={1}>
                <Box component="img" src="/assets/icons/cubes.svg" />
                <Typography variant="h5" fontWeight={800}>
                    Quick Links ({sum})
                </Typography>
            </Box>

            <Box className="quickLinks" display="flex" gap={4} width="100%">
                {quickLinks.map((item) => (
                    <Box key={item.label} className="quicklinks-container">
                        <Box
                            className="quantity"
                            bgcolor={
                                item.value === '00'
                                    ? 'transparent'
                                    : 'primary.main'
                            }
                            border={
                                item.value === '00'
                                    ? `1px solid ${alpha('#fff', 0.6)}`
                                    : 'none'
                            }
                            onClick={() => {
                                setDialogOpen(true)
                                setCurrentQuickLink(item?.value)
                            }}
                        >
                            <Typography
                                color={
                                    item.value === '00'
                                        ? alpha('#fff', 0.6)
                                        : 'common.white'
                                }
                            >
                                {item.value}
                            </Typography>
                        </Box>
                        <Typography
                            textAlign="center"
                            fontSize={11}
                            color={
                                item.value === '00'
                                    ? alpha('#fff', 0.6)
                                    : 'common.white'
                            }
                            fontWeight={400}
                        >
                            {item.label}
                        </Typography>
                    </Box>
                ))}
            </Box>
            <Dialog
                maxWidth="md"
                fullScreen={isMobile}
                fullWidth
                PaperComponent={DarkPaper}
                open={dialogOpen}
            >
                <DialogTitle
                    component={Stack}
                    direction="row"
                    alignItems="center"
                    gap={2}
                    justifyContent="space-between"
                    position="sticky"
                    top={0}
                    zIndex={100}
                    border={0}
                    sx={{ background: '#0F172A', px: 2 }}
                >
                    <IconButton onClick={() => setDialogOpen(false)}>
                        <ArrowBack />
                    </IconButton>
                    <Typography variant="h6" className="text-content">
                        Clients (pre-filtered)
                    </Typography>
                    <IconButton />
                </DialogTitle>
                {quickLinks.map(
                    (item) =>
                        item.value === currentQuickLink && (
                            <Box key={item.label}>
                                <Card sx={{ padding: '10px' }}>
                                    <Stack
                                        flexDirection="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography
                                            sx={{
                                                paddingLeft: '5px',
                                                paddingTop: '8px',
                                            }}
                                        >
                                            Detailed view
                                        </Typography>
                                        <Switch
                                            checked={isActive}
                                            onChange={handleSwitchToggle}
                                            inputProps={{
                                                'aria-label': 'controlled',
                                            }}
                                        />
                                    </Stack>
                                </Card>
                                <Box sx={{ padding: '15px' }}>
                                    <Box>
                                        <Typography
                                            variant="h5"
                                            fontWeight={800}
                                        >
                                            {item.label}
                                        </Typography>
                                        <Typography>
                                            {item.value} Clients
                                        </Typography>
                                    </Box>
                                    <Box sx={{ padding: '10px 0' }}>
                                        <Typography>Search</Typography>
                                        <OutlinedInput
                                            fullWidth
                                            value={searchValue}
                                            onChange={handleSearchValue}
                                            sx={{
                                                borderRadius: 4,
                                                backgroundColor:
                                                    theme.palette.background
                                                        .paper,
                                            }}
                                            endAdornment={<Search />}
                                            placeholder="Search"
                                        />
                                    </Box>

                                    <Box>
                                        {item?.pendingUser?.map((ele) => (
                                            <Card
                                                sx={{
                                                    padding: '15px',
                                                    margin: '10px 0',
                                                }}
                                                key={ele.name}
                                            >
                                                <Typography variant="h6">
                                                    {ele.name}
                                                </Typography>
                                                <Box
                                                    sx={{
                                                        borderBottom:
                                                            '1px solid #CBD5E1',
                                                        padding: '10px 0',
                                                    }}
                                                >
                                                    {item.label !==
                                                    ('Newly Assigned' ||
                                                        'Expiring FNAs') ? (
                                                        <Typography
                                                            sx={{
                                                                paddingBottom:
                                                                    '5px',
                                                            }}
                                                        >
                                                            {ele.mobileNo}
                                                        </Typography>
                                                    ) : (
                                                        <Stack
                                                            flexDirection="row"
                                                            gap={1}
                                                        >
                                                            <SensorOccupied />
                                                            <Typography
                                                                sx={{
                                                                    paddingBottom:
                                                                        '5px',
                                                                }}
                                                            >
                                                                Prospect
                                                            </Typography>
                                                        </Stack>
                                                    )}
                                                    <Stack
                                                        flexDirection="row"
                                                        justifyContent="space-between"
                                                    >
                                                        <Typography
                                                            sx={{
                                                                fontSize:
                                                                    '12px',
                                                                fontWeight:
                                                                    '400',
                                                            }}
                                                        >
                                                            Last interacted:
                                                            {ele.lastIntraction}
                                                        </Typography>
                                                        <IconButton
                                                            sx={{
                                                                marginTop:
                                                                    '-20px',
                                                                background:
                                                                    '#0E86A6',
                                                                color: '#fffff',
                                                                borderRadius:
                                                                    '100%',
                                                            }}
                                                            onClick={() =>
                                                                handleCallButtonClick(
                                                                    ele.mobileNo
                                                                )
                                                            }
                                                        >
                                                            <PhoneOutlined />
                                                        </IconButton>
                                                    </Stack>
                                                </Box>
                                                {isActive && (
                                                    <Box>
                                                        {item.label !==
                                                            ('Newly Assigned' ||
                                                                'Expiring FNAs') && (
                                                            <Box
                                                                sx={{
                                                                    paddingTop:
                                                                        '10px',
                                                                }}
                                                            >
                                                                <Typography>
                                                                    {
                                                                        ele.address
                                                                    }
                                                                </Typography>
                                                                <Stack
                                                                    flexDirection="row"
                                                                    gap={4}
                                                                    sx={{
                                                                        padding:
                                                                            '10px 0',
                                                                    }}
                                                                >
                                                                    <Stack
                                                                        flexDirection="row"
                                                                        gap={1}
                                                                    >
                                                                        <HighlightOff />
                                                                        <Typography>
                                                                            FNA
                                                                        </Typography>
                                                                    </Stack>
                                                                    <Stack
                                                                        flexDirection="row"
                                                                        gap={1}
                                                                    >
                                                                        <CheckCircleOutline />
                                                                        <Typography>
                                                                            FNA
                                                                        </Typography>
                                                                    </Stack>
                                                                </Stack>
                                                                <Stack
                                                                    flexDirection="row"
                                                                    gap={4}
                                                                >
                                                                    <Stack
                                                                        flexDirection="row"
                                                                        gap={1}
                                                                    >
                                                                        <CategoryOutlined />
                                                                        <Typography>
                                                                            FNA
                                                                        </Typography>
                                                                    </Stack>
                                                                </Stack>
                                                            </Box>
                                                        )}
                                                    </Box>
                                                )}
                                                <Box>
                                                    <Typography
                                                        sx={{
                                                            fontSize: '12px',
                                                            fontWeight: '400',
                                                            paddingTop: '10px',
                                                        }}
                                                    >
                                                        Date added:
                                                        {ele.addedDate}; From
                                                        {ele.byWhomAdded}
                                                    </Typography>
                                                </Box>
                                            </Card>
                                        ))}
                                    </Box>

                                    <Box>
                                        {item?.user?.map((ele) => (
                                            <Card
                                                sx={{
                                                    padding: '15px',
                                                    margin: '10px 0',
                                                }}
                                                key={ele.name}
                                            >
                                                <Box
                                                    sx={{
                                                        marginBottom: '10px',
                                                    }}
                                                >
                                                    <Stack
                                                        flexDirection="row"
                                                        justifyContent="space-between"
                                                    >
                                                        <Box
                                                            sx={{
                                                                background:
                                                                    '#1B4753',
                                                                borderRadius:
                                                                    '40px',
                                                                padding:
                                                                    '5px 15px',
                                                            }}
                                                        >
                                                            <Typography>
                                                                {
                                                                    ele.insuranceType
                                                                }
                                                            </Typography>
                                                        </Box>
                                                        <Box>
                                                            <Typography
                                                                sx={{
                                                                    paddingTop:
                                                                        '6px',
                                                                }}
                                                            >
                                                                {ele.exprieDate}
                                                            </Typography>
                                                        </Box>
                                                    </Stack>
                                                </Box>
                                                <Typography variant="h6">
                                                    {ele.name}
                                                </Typography>
                                                <Box
                                                    sx={{
                                                        padding: '10px 0',
                                                    }}
                                                >
                                                    <Typography>
                                                        {ele.insuranceName}
                                                    </Typography>
                                                </Box>
                                                <Box
                                                    sx={{
                                                        textAlign: 'center',
                                                        background: '#ED4D46',
                                                        borderRadius: '24px',
                                                        padding: '5px 10px',
                                                        display: 'flex',
                                                        justifyItems: 'center',
                                                    }}
                                                >
                                                    <Typography
                                                        sx={{
                                                            fontSize: '12px',
                                                            fontWeight: '400',
                                                        }}
                                                    >
                                                        Expries On:
                                                        {ele.exprieDate}
                                                    </Typography>
                                                    <Typography
                                                        sx={{
                                                            fontSize: '12px',
                                                            fontWeight: '600',
                                                            paddingLeft: '5px',
                                                        }}
                                                    >
                                                        (3 DAYS LEFT)
                                                    </Typography>
                                                </Box>
                                            </Card>
                                        ))}
                                    </Box>
                                </Box>
                            </Box>
                        )
                )}
            </Dialog>
        </QuickLinksStyled>
    )
}

const QuickLinksStyled = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(2),
    paddingTop: theme.spacing(2),

    '.quickLinks': {
        overflow: 'scroll',
        '::-webkit-scrollbar': {
            display: 'none',
        },
        '-ms-overflow-style': 'none',
        'scrollbar-width': 'none',
        width: '100%',
        overflowX: 'auto',
        [theme.breakpoints.up('md')]: {
            gridTemplateColumns: '0.7fr 0.7fr 0.7fr',
            gridTemplateRows: '0.7fr 0.7fr',
            display: 'grid',
        },

        '.quicklinks-container': {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            '.quantity': {
                display: 'flex',
                height: 65,
                width: 65,
                borderRadius: '100%',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
            },
        },
    },
}))
