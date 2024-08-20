import {
    AddCircleOutline,
    DashboardOutlined,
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
import { useCallback, useEffect, useState } from 'react'
import {
    Link,
    Outlet,
    useLocation,
    useNavigate,
    useSearchParams,
} from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { useOverrideFlutterBack } from 'src/hooks/useOverrideFlutterBack'
import { useLearn } from 'src/modules/learning'
import { Notification } from 'src/modules/notification/components'
import { useNotifications } from 'src/modules/notification/hooks/useNotifications'
import {
    useAddClientContext,
    useAgentContext,
    useLoginStore,
} from 'src/providers'

interface IProps {
    selectedTab: number
    setSelectedTab: React.Dispatch<React.SetStateAction<number>>
    sidebarContents: {
        isDisabled: boolean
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
    const {
        loggedInData: userLoggedInData,
        expireLogin,
        reset,
    } = useLoginStore()
    const userId = userLoggedInData?.userid
    const [searchParams, setSearchParams] = useSearchParams()
    const agentType = 'Agent'
    const { notificationsCount, UpdateNotificationASSeen } = useNotifications(
        userId ?? '',
        agentType
    )

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    const open = Boolean(anchorEl)
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget)
    }
    const handleClose = useCallback(() => {
        setAnchorEl(null)
    }, [])

    const handleLogoutUser = () => {
        if (window.flutter_inappwebview) {
            expireLogin()
            return
        }
        reset()
    }

    useOverrideFlutterBack({
        onBack: handleClose,
        shouldOverride: open,
    })

    return (
        <HomeHeaderStyle direction="row">
            <Box className="logo-container">
                {!isDesktop && (
                    <IconButton
                        disableRipple
                        sx={{ p: 0 }}
                        onClick={() => navigate('/')}
                    >
                        <Box
                            component="img"
                            src="/assets/images/logo.svg"
                            alt="logo"
                        />
                    </IconButton>
                )}
                <Typography variant="h6">
                    {pathname === '/' && 'Home'}
                    {pathname === '/goals' && 'Goal Planning'}
                </Typography>
            </Box>

            <Box className="icon-container">
                {/*                 
                // TODO: To be integrated
                <IconButton>
                    <CurrencyRupeeOutlined />
                </IconButton> */}
                {notificationsCount > 0 ? (
                    <Badge
                        max={99}
                        color="error"
                        onClick={() => {
                            searchParams.set('notification-panel', 'open')
                            setSearchParams(searchParams)
                            UpdateNotificationASSeen.mutate()
                        }}
                        badgeContent={notificationsCount?.toString() ?? null}
                        sx={{
                            '& .MuiBadge-badge': {
                                top: 8,
                                right: 8,
                                color: theme.palette.common.white,
                                backgroundColor: theme.palette.error.dark,
                                fontWeight: 700,
                                fontSize: '10px',
                                width: '22px',
                            },
                        }}
                    >
                        <IconButton aria-label="notification">
                            <NotificationsNoneOutlined />
                        </IconButton>
                    </Badge>
                ) : (
                    <Badge
                        onClick={() => {
                            searchParams.set('notification-panel', 'open')
                            setSearchParams(searchParams)
                            UpdateNotificationASSeen.mutate()
                        }}
                    >
                        <IconButton aria-label="notification">
                            <NotificationsNoneOutlined />
                        </IconButton>
                    </Badge>
                )}
                <IconButton onClick={handleClick} aria-label="profile">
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
                                `/${userLoggedInData?.userid}/agent-profile`
                            )
                            handleClose()
                        }}
                    >
                        My Profile
                    </MenuItem>

                    <Divider sx={{ my: '0 !important' }} />
                    <MenuItem
                        sx={{ py: 0.5 }}
                        onClick={() => {
                            navigate(`/${userLoggedInData?.userid}/refer-earn`)
                        }}
                    >
                        Refer And Earn
                    </MenuItem>

                    {/* 
                    // TODO: To be integrated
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
                    </MenuItem> */}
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
                    width: 82,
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
                            disabled={item.isDisabled}
                            onClick={() => {
                                item.onClick?.()
                                if (
                                    item.value === 'Learn' ||
                                    item.value === 'Add Client'
                                )
                                    return
                                setSelectedTab(index)
                            }}
                            sx={{
                                display: 'grid',
                                justifyContent: 'center',
                                alignItems: 'center',
                                opacity: item.isDisabled ? 0.5 : 1,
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
            if (
                sidebarContents[newValue].value === 'Learn' ||
                sidebarContents[newValue].value === 'Add Client'
            )
                return
            setSelectedTab(newValue)
        }}
    >
        {sidebarContents.map((item) => {
            if (item.value === '') {
                return null
            }
            return (
                <BottomNavigationAction
                    sx={{
                        opacity: item.isDisabled ? 0.5 : 1,
                    }}
                    disabled={item.isDisabled}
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
    '/fixed-deposits',
    '/CustomerAuthorisation',
    '/life-insurance',
    '/proposal-form',
    '/profile',
    '/agent-profile',
    '/login',
    '/prospect-profile',
    '/motor-insurance',
    '/productivity',
    '/notification',
    '/customer-notes',
    '/refer-earn',
]
const modulesWithNoAppBarInDesktop = ['/login']
export function AppLayout() {
    const navigate = useNavigate()
    const { pathname } = useLocation()
    const { isUserLearning } = useAgentContext()
    const { isDesktop, isMobile } = useViewPort()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const { setIsAddClientOpen } = useAddClientContext()
    const [selectedTab, setSelectedTab] = useState(0)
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

    const { onLearnClick, getUserLearningLink } = useLearn()

    const sidebarContents = [
        {
            value: '',
            isDisabled: isUserLearning,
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
            isDisabled: false,
            value: 'Home',
            icon: <DashboardOutlined />,
            onClick: () => {
                navigate('/')
            },
        },
        {
            isDisabled: isUserLearning,
            value: 'Sell',
            icon: <Storefront />,
            onClick: () => {
                navigate('/sell')
            },
        },
        {
            isDisabled: isUserLearning,
            value: 'Add Client',
            icon: <AddCircleOutline />,
            onClick: () => {
                setIsAddClientOpen(true)
            },
        },
        // {
        //     isDisabled: isUserLearning,
        //     value: 'Service',
        //     icon: <Handyman />,
        //     onClick: () => {
        //         navigate('/services')
        //     },
        // },
        {
            isDisabled: false,
            value: 'Learn',
            icon: <School />,
            onClick: onLearnClick,
        },
    ]

    return (
        <Stack direction="column" minHeight="100dvh">
            {(modulesWithNoAppBarInMobile?.some((item) =>
                pathname?.includes(item)
            ) &&
                isMobile) ||
            (modulesWithNoAppBarInDesktop.some((item) =>
                pathname?.includes(item)
            ) &&
                isDesktop) ? null : (
                <HomeHeader />
            )}
            <Box
                component="main"
                sx={{ paddingLeft: { xs: 0, md: 8 } }}
                minHeight={
                    !isDesktop ? 'calc(100dvh - (55px + 56px))' : '100dvh'
                }
                // justifyContent="center"
                // display="flex"
            >
                <Outlet />
            </Box>

            {isDesktop ? (
                modulesWithNoAppBarInDesktop.some((item) =>
                    pathname?.includes(item)
                ) ? null : (
                    <SideBar
                        selectedTab={selectedTab}
                        setSelectedTab={setSelectedTab}
                        sidebarContents={sidebarContents}
                    />
                )
            ) : modulesWithNoAppBarInMobile?.some((item) =>
                  pathname?.includes(item)
              ) ? null : (
                <BottomBar
                    selectedTab={selectedTab}
                    setSelectedTab={setSelectedTab}
                    sidebarContents={sidebarContents}
                />
            )}
            <Notification
                userId={userLoggedInData?.userid ?? ''}
                agentType="Agent"
            />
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
            paddingLeft: theme.spacing(9),
        },
    },
    '.icon-container': {
        display: 'flex',
        gap: theme.spacing(1),
    },
}))
