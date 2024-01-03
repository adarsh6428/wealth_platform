import {
    CakeOutlined,
    Close,
    ContactMailOutlined,
    Download,
    EmailOutlined,
    HomeOutlined,
    LocalPhoneOutlined,
    MaleOutlined,
} from '@mui/icons-material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Avatar,
    Box,
    Chip,
    Container,
    Dialog,
    DialogContent,
    DialogTitle,
    Divider,
    Grid,
    IconButton,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Stack,
    Tab,
    Typography,
    styled,
} from '@mui/material'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PerformanceProgress } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    ProfileBankDetails,
    ProfileCertificates,
    ProfileDocuments,
    ProfileOverview,
    ProfilePortfolio,
} from '.'

export const AgentProfile = () => {
    const { isDesktop } = useViewPort()
    const navigate = useNavigate()
    const [value, setValue] = useState('1')
    const [open, setOpen] = useState(false)

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        setValue(newValue)
    }

    const handleClickOpen = () => {
        setOpen(true)
    }
    const handleClose = () => {
        setOpen(false)
    }
    const downloadPDF = () => {
        const iframe = document.querySelector('iframe[title="Document Viewer"]')
        if (iframe instanceof HTMLIFrameElement) {
            const iframeWindow = iframe.contentWindow
            if (iframeWindow) {
                iframeWindow.location.href =
                    'https://www.clickdimensions.com/links/TestPDFfile.pdf'
            }
        }
    }
    return (
        <AgentProfileStyle>
            <StyledHeader>
                <Container className="container">
                    <IconButton onClick={() => navigate(-1)}>
                        <ArrowBackIcon />
                    </IconButton>
                    {isDesktop && (
                        <Typography variant="h6" className="text-content">
                            |
                        </Typography>
                    )}
                    <Stack className="header-container">
                        <Typography variant="h6" className="text-content">
                            My Agents
                        </Typography>
                        {isDesktop && (
                            <Typography variant="h6" className="text-content">
                                {'>'}
                            </Typography>
                        )}

                        <Typography variant={isDesktop ? 'h6' : 'caption'}>
                            Rohan Vikram Sharma
                        </Typography>
                    </Stack>
                </Container>
            </StyledHeader>
            <Container className="container">
                <Grid container>
                    <Grid item xs={12} md={4} lg={3}>
                        <Box className="agent-tabs-container">
                            <Stack direction="row" spacing={2}>
                                <Avatar
                                    alt="Travis Howard"
                                    src="/assets/images/userProfile.svg"
                                />
                            </Stack>
                            <Typography variant="h5" className="user-name">
                                Rohan Vikram Sharma
                            </Typography>
                            <Stack className="performance-sidebar">
                                <Stack className="content-between">
                                    <Typography className="performance-title light-text">
                                        Activities Closed
                                    </Typography>
                                    <Stack className="content-between performance-stats">
                                        <Typography>03</Typography>
                                        <Typography>/ 06</Typography>
                                    </Stack>
                                </Stack>
                                <Stack className="content-between">
                                    <Typography className="performance-title light-text">
                                        Sales This Month
                                    </Typography>
                                    <Stack className="content-between performance-stats">
                                        <Typography>03</Typography>
                                        <Typography>/ 06</Typography>
                                    </Stack>
                                </Stack>
                                <Stack className="content-between">
                                    <Typography className="performance-title light-text">
                                        Productivity Rank
                                    </Typography>
                                    <Stack className="content-between performance-stats">
                                        <Typography>03</Typography>
                                        <Typography>/ 06</Typography>
                                    </Stack>
                                </Stack>
                            </Stack>

                            <Divider className="divider" />

                            <List className="agent-profile-info" dense>
                                <ListItem disableGutters>
                                    <ListItemIcon>
                                        <ContactMailOutlined className="white-icon" />
                                    </ListItemIcon>
                                    <ListItemText
                                        className="light-text"
                                        primary="42024-223"
                                    />
                                </ListItem>
                                <ListItem disableGutters>
                                    <ListItemIcon>
                                        <LocalPhoneOutlined className="white-icon" />
                                    </ListItemIcon>
                                    <ListItemText
                                        className="light-text"
                                        primary="+91 89391 48440"
                                    />
                                </ListItem>
                                <ListItem disableGutters>
                                    <ListItemIcon>
                                        <EmailOutlined className="white-icon" />
                                    </ListItemIcon>
                                    <ListItemText
                                        className="light-text"
                                        primary="rohanvsharma@gmail.com"
                                    />
                                </ListItem>
                                <ListItem disableGutters>
                                    <ListItemIcon>
                                        <MaleOutlined className="white-icon" />
                                    </ListItemIcon>
                                    <ListItemText
                                        className="light-text"
                                        primary="28, Male"
                                    />
                                </ListItem>
                                <ListItem disableGutters>
                                    <ListItemIcon>
                                        <CakeOutlined className="white-icon" />
                                    </ListItemIcon>
                                    <ListItemText
                                        className="light-text"
                                        primary="03rd May, 1995"
                                    />
                                </ListItem>
                                <ListItem disableGutters>
                                    <ListItemIcon>
                                        <HomeOutlined className="white-icon" />
                                    </ListItemIcon>
                                    <ListItemText
                                        className="light-text"
                                        primary="123, Mittal Tower, C Wing, 12th Floor Nariman Point, Mumbai, Maharashtra 400 021."
                                    />
                                </ListItem>
                            </List>

                            <Divider className="divider" />

                            <Grid
                                container
                                className="userInfoTopBorder agent-tabs-padding-sm"
                            >
                                <Grid xs={8} item>
                                    <Stack>
                                        <Typography variant="h5">
                                            CIBIL Score
                                        </Typography>
                                        <Chip
                                            label="Good"
                                            className="overview-chip"
                                        />
                                        <Stack
                                            flexDirection="row"
                                            onClick={handleClickOpen}
                                        >
                                            <Typography className="fullReportCibilScore">
                                                FULL REPORT
                                            </Typography>
                                            <Box
                                                component="img"
                                                src="/assets/icons/open_in_new.svg"
                                            />
                                        </Stack>
                                    </Stack>
                                </Grid>
                                <Grid xs={4} item>
                                    <PerformanceProgress
                                        progressValue={713}
                                        maxValue={900}
                                    />
                                </Grid>
                            </Grid>
                            <Divider className="divider" />
                            <Box className="userInfoTopBorder agent-tabs-padding-sm">
                                <Typography className="moreInfo">
                                    MORE OPTIONS
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>
                    <Grid item xs={12} md={8} lg={9}>
                        <Box>
                            <TabContext value={value}>
                                <Box>
                                    <TabList
                                        onChange={handleChange}
                                        indicatorColor="secondary"
                                        className="tab-list-container"
                                    >
                                        <Tab
                                            label="Overview"
                                            value="1"
                                            className="tab-btn"
                                        />
                                        <Tab
                                            label="Portfolio"
                                            value="2"
                                            className="tab-btn"
                                        />
                                        <Tab
                                            label="Documents"
                                            value="3"
                                            className="tab-btn"
                                        />
                                        <Tab
                                            label="Certificates"
                                            value="4"
                                            className="tab-btn"
                                        />
                                        <Tab
                                            label="Bank Details"
                                            value="5"
                                            className="tab-btn"
                                        />
                                        <Tab
                                            label="Nominees"
                                            value="6"
                                            className="tab-btn"
                                        />
                                    </TabList>
                                </Box>
                                <TabPanel value="1">
                                    <ProfileOverview />
                                </TabPanel>
                                <TabPanel value="2">
                                    <ProfilePortfolio />
                                </TabPanel>
                                <TabPanel value="3">
                                    <ProfileDocuments />
                                </TabPanel>
                                <TabPanel value="4">
                                    <ProfileCertificates />
                                </TabPanel>
                                <TabPanel value="5">
                                    <ProfileBankDetails />
                                </TabPanel>
                                <TabPanel value="6">Item Six</TabPanel>
                            </TabContext>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
            <BootstrapDialog
                onClose={handleClose}
                aria-labelledby="customized-dialog-title"
                open={open}
            >
                <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
                    Rohan’s Credit Report
                </DialogTitle>
                <Box
                    sx={{
                        position: 'absolute',
                        right: 8,
                        top: 8,
                    }}
                >
                    <IconButton onClick={downloadPDF}>
                        <Download />
                    </IconButton>
                    <IconButton
                        aria-label="close"
                        onClick={handleClose}
                        sx={{
                            color: (theme) => theme.palette.grey[500],
                        }}
                    >
                        <Close />
                    </IconButton>
                </Box>
                <DialogContent dividers>
                    <iframe
                        title="Document Viewer"
                        src="https://www.clickdimensions.com/links/TestPDFfile.pdf"
                        width="100%"
                        height="500"
                    />
                </DialogContent>
            </BootstrapDialog>
        </AgentProfileStyle>
    )
}

const StyledHeader = styled(Box)(({ theme }) => ({
    backgroundColor: 'black',
    position: 'sticky',
    top: 0,
    zIndex: 1,

    '>div': {
        height: theme.spacing(6.25),
        paddingRight: theme.spacing(5),
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing(2),
        img: {
            width: theme.spacing(4),
            aspectRatio: '1/1',
            objectFit: 'contain',
        },
        '.header-container': {
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            justifyContent: 'space-around',
            alignItems: 'center',
            textAlign: 'center',
            [theme.breakpoints.up('md')]: {
                textAlign: 'left',
                alignItems: 'center',
                justifyContent: 'flex-start',
                flexDirection: 'row',
                gap: theme.spacing(2),
            },
        },
    },
}))
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
        padding: theme.spacing(2),
    },
    '& .MuiDialogActions-root': {
        padding: theme.spacing(1),
    },
}))
const AgentProfileStyle = styled(Box)(({ theme }) => ({
    '.container': {
        [theme.breakpoints.up('lg')]: {
            maxWidth: '1400px',
        },
    },
    '.agent-tabs-container': {
        padding: theme.spacing(2),
        borderRadius: 0,
        background: theme.palette.background.default,

        '& .user-name': {
            fontSize: '20px',
            fontWeight: 700,
            marginTop: theme.spacing(2),
        },
        '& .moreInfo': {
            color: '#33BADD',
            textAlign: 'center',
            textDecoration: 'underline',
        },
        '& .performance-sidebar': {
            gap: theme.spacing(2),
            marginTop: theme.spacing(2),
            '& .content-between': {
                flexDirection: 'row',
                justifyContent: 'space-between',
            },
        },
        '& .performance-stats': {
            gap: theme.spacing(1),
        },
        '& .divider': {
            marginTop: theme.spacing(2.5),
            marginBottom: theme.spacing(2.5),
        },
        '& .agent-profile-info': {
            padding: '0 !important',
            '& .white-icon': {
                color: theme.palette.common.white,
            },
        },
        '.overview-chip': {
            background: '#185A27',
            fontWeight: 700,
            width: 'min-content',
            marginTop: theme.spacing(1),
            marginBottom: theme.spacing(1.5),
        },
        '.light-text': {
            opacity: 0.7,
        },
    },
    '.agent-tabs-padding': {
        paddingTop: theme.spacing(1),
    },
    '.agent-tabs-padding-bottom': {
        paddingBottom: theme.spacing(1),
    },
    '.agent-tabs-padding-sm': {
        paddingTop: theme.spacing(1),
        paddingBottom: theme.spacing(1),
    },
    '.tab-list-container': {
        background: theme.palette.background.paper,
        '& .tab-btn': {
            padding: `${theme.spacing(2)} ${theme.spacing(2.5)}`,
            color: theme.palette.common.white,
            fontWeight: 400,
            '&.Mui-selected': {
                fontWeight: 700,
            },
        },
        '& .MuiTabs-indicator': {
            background: theme.palette.info.light,
            height: theme.spacing(0.5),
        },
    },
    '.overview-card': {
        padding: theme.spacing(2),
        borderRadius: theme.spacing(2),
    },
    '.overview-card-center': {
        textAlign: 'center',
    },
    '.overview-card-rightSide-border': {
        borderTop: '1px solid #0A5F75',
        borderBottom: '1px solid #0A5F75',
        paddingTop: theme.spacing(1),
        paddingBottom: theme.spacing(1),
        marginTop: theme.spacing(1),
        marginBottom: theme.spacing(1),
    },
    '.overview-font-sm': {
        fontSize: '14px',
        fontWeight: '400',
        color: '#94A3B8',
    },
    '.fullReportCibilScore': {
        color: '#33BADD',
        fontSize: '18px',
        fontWeight: '700',
        marginRight: '10px',
        cursor: 'pointer',
    },
}))
