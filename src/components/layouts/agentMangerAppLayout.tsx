import {
    AccountBalanceOutlined,
    DashboardOutlined,
    KeyboardArrowDownOutlined,
    NotificationsNoneOutlined,
    Person,
    PersonAdd,
} from '@mui/icons-material'
import {
    Badge,
    BottomNavigation,
    BottomNavigationAction,
    Box,
    Button,
    Container,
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
import {
    Link,
    Outlet,
    useLocation,
    useNavigate,
    useSearchParams,
} from 'react-router-dom'
import { OnboardNewAgentDialog } from 'src/AgentManagerModules'
import { useViewPort } from 'src/hooks'
import { Notification } from 'src/modules/notification/components'
import { useNotifications } from 'src/modules/notification/hooks/useNotifications'
import { useAgentManagerContext, useAgentManagerStore } from 'src/providers'

interface IProps {
    selectedTab: number
    setSelectedTab: React.Dispatch<React.SetStateAction<number>>
    sidebarContents: {
        value: string
        icon: JSX.Element
        onClick: () => void
        disabled: boolean
    }[]
}

const AgentManagerHeader = () => {
    const theme = useTheme()
    const { isDesktop } = useViewPort()
    const location = useLocation()
    const { pathname } = location
    const [searchParams, setSearchParams] = useSearchParams()
    const { loggedInData: agentLoggedInData } = useAgentManagerStore()
    const { activityShow, setActivityShow } = useAgentManagerContext()

    const userId = agentLoggedInData?.userid
    const agentType = 'AgentManager'
    const { notificationsCount } = useNotifications(userId ?? '', agentType)
    const [showOnboardAgentDialog, setShowOnboardAgentDialog] = useState(false)

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    const open = Boolean(anchorEl)
    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget)
    }
    const handleClose = () => {
        setAnchorEl(null)
    }

    const handleActivitySelect = (val: string) => {
        setActivityShow(val)
        searchParams.set('activityList', val)
        setSearchParams(searchParams)
        handleClose()
    }

    const [anchorHeaderEl, setAnchorHeaderEl] = useState<null | HTMLElement>(
        null
    )
    const headerMenuOpen = Boolean(anchorHeaderEl)
    const handleHeaderMenuOpen = (
        event: React.MouseEvent<HTMLButtonElement>
    ) => {
        setAnchorHeaderEl(event.currentTarget)
    }
    const handleHeaderMenuClose = () => {
        setAnchorHeaderEl(null)
    }

    const { reset } = useAgentManagerStore()
    const handleLogoutUser = () => {
        reset()
    }

    return (
        <AMHeaderStyle direction="row">
            <Container className="header-container">
                <Box className="logo-container">
                    {!isDesktop && (
                        <Box
                            component="img"
                            alt="Logo"
                            src="/assets/images/logo.svg"
                        />
                    )}
                    <Typography variant="h6">
                        {pathname === '/agent-manager/hiring' && 'Hiring'}
                        {pathname.includes('/agent-manager/my-agents') &&
                            'My Agents'}
                        {pathname.includes('/agent-manager/activities') && (
                            <div>
                                <Button
                                    onClick={handleClick}
                                    variant="text"
                                    sx={{
                                        textTransform: 'inherit',
                                        color: theme.palette.common.white,
                                    }}
                                >
                                    {activityShow}
                                    <KeyboardArrowDownOutlined />
                                </Button>
                                <Menu
                                    id="demo-positioned-menu"
                                    aria-labelledby="demo-positioned-button"
                                    anchorEl={anchorEl}
                                    open={open}
                                    onClose={handleClose}
                                    anchorOrigin={{
                                        vertical: 'bottom',
                                        horizontal: 'right',
                                    }}
                                    transformOrigin={{
                                        vertical: 'top',
                                        horizontal: 'right',
                                    }}
                                >
                                    <MenuItem
                                        onClick={() =>
                                            handleActivitySelect(
                                                'All Activities'
                                            )
                                        }
                                    >
                                        All Activities
                                    </MenuItem>
                                    <MenuItem
                                        onClick={() =>
                                            handleActivitySelect(
                                                'Activities by Reportees'
                                            )
                                        }
                                    >
                                        Activities by Reportees
                                    </MenuItem>
                                </Menu>
                            </div>
                        )}
                    </Typography>
                </Box>

                <Box className="icon-container">
                    {pathname === '/agent-manager/hiring' && (
                        <Button
                            className="blue-block-bg"
                            onClick={() => {
                                searchParams.set('category', 'ALL')
                                setSearchParams(searchParams)

                                setShowOnboardAgentDialog(true)
                            }}
                        >
                            {isDesktop ? 'ONBOARD NEW AGENT' : <PersonAdd />}
                        </Button>
                    )}

                    {/* {pathname === '/agent-manager/activities' && (
                        <Button className="blue-block-bg">
                            {isDesktop ? 'CREATE NEW ACTIVITY' : <PersonAdd />}
                        </Button>
                    )} */}
                    {/* // TODO: TO be used on integrating the functions */}
                    {/* <IconButton className="blue-block-bg">
                        <CurrencyRupeeOutlined />
                    </IconButton> */}
                    {notificationsCount > 0 ? (
                        <Badge
                            badgeContent={4}
                            color="error"
                            className="blue-block-bg"
                            sx={{
                                '.MuiBadge-badge': {
                                    top: '5px',
                                    right: '5px',
                                    color: theme.palette.common.white,
                                },
                            }}
                            onClick={() => {
                                searchParams.set('notification-panel', 'open')
                                setSearchParams(searchParams)
                            }}
                        >
                            <IconButton className="blue-block-bg">
                                <NotificationsNoneOutlined />
                            </IconButton>
                        </Badge>
                    ) : (
                        <Badge
                            onClick={() => {
                                searchParams.set('notification-panel', 'open')
                                setSearchParams(searchParams)
                                // UpdateNotificationASSeen.mutate()
                            }}
                        >
                            <IconButton className="blue-block-bg">
                                <NotificationsNoneOutlined />
                            </IconButton>
                        </Badge>
                    )}
                    <IconButton
                        className="blue-block-bg"
                        onClick={handleHeaderMenuOpen}
                        aria-label="Profile"
                    >
                        <Person />
                    </IconButton>
                    <Menu
                        id="basic-menu"
                        anchorEl={anchorHeaderEl}
                        open={headerMenuOpen}
                        onClose={handleHeaderMenuClose}
                        MenuListProps={{
                            'aria-labelledby': 'basic-button',
                        }}
                    >
                        <MenuItem onClick={handleLogoutUser}>Logout</MenuItem>
                    </Menu>
                </Box>

                {pathname === '/agent-manager/hiring' && (
                    <OnboardNewAgentDialog
                        showOnboardAgentDialog={showOnboardAgentDialog}
                        onCloseDialog={() => setShowOnboardAgentDialog(false)}
                    />
                )}
            </Container>
        </AMHeaderStyle>
    )
}

function SideBar({ selectedTab, setSelectedTab, sidebarContents }: IProps) {
    const theme = useTheme()
    const location = useLocation()
    const { pathname } = location

    useEffect(() => {
        if (pathname.includes('/agent-manager/dashboard')) {
            setSelectedTab(1)
        }
        if (pathname.includes('/agent-manager/hiring')) {
            setSelectedTab(3)
        }
        if (pathname.includes('/agent-manager/my-agents')) {
            setSelectedTab(4)
        }
        if (pathname.includes('/agent-manager/activities')) {
            setSelectedTab(6)
        }
    }, [pathname, setSelectedTab])

    return (
        <Drawer
            sx={{
                width: 100,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: 100,
                    boxSizing: 'border-box',
                    backgroundColor: theme.palette.common.darkBlue,
                    border: 0,
                    borderRight: `1px solid ${theme.palette.info.main}`,
                },
            }}
            variant="permanent"
            anchor="left"
        >
            <List
                sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}
                aria-label="secondary mailbox folder"
            >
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
                            disabled={item.disabled}
                        >
                            <ListItemIcon
                                sx={{
                                    color:
                                        index === selectedTab
                                            ? 'common.white'
                                            : '#f3f3f3',
                                    justifyContent: 'center',
                                    background:
                                        index === 0
                                            ? 'none'
                                            : index === selectedTab
                                              ? theme.palette.info.main
                                              : theme.palette.background.paper,
                                    width: '60px',
                                    height: '60px',
                                    alignItems: 'center',
                                    borderRadius: '50%',
                                }}
                            >
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText
                                sx={{
                                    textAlign: 'center',
                                    color: 'common.white',
                                    '& span': {
                                        fontSize: '11px',
                                    },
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
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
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
const modulesWithNoAppBarInMobile = ['/test']

export function AgentManagerLayout() {
    const { pathname } = useLocation()
    const navigate = useNavigate()
    const { isDesktop } = useViewPort()
    const [selectedTab, setSelectedTab] = useState(0)
    const { loggedInData: agentLoggedInData } = useAgentManagerStore()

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
                    alt="logo"
                />
            ),
            onClick: () => {
                console.log('image clicked')
            },
            disabled: false,
        },
        {
            value: 'Dashboard',
            icon: <DashboardOutlined />,
            onClick: () => {
                navigate('/agent-manager/dashboard')
            },
            disabled: false,
        },
        {
            value: 'Approvals',
            icon: (
                <Box
                    justifyContent="center"
                    component="img"
                    alt="Approvals logo"
                    src="/assets/icons/approval_delegation.svg"
                />
            ),
            onClick: () => {
                console.log('Approvals clicked')
            },
            disabled: true,
        },
        {
            value: 'Hiring',
            icon: (
                <Box
                    justifyContent="center"
                    component="img"
                    alt="Hiring logo"
                    src="/assets/icons/hiringAgent.svg"
                />
            ),
            onClick: () => {
                navigate('/agent-manager/hiring')
            },
            disabled: false,
        },
        {
            value: 'My Agents',
            icon: (
                <Box
                    justifyContent="center"
                    component="img"
                    alt="My Agents logo"
                    src="/assets/icons/myAgents.svg"
                />
            ),
            onClick: () => {
                navigate('/agent-manager/my-agents')
            },
            disabled: false,
        },
        {
            value: 'Portfolio',
            icon: <AccountBalanceOutlined />,
            onClick: () => {
                console.log('service clicked')
            },
            disabled: true,
        },
        {
            value: 'Activities',
            icon: (
                <Box
                    justifyContent="center"
                    component="img"
                    alt="Activities logo"
                    src="/assets/icons/activities.svg"
                />
            ),
            onClick: () => {
                navigate('/agent-manager/activities')
            },
            disabled: false,
        },
    ]

    return (
        <Stack direction="column" minHeight="100dvh">
            {modulesWithNoAppBarInMobile?.some((item) =>
                pathname?.includes(item)
            ) && !isDesktop ? null : (
                <AgentManagerHeader />
            )}
            <Box
                component="main"
                sx={{ paddingLeft: { xs: 0, md: '100px' } }}
                minHeight="100vh"
                // justifyContent="center"
                // display="flex"
            >
                <Outlet />
            </Box>
            {isDesktop ? (
                <SideBar
                    selectedTab={selectedTab}
                    setSelectedTab={setSelectedTab}
                    sidebarContents={sidebarContents}
                />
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
                userId={agentLoggedInData?.userid ?? ''}
                agentType="AgentManager"
            />
        </Stack>
    )
}

const AMHeaderStyle = styled(Stack)(({ theme }) => ({
    backgroundColor: theme.palette.common.darkBlue,
    height: 55,
    position: 'sticky',
    zIndex: 100,
    top: 0,
    [theme.breakpoints.up('md')]: {
        paddingLeft: '100px',
    },
    '.blue-block-bg': {
        background: '#0A5F75 !important',
    },
    '.header-container': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    '.logo-container': {
        display: 'flex',
        gap: theme.spacing(1),
    },
    '.icon-container': {
        display: 'flex',
        gap: theme.spacing(2),
        '& button': {
            background: theme.palette.background.paper,
        },
    },
}))
