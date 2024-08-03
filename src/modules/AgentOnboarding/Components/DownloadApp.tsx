import {
    BadgeOutlined,
    DownloadForOfflineOutlined,
    DraftsOutlined,
    FolderCopyOutlined,
    OpenInNewOutlined,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Container,
    Divider,
    Grid,
    IconButton,
    List,
    ListItem,
    ListItemText,
    Stack,
    styled,
    Typography,
    useTheme,
} from '@mui/material'
import { Link } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { useAddAgentContext } from 'src/providers/addAgent'
import { DocListItems, redirections } from '../Constant'

export const DownloadApp = () => {
    const theme = useTheme()
    const { isDesktop } = useViewPort()
    const { AgentData } = useAddAgentContext()

    return (
        <AppDownloadStyle>
            <Box className="header-container">
                <Container>
                    <Stack className="header">
                        <Typography
                            variant="h5"
                            sx={{ px: isDesktop ? '' : '10px' }}
                        >
                            Hey {AgentData?.firstName ?? ''}, let&apos;s
                            complete some essentials...
                        </Typography>
                        <Stack className="header-links">
                            <Button
                                variant="text"
                                href={redirections.WealthRightContactPage}
                            >
                                CONTACT SUPPORT
                            </Button>

                            <Divider
                                orientation="vertical"
                                variant="middle"
                                flexItem
                            />
                            <Button
                                variant="text"
                                href={redirections.AgentOnboardingLogout}
                            >
                                LOG OUT
                            </Button>
                        </Stack>
                    </Stack>
                </Container>
            </Box>
            <Box className="green-box" />
            <Container className="main-container">
                <Stack className="card-one card">
                    <Stack p={0} className="flex-row" gap={1}>
                        <IconButton
                            size="large"
                            sx={{ padding: 0 }}
                            aria-label="Download button"
                            disableRipple
                        >
                            <DownloadForOfflineOutlined className="download-icon" />
                        </IconButton>
                        <Typography variant="h5" className="card-title">
                            Download the app & start right away!
                        </Typography>
                    </Stack>

                    <Grid
                        container
                        rowSpacing={1}
                        mt={0.5}
                        columnSpacing={{ xs: 1, sm: 2, md: 3 }}
                    >
                        <Grid item xs={6}>
                            <Typography
                                variant="body1"
                                className="card-title"
                                mb={2}
                                fontWeight={700}
                            >
                                Scan to download.
                            </Typography>
                            <Stack className="flex-row" gap={3}>
                                <Stack>
                                    <Typography variant="body2" mb={2}>
                                        Play Store
                                    </Typography>
                                    <Box
                                        component="img"
                                        src="/assets/images/play-store.png"
                                        width="100px"
                                        height="100px"
                                        alt="Play Store QR Code"
                                    />
                                </Stack>
                                <Stack>
                                    <Typography variant="body2" mb={2}>
                                        App Store
                                    </Typography>
                                    <Box
                                        component="img"
                                        src="/assets/images/app-store.png"
                                        width="100px"
                                        height="100px"
                                        alt="Coming soon image"
                                    />
                                </Stack>
                            </Stack>
                        </Grid>
                        <Grid item xs={6} rowSpacing={2}>
                            <Stack gap={2} alignItems="flex-start">
                                <Typography
                                    variant="body1"
                                    className="card-title"
                                    fontWeight={700}
                                >
                                    Or, download from URLS.
                                </Typography>
                                <Link
                                    to={redirections.PlayStore}
                                    target="_blank"
                                    style={{
                                        textDecoration: 'none',
                                    }}
                                >
                                    <Stack direction="row" gap={1}>
                                        <Typography
                                            color="info.main"
                                            fontWeight={700}
                                        >
                                            Visit Play Store
                                        </Typography>
                                        <OpenInNewOutlined color="info" />
                                    </Stack>
                                </Link>
                                <Divider flexItem />
                                <Link
                                    to={redirections.AppStore}
                                    target="_blank"
                                    style={{
                                        textDecoration: 'none',
                                    }}
                                >
                                    <Typography
                                        color="common.white"
                                        fontWeight={700}
                                    >
                                        Visit App Store (Coming Soon)
                                    </Typography>
                                </Link>
                            </Stack>
                        </Grid>
                    </Grid>
                </Stack>

                <Stack className="card-two card" p={4} mb={3} gap={3}>
                    <Stack p={0} className="flex-row" gap={1}>
                        <IconButton
                            sx={{ padding: 0 }}
                            disableRipple
                            aria-label="Email Button"
                        >
                            <DraftsOutlined />
                        </IconButton>
                        <Typography variant="h5" className="card-title">
                            And next up, look out for a email from us which will
                            include..
                        </Typography>
                    </Stack>
                    <Box>
                        <Stack p={0} className="flex-row" gap={1}>
                            <IconButton
                                sx={{ padding: 0 }}
                                disableRipple
                                aria-label="Agent ID"
                            >
                                <BadgeOutlined />
                            </IconButton>
                            <Typography
                                variant="body1"
                                className="card-title"
                                fontWeight={700}
                            >
                                WealthRight Agent ID
                            </Typography>
                        </Stack>
                        <Typography
                            variant="body2"
                            color={theme.palette.common.lightgrey}
                            mt={2}
                        >
                            This will be utilised for company purposes like
                            attendance records, service tickets, access to
                            premises, etc
                        </Typography>
                    </Box>
                    <Divider />
                    <Box>
                        <Stack p={0} className="flex-row" gap={1}>
                            <IconButton
                                sx={{ padding: 0 }}
                                disableRipple
                                aria-label="Important Documents"
                            >
                                <FolderCopyOutlined />
                            </IconButton>
                            <Typography
                                variant="body1"
                                className="card-title"
                                fontWeight={700}
                            >
                                Important Documents
                            </Typography>
                        </Stack>
                        <OrderedList>
                            {DocListItems.map((item) => (
                                <OrderedListItem key={item}>
                                    <ListItemText primary={item} />
                                </OrderedListItem>
                            ))}
                        </OrderedList>
                    </Box>
                </Stack>
            </Container>
        </AppDownloadStyle>
    )
}

const AppDownloadStyle = styled(Stack)(({ theme }) => ({
    '.header-container': {
        background: theme.palette.common.darkBlue,
        padding: theme.spacing(2.5),
    },
    '.header': {
        [theme.breakpoints.up('md')]: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },
        '& .header-title': {
            fontSize: theme.spacing(2.5),
            fontWeight: 700,
        },
        '& .header-links': {
            flexDirection: 'row',
            gap: theme.spacing(1.5),
            '& button': {
                fontSize: theme.spacing(1.8),
            },
        },
    },
    '.header-links': {
        flexDirection: 'row',
    },
    '.main-container': {
        marginTop: theme.spacing(-20),
    },
    '.card': {
        borderRadius: theme.spacing(2.5),
        background: theme.palette.background.paper,
        padding: theme.spacing(2.5),
    },
    '.card-one': {
        marginBottom: theme.spacing(4),
        gap: '10px',
    },
    '.flex-row': {
        flexDirection: 'row',
        alignItems: 'center',
        // justifyContent: 'space-between',
    },
    '.download-icon': {
        width: '30px',
        height: '30px',
        // fontSize: '30px',
        padding: '0 !im',
    },
    '.green-box': {
        width: '100%',
        height: '200px',
        background: theme.palette.common.greenWarm,
    },
}))

const OrderedList = styled(List)(({ theme }) => ({
    listStyleType: 'decimal',
    paddingLeft: '24px',
    margin: 0,
    color: theme.palette.common.lightgrey,
}))

const OrderedListItem = styled(ListItem)(() => ({
    display: 'list-item',
    padding: 2,
}))
