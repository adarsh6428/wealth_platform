import {
    Add,
    CurrencyRupeeOutlined,
    DashboardOutlined,
    Handyman,
    NotificationsNoneOutlined,
    Person,
    School,
    Storefront,
} from '@mui/icons-material'
import {
    BottomNavigation,
    BottomNavigationAction,
    Box,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { useViewPort } from 'src/hooks'

const sidebarContents = [
    {
        value: '',
        icon: (
            <Box
                height={45}
                width={44}
                justifyContent="center"
                component="img"
                src="/public/assets/images/logo.svg"
            />
        ),
    },
    { value: 'Home', icon: <DashboardOutlined /> },
    { value: 'Sell', icon: <Storefront /> },
    {
        value: 'Add Client',
        icon: <Add sx={{ border: '1px solid white', borderRadius: '100%' }} />,
    },
    { value: 'Service', icon: <Handyman /> },
    { value: 'Learn', icon: <School /> },
]

const HomeHeader = () => {
    const { isDesktop } = useViewPort()
    return (
        <HomeHeaderStyle direction="row">
            <Box className="logo-container">
                {!isDesktop && (
                    <Box component="img" src="/public/assets/images/logo.svg" />
                )}
                <Typography variant="h6">Home</Typography>
            </Box>
            <Box className="icon-container">
                <IconButton
                    className="icon-button"
                    sx={{
                        backgroundColor: 'common.white',
                        height: 25,
                        width: 25,
                    }}
                >
                    <CurrencyRupeeOutlined sx={{ color: 'common.black' }} />
                </IconButton>
                <IconButton className="icon-button">
                    <NotificationsNoneOutlined />
                </IconButton>
                <IconButton className="icon-button">
                    <Person />
                </IconButton>
            </Box>
        </HomeHeaderStyle>
    )
}

function SideBar() {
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
                {sidebarContents.map((item) => (
                    <ListItem disablePadding key={item.value}>
                        <ListItemButton
                            sx={{
                                display: 'grid',
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                        >
                            <ListItemIcon
                                sx={{
                                    color: 'common.white',
                                    justifyContent: 'center',
                                }}
                            >
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText
                                sx={{ textAlign: 'center' }}
                                primary={item.value}
                            />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Drawer>
    )
}

const BottomBar = () => {
    const [selectedTab, setSelectedTab] = useState(0)
    return (
        <BottomNavigation
            showLabels
            sx={{
                backgroundColor: 'common.black',
                color: 'common.white',
                position: 'sticky',
                bottom: 0,
            }}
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
                        label={item.value}
                        icon={
                            item.value === 'Add Client' ? (
                                <Box
                                    component="img"
                                    src="/assets/icons/addClientIcon.svg"
                                />
                            ) : (
                                item.icon
                            )
                        }
                    />
                )
            })}
        </BottomNavigation>
    )
}

export function Layout() {
    const { isDesktop } = useViewPort()

    return (
        <Stack direction="column">
            <HomeHeader />
            <Box
                component="main"
                sx={{ paddingLeft: { xs: 0, md: 8 } }}
                minHeight="100vh"
            >
                <Outlet />
            </Box>
            {isDesktop ? <SideBar /> : <BottomBar />}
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
        '.icon-button': {
            height: 25,
            width: 25,
        },
    },
}))
