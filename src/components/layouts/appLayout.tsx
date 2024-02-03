import {
    AddCircleOutline,
    CurrencyRupeeOutlined,
    DashboardOutlined,
    Handyman,
    NotificationsNoneOutlined,
    Person,
    School,
    Storefront,
} from '@mui/icons-material'
import {
    Badge,
    BottomNavigation,
    BottomNavigationAction,
    Box,
    Divider,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Menu,
    MenuItem,
    Paper,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { useAddClientContext, useLoginStore } from 'src/providers'

interface IProps {
    selectedTab: number
    setSelectedTab: React.Dispatch<React.SetStateAction<number>>
    sidebarContents: {
        value: string
        icon: JSX.Element
        onClick: () => void
    }[]
}

const HomeHeader = () => {
    const { isDesktop } = useViewPort()
    const theme = useTheme()
    const location = useLocation()
    const navigate = useNavigate()
    const { pathname } = location
    const { userLoggedInData, expireLogin, reset } = useLoginStore()

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    const open = Boolean(anchorEl)
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget)
    }
    const handleClose = () => {
        setAnchorEl(null)
    }

    const handleLogoutUser = () => {
        if (window.flutter_inappwebview) {
            expireLogin()
            return
        }
        reset()
    }

    return (
        <HomeHeaderStyle direction="row">
            <Box className="logo-container">
                {!isDesktop && (
                    <Box component="img" src="/assets/images/logo.svg" />
                )}
                <Typography variant="h6">
                    {pathname === '/' && 'Home'}
                    {pathname === '/goals' && 'Goal Planning'}
                </Typography>
            </Box>

            <Box className="icon-container">
                <IconButton>
                    <CurrencyRupeeOutlined />
                </IconButton>
                <Badge max={99} color="error">
                    <IconButton>
                        <NotificationsNoneOutlined />
                    </IconButton>
                </Badge>
                <IconButton onClick={handleClick}>
                    <Person />
                </IconButton>
                <Menu
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleClose}
                    PaperProps={{
                        style: {
                            background: theme.palette.primary.dark,
                        },
                    }}
                >
                    <MenuItem
                        sx={{ py: 0.5 }}
                        onClick={() => {
                            navigate(
                                `/${userLoggedInData?.userid}/agent-profile/info`
                            )
                            handleClose()
                        }}
                    >
                        My Profile
                    </MenuItem>
                    <Divider sx={{ my: '0 !important' }} />
                    <MenuItem sx={{ py: 0.5 }} onClick={handleClose}>
                        Settings
                    </MenuItem>
                    <Divider sx={{ my: '0 !important' }} />
                    <MenuItem sx={{ py: 0.5 }} onClick={handleClose}>
                        Support
                    </MenuItem>
                    <Divider sx={{ my: '0 !important' }} />
                    <MenuItem sx={{ py: 0.5 }} onClick={handleClose}>
                        Documentation
                    </MenuItem>
                    <Divider sx={{ my: '0 !important' }} />
                    <MenuItem sx={{ py: 0.5 }} onClick={handleLogoutUser}>
                        Log out
                    </MenuItem>
                </Menu>
            </Box>
        </HomeHeaderStyle>
    )
}

function SideBar({ selectedTab, setSelectedTab, sidebarContents }: IProps) {
    return (
        <Drawer
            sx={{
                width: 70,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: 70,
                    boxSizing: 'border-box',
                    backgroundColor: 'common.black',
                    border: 0,
                },
            }}
            variant="permanent"
            anchor="left"
        >
            <List sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {sidebarContents.map((item, index) => (
                    <ListItem disablePadding key={item.value}>
                        <ListItemButton
                            onClick={() => {
                                setSelectedTab(index)
                                if (item.onClick) {
                                    item.onClick()
                                }
                            }}
                            sx={{
                                display: 'grid',
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                        >
                            <ListItemIcon
                                sx={{
                                    color:
                                        index === selectedTab
                                            ? 'primary.main'
                                            : 'common.white',
                                    justifyContent: 'center',
                                }}
                            >
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText
                                sx={{
                                    textAlign: 'center',
                                    color:
                                        index === selectedTab
                                            ? 'primary.main'
                                            : 'common.white',
                                }}
                                primary={item.value}
                            />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Drawer>
    )
}

const BottomBar = ({
    selectedTab,
    setSelectedTab,
    sidebarContents,
}: IProps) => (
    <BottomNavigation
        sx={{
            backgroundColor: 'common.black',
            position: 'sticky',
            bottom: 0,
            left: 0,
            right: 0,
            overflow: 'hidden',
        }}
        component={Paper}
        showLabels
        value={selectedTab}
        onChange={(event, newValue) => {
            setSelectedTab(newValue)
        }}
    >
        {sidebarContents.map((item) => {
            if (item.value === '') {
                return null
            }
            return (
                <BottomNavigationAction
                    key={item.value}
                    onClick={item.onClick}
                    LinkComponent={Link}
                    label={item.value}
                    icon={item.icon}
                />
            )
        })}
    </BottomNavigation>
)
const modulesWithNoAppBarInMobile = [
    '/fna',
    '/goals',
    '/mutual-funds',
    '/recommendations',
    '/health-insurance',
    '/CustomerAuthorisation',
    '/life-insurance',
    '/profile',
    '/agent-profile',
    '/login',
]
const modulesWithNoAppBarInDesktop = ['/login']
export function AppLayout() {
    const { pathname } = useLocation()
    const { isDesktop, isMobile } = useViewPort()
    const [selectedTab, setSelectedTab] = useState(0)
    const { setIsAddClientOpen } = useAddClientContext()
    const navigate = useNavigate()
    useEffect(() => {
        if (pathname.includes('/sell')) {
            setSelectedTab(2)
            return
        }
        if (pathname.includes('/services')) {
            setSelectedTab(4)
            return
        }
        if (pathname === '/') {
            setSelectedTab(1)
        }
    }, [pathname])

    const sidebarContents = [
        {
            value: '',
            icon: (
                <Box
                    height={45}
                    width={44}
                    justifyContent="center"
                    component="img"
                    src="/assets/images/logo.svg"
                />
            ),
            onClick: () => {
                console.log('image clicked')
            },
        },
        {
            value: 'Home',
            icon: <DashboardOutlined />,
            onClick: () => {
                navigate('/')
            },
        },
        {
            value: 'Sell',
            icon: <Storefront />,
            onClick: () => {
                navigate('/sell')
            },
        },
        {
            value: 'Add Client',
            icon: <AddCircleOutline />,
            onClick: () => {
                setIsAddClientOpen(true)
                console.log('add client clicked')
            },
        },
        {
            value: 'Service',
            icon: <Handyman />,
            onClick: () => {
                navigate('/services')
            },
        },
        {
            value: 'Learn',
            icon: <School />,
            onClick: () => {
                console.log('learn clicked')
            },
        },
    ]

    return (
        <Stack direction="column" minHeight="100dvh">
            {(modulesWithNoAppBarInMobile?.some(
                (item) => pathname?.includes(item)
            ) &&
                isMobile) ||
            (modulesWithNoAppBarInDesktop.some(
                (item) => pathname?.includes(item)
            ) &&
                isDesktop) ? null : (
                <HomeHeader />
            )}
            <Box
                component="main"
                sx={{ paddingLeft: { xs: 0, md: 8 } }}
                minHeight="100dvh"
                // justifyContent="center"
                // display="flex"
            >
                <Outlet />
            </Box>
            {isDesktop ? (
                modulesWithNoAppBarInDesktop.some(
                    (item) => pathname?.includes(item)
                ) ? null : (
                    <SideBar
                        selectedTab={selectedTab}
                        setSelectedTab={setSelectedTab}
                        sidebarContents={sidebarContents}
                    />
                )
            ) : modulesWithNoAppBarInMobile?.some(
                  (item) => pathname?.includes(item)
              ) ? null : (
                <BottomBar
                    selectedTab={selectedTab}
                    setSelectedTab={setSelectedTab}
                    sidebarContents={sidebarContents}
                />
            )}
        </Stack>
    )
}

const HomeHeaderStyle = styled(Stack)(({ theme }) => ({
    backgroundColor: theme.palette.common.black,
    height: 55,
    position: 'sticky',
    zIndex: 100,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(2),
    top: 0,
    '.logo-container': {
        display: 'flex',
        gap: theme.spacing(1),
        [theme.breakpoints.up('md')]: {
            paddingLeft: theme.spacing(8),
        },
    },
    '.icon-container': {
        display: 'flex',
        gap: theme.spacing(1),
    },
}))
