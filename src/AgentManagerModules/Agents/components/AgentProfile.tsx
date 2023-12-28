import React, { useState } from 'react'
import { styled } from '@mui/material/styles'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Box,
    Grid,
    Tab,
    Card,
    Stack,
    Avatar,
    Typography,
    CircularProgress,
} from '@mui/material'

export const AgentProfile = () => {
    const [value, setValue] = useState('1')

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        setValue(newValue)
    }

    return (
        <AgentProfileStyle>
            <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={2}>
                    <Grid item xs={3.4}>
                        <Card className="agent-tabs-container">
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
                                <Grid xs={8}>
                                    <Card className="agent-tabs-padding agent-tabs-padding-bottom">
                                        <Typography>
                                            Activities Closed
                                        </Typography>
                                        <Typography className="agent-tabs-padding-sm">
                                            Sales This Month
                                        </Typography>
                                        <Typography>
                                            Productivity Rank
                                        </Typography>
                                    </Card>
                                </Grid>
                                <Grid xs={4}>
                                    <Card className="agent-tabs-padding agent-tabs-padding-bottom">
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
                                    </Card>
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
                                <Grid xs={8}>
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
                                <Grid xs={4}>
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
                        </Card>
                    </Grid>
                    <Grid item xs={8.6}>
                        <Box sx={{ width: '100%', typography: 'body1' }}>
                            <TabContext value={value}>
                                <Box
                                    sx={{
                                        borderBottom: 1,
                                        borderColor: 'divider',
                                    }}
                                >
                                    <TabList
                                        onChange={handleChange}
                                        aria-label="lab API tabs example"
                                    >
                                        <Tab label="Overview" value="1" />
                                        <Tab label="Portfolio" value="2" />
                                        <Tab label="Documents" value="3" />
                                        <Tab label="Certificates" value="4" />
                                        <Tab label="Bank Details" value="5" />
                                        <Tab label="Nominees" value="6" />
                                    </TabList>
                                </Box>
                                <TabPanel value="1">
                                    <Grid container spacing={2}>
                                        <Grid item xs={6}>
                                            <Typography>
                                                This Month’s Sales Performance
                                            </Typography>
                                            <Card>
                                                <Box>
                                                    <Typography>
                                                        Longest Sales Streak: 5
                                                        days
                                                    </Typography>
                                                </Box>
                                            </Card>
                                        </Grid>
                                        <Grid item xs={6}>
                                            <Typography>
                                                Progress on Goals
                                            </Typography>
                                            <Card>
                                                <Stack flexDirection="row">
                                                    <Typography>1</Typography>/3
                                                </Stack>
                                                <Typography>
                                                    Goals Acheived
                                                </Typography>
                                                <Stack
                                                    flexDirection="row"
                                                    gap={2}
                                                >
                                                    <Box
                                                        component="img"
                                                        src="/assets/icons/home.svg"
                                                    />
                                                    <Typography>
                                                        Training and
                                                        Certification
                                                    </Typography>
                                                    <Box
                                                        component="img"
                                                        src="/assets/icons/home.svg"
                                                    />
                                                </Stack>
                                                <Stack
                                                    flexDirection="row"
                                                    gap={2}
                                                >
                                                    <Box
                                                        component="img"
                                                        src="/assets/icons/home.svg"
                                                    />
                                                    <Typography>
                                                        Average Premium Increase
                                                    </Typography>
                                                    <Box
                                                        component="img"
                                                        src="/assets/icons/home.svg"
                                                    />
                                                </Stack>
                                                <Stack
                                                    flexDirection="row"
                                                    gap={2}
                                                >
                                                    <Box
                                                        component="img"
                                                        src="/assets/icons/home.svg"
                                                    />
                                                    <Typography>
                                                        Cross-Selling Objective
                                                    </Typography>
                                                    <Box
                                                        component="img"
                                                        src="/assets/icons/home.svg"
                                                    />
                                                </Stack>
                                            </Card>
                                        </Grid>
                                    </Grid>
                                </TabPanel>
                                <TabPanel value="2">Item Two</TabPanel>
                                <TabPanel value="3">Item Three</TabPanel>
                                <TabPanel value="4">Item Four</TabPanel>
                                <TabPanel value="5">Item Five</TabPanel>
                                <TabPanel value="6">Item Six</TabPanel>
                            </TabContext>
                        </Box>
                    </Grid>
                </Grid>
            </Box>
        </AgentProfileStyle>
    )
}

const AgentProfileStyle = styled(Box)(({ theme }) => ({
    '.agent-tabs-container': {
        padding: theme.spacing(2),
        width: '320px',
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
}))
