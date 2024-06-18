import {
    ArrowBack,
    CakeOutlined,
    ContactMailOutlined,
    EmailOutlined,
    FemaleOutlined,
    HomeOutlined,
    LocalPhoneOutlined,
    MaleOutlined,
} from '@mui/icons-material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Box,
    Container,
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
import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAgentDetails } from 'src/AgentManagerModules'
import { useViewPort } from 'src/hooks'
import { useAgentBoardingContext } from 'src/providers'
import { convertTimestamp } from 'src/utilities'
import {
    ProfileBankDetails,
    ProfileCertificates,
    ProfileDocuments,
    ProfilePortfolio,
} from '.'

export const AgentProfile = () => {
    const { isDesktop } = useViewPort()
    const navigate = useNavigate()
    const [value, setValue] = useState('2')
    const { isMobile } = useViewPort()
    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        setValue(newValue)
    }

    const [searchParams] = useSearchParams()
    const { agentDetailAPI } = useAgentBoardingContext()
    const { setSearchText } = useAgentDetails()

    const calculateAge = (date: string) => {
        const birthDateObject = new Date(date)
        const today = new Date()

        let calculatedAge = today.getFullYear() - birthDateObject.getFullYear()

        if (
            today <
            new Date(
                today.getFullYear(),
                birthDateObject.getMonth(),
                birthDateObject.getDate()
            )
        ) {
            calculatedAge -= 1
        }

        return calculatedAge
    }

    let fullAddress = ''
    const addressFields = [
        'addressline1',
        'addressline2',
        'addressline3',
        'addressline4',
        'addressline5',
        'cityname',
        'statename',
        'pincode',
    ]

    const permanentAddress =
        agentDetailAPI?.userAddresses?.find(
            (address) => address.addressType === 'Permanent'
        ) ?? {}

    if (Object.keys(permanentAddress).length > 0) {
        fullAddress = Object.entries(permanentAddress)
            .filter(([key, value]) => addressFields.includes(key) && value) // Check if key is in addressFields and value is not empty
            .map(([key, value]) => value)
            .join(', ')
    } else {
        fullAddress = 'Not Available'
    }

    const sidebarProfileInfo = [
        {
            icon: <ContactMailOutlined className="white-icon" />,
            text: agentDetailAPI?.userId,
        },
        {
            icon: <LocalPhoneOutlined className="white-icon" />,
            text: agentDetailAPI?.mobileNumber,
        },
        {
            icon: <EmailOutlined className="white-icon" />,
            text: agentDetailAPI?.emailId,
        },
        {
            icon:
                agentDetailAPI?.gender?.toLowerCase() === 'm' ||
                agentDetailAPI?.gender?.toLowerCase() === 'male' ? (
                    <MaleOutlined className="white-icon" />
                ) : agentDetailAPI?.gender?.toLowerCase() === 'f' ||
                  agentDetailAPI?.gender?.toLowerCase() === 'female' ? (
                    <FemaleOutlined className="white-icon" />
                ) : (
                    ''
                ),
            text: `${calculateAge(
                agentDetailAPI?.dob ?? ''
            )}, ${agentDetailAPI?.gender}`,
        },
        {
            icon: <CakeOutlined className="white-icon" />,
            text: convertTimestamp(
                agentDetailAPI?.dob ?? new Date().toString()
            ),
        },
        {
            icon: <HomeOutlined className="white-icon" />,
            text: fullAddress,
        },
    ]

    useEffect(() => {
        setSearchText(searchParams.get('agentId') ?? '')
    })
    return (
        <AgentProfileStyle>
            <StyledHeader>
                <Container className="container">
                    <IconButton onClick={() => navigate(-1)}>
                        <ArrowBack />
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
                            {`${agentDetailAPI?.firstName} ${agentDetailAPI?.lastName}`}
                        </Typography>
                    </Stack>
                </Container>
            </StyledHeader>

            <Container className="container">
                <Grid container>
                    <Grid item xs={12} md={4} lg={3}>
                        <Box className="agent-tabs-container">
                            <Stack direction="row" spacing={2}>
                                <Box
                                    component="img"
                                    src={
                                        agentDetailAPI?.userDocs?.find(
                                            (doc) => doc.shortname === 'APP'
                                        )?.docpath ??
                                        '/assets/icons/addUserIcon.svg'
                                    }
                                    borderRadius="100%"
                                    sx={{ width: '80px', height: '80px' }}
                                    border="2px solid white"
                                />
                            </Stack>
                            <Typography variant="h5" className="user-name">
                                {`${agentDetailAPI?.firstName} ${agentDetailAPI?.lastName}`}
                            </Typography>
                            <Stack className="performance-sidebar">
                                <Stack className="content-between">
                                    <Typography
                                        variant="body1"
                                        className="light-text"
                                    >
                                        Activities Closed
                                    </Typography>
                                    <Stack className="content-between performance-stats">
                                        <Typography variant="body2">
                                            03
                                        </Typography>
                                        <Typography variant="body2">
                                            / 06
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </Stack>

                            <Divider className="divider" />

                            <List className="agent-profile-info" dense>
                                {sidebarProfileInfo.map((info, index) => (
                                    // eslint-disable-next-line react/no-array-index-key
                                    <ListItem key={index} disableGutters>
                                        <ListItemIcon>{info.icon}</ListItemIcon>
                                        <ListItemText
                                            className="light-text"
                                            primary={info.text}
                                        />
                                    </ListItem>
                                ))}
                            </List>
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
                                        {/* 
                                        // TODO: Overview tab integrate
                                        <Tab
                                            label="Overview"
                                            value="1"
                                            className="tab-btn"
                                        /> */}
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
                                    </TabList>
                                </Box>
                                {/* 
                                // TODO: Overview tab integrate
                                <TabPanel
                                    value="1"
                                    sx={{
                                        px: isMobile ? 0 : 3,
                                    }}
                                >
                                    <ProfileOverview />
                                </TabPanel> */}
                                <TabPanel
                                    value="2"
                                    sx={{
                                        px: isMobile ? 0 : 3,
                                    }}
                                >
                                    <ProfilePortfolio />
                                </TabPanel>
                                <TabPanel
                                    value="3"
                                    sx={{
                                        px: isMobile ? 0 : 3,
                                    }}
                                >
                                    <ProfileDocuments />
                                </TabPanel>
                                <TabPanel
                                    value="4"
                                    sx={{
                                        px: isMobile ? 0 : 3,
                                    }}
                                >
                                    <ProfileCertificates />
                                </TabPanel>
                                <TabPanel
                                    value="5"
                                    sx={{
                                        px: isMobile ? 0 : 3,
                                    }}
                                >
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
        background: theme.palette.background.default,

        '& .user-name': {
            fontSize: '20px',
            fontWeight: 700,
            marginTop: theme.spacing(2),
        },
        '& .moreInfo': {
            color: theme.palette.info.light,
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
        '& .MuiTabs-scroller': {
            overflow: 'auto !important',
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
        color: theme.palette.common.lightgrey,
    },
    '.fullReportCibilScore': {
        color: theme.palette.info.light,
        fontSize: '18px',
        fontWeight: '700',
        marginRight: '10px',
        cursor: 'pointer',
    },
}))
