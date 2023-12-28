import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Avatar,
    Box,
    CircularProgress,
    Container,
    Grid,
    IconButton,
    Stack,
    Tab,
    Typography,
} from '@mui/material'
import { styled } from '@mui/material/styles'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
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

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        setValue(newValue)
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
                    <Grid item xs={3}>
                        <Box className="agent-tabs-container">
                            <Stack direction="row" spacing={2}>
                                <Avatar
                                    alt="Travis Howard"
                                    src="/assets/images/userProfile.svg"
                                />
                            </Stack>
                            <Typography variant="h5">
                                Rohan Vikram Sharma
                            </Typography>
                            <Grid container>
                                <Grid xs={8} item>
                                    <Box className="agent-tabs-padding agent-tabs-padding-bottom">
                                        <Typography>
                                            Activities Closed
                                        </Typography>
                                        <Typography className="agent-tabs-padding-sm">
                                            Sales This Month
                                        </Typography>
                                        <Typography>
                                            Productivity Rank
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid xs={4} item>
                                    <Box className="agent-tabs-padding agent-tabs-padding-bottom">
                                        <Stack flexDirection="row">
                                            <Typography>03</Typography>/06
                                        </Stack>
                                        <Stack
                                            flexDirection="row"
                                            className="agent-tabs-padding-sm"
                                        >
                                            <Typography>12</Typography>/36
                                        </Stack>
                                        <Stack>#02</Stack>
                                    </Box>
                                </Grid>
                            </Grid>

                            <Stack
                                flexDirection="row"
                                gap={2}
                                className="userInfoTopBorder agent-tabs-padding"
                            >
                                <Box
                                    component="img"
                                    src="/assets/icons/contact_mail.svg"
                                />
                                <Typography>42024-223</Typography>
                            </Stack>

                            <Stack
                                flexDirection="row"
                                gap={2}
                                className="agent-tabs-padding"
                            >
                                <Box
                                    component="img"
                                    src="/assets/icons/call.svg"
                                />
                                <Typography>+91 89391 48440</Typography>
                            </Stack>

                            <Stack
                                flexDirection="row"
                                gap={2}
                                className="agent-tabs-padding"
                            >
                                <Box
                                    component="img"
                                    src="/assets/icons/mail.svg"
                                />
                                <Typography>rohanvsharma@gmail.com</Typography>
                            </Stack>

                            <Stack
                                flexDirection="row"
                                gap={2}
                                className="agent-tabs-padding"
                            >
                                <Box
                                    component="img"
                                    src="/assets/icons/male.svg"
                                />
                                <Typography>28, Male</Typography>
                            </Stack>
                            <Stack
                                flexDirection="row"
                                gap={2}
                                className="agent-tabs-padding"
                            >
                                <Box
                                    component="img"
                                    src="/assets/icons/cake.svg"
                                />
                                <Typography>03rd May, 1995</Typography>
                            </Stack>
                            <Stack
                                flexDirection="row"
                                gap={2}
                                className="agent-tabs-padding agent-tabs-padding-bottom"
                            >
                                <Box
                                    component="img"
                                    src="/assets/icons/home.svg"
                                />
                                <Typography>
                                    123, Mittal Tower, C Wing, 12th Floor
                                    Nariman Point, Mumbai, Maharashtra 400 021.
                                </Typography>
                            </Stack>
                            <Grid
                                container
                                className="userInfoTopBorder agent-tabs-padding-sm"
                            >
                                <Grid xs={8} item>
                                    <Stack>
                                        <Typography variant="h5">
                                            CIBIL Score
                                        </Typography>
                                        <Typography>Good</Typography>
                                        <Stack flexDirection="row">
                                            <Typography>FULL REPORT</Typography>
                                            <Box
                                                component="img"
                                                src="/assets/icons/open_in_new.svg"
                                            />
                                        </Stack>
                                    </Stack>
                                </Grid>
                                <Grid xs={4} item>
                                    <Box
                                        position="relative"
                                        display="inline-flex"
                                        className="agent-tabs-padding"
                                    >
                                        <CircularProgress
                                            variant="determinate"
                                            value={100}
                                            sx={{
                                                position: 'absolute',
                                                left: 0,
                                            }}
                                            thickness={8}
                                            size={60}
                                        />
                                        <CircularProgress
                                            thickness={8}
                                            size={60}
                                            variant="determinate"
                                            sx={{
                                                color: '#268653',
                                            }}
                                            value={60}
                                        />
                                    </Box>
                                </Grid>
                            </Grid>
                            <Box className="userInfoTopBorder agent-tabs-padding-sm">
                                <Typography className="moreInfo">
                                    MORE OPTIONS
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>
                    <Grid item xs={9}>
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

const AgentProfileStyle = styled(Box)(({ theme }) => ({
    '.container': {
        [theme.breakpoints.up('lg')]: {
            maxWidth: '1400px',
        },
    },
    '.agent-tabs-container': {
        padding: theme.spacing(2),
        borderRadius: 0,

        '& .userInfoTopBorder': {
            borderTop: '1px solid #0A5F75',
        },
        '& .moreInfo': {
            color: '#33BADD',
            textAlign: 'center',
            textDecoration: 'underline',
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
}))
