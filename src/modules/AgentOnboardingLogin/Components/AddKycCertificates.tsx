import DoneIcon from '@mui/icons-material/Done'
import NavigateNextOutlinedIcon from '@mui/icons-material/NavigateNextOutlined'
import {
    Box,
    Button,
    Chip,
    Container,
    Dialog,
    Divider,
    IconButton,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Stack,
    TextField,
    Typography,
    styled,
} from '@mui/material'
import { useState } from 'react'
import { SuccessOrientation } from './SuccessOrientation'

export const AddKycCertiticates = () => {
    const [isWelcomeDialogOpen, setIsWelcomeDialogOpen] =
        useState<boolean>(true)

    return (
        <AddKycCertiticatesStyles>
            <Dialog
                fullWidth
                maxWidth="md"
                open={isWelcomeDialogOpen}
                PaperProps={{
                    style: {
                        background: '#003A4A',
                    },
                }}
            >
                <AddCertificateDialogStyles>
                    <Box
                        height={103}
                        width={94}
                        justifyContent="center"
                        component="img"
                        src="/assets/images/logo.svg"
                    />

                    <Typography className="dialog-title">
                        Congratulations on completing your onboarding, Rohan!
                    </Typography>

                    <Chip
                        className="roles-chip"
                        label="Broker Qualified Person"
                    />

                    <List>
                        <ListItem className="form-list-item">
                            <ListItemIcon className="form-list-item-icon">
                                <DoneIcon />
                            </ListItemIcon>
                            <ListItemText
                                className="form-list-item-text"
                                primary="Sell pre-underwritten Insurance policies"
                            />
                        </ListItem>
                        <ListItem className="form-list-item">
                            <ListItemIcon className="form-list-item-icon">
                                <DoneIcon />
                            </ListItemIcon>
                            <ListItemText
                                className="form-list-item-text"
                                primary="Sell complex insurance policies via BQP"
                            />
                        </ListItem>
                        <ListItem className="form-list-item">
                            <ListItemIcon className="form-list-item-icon">
                                <DoneIcon />
                            </ListItemIcon>
                            <ListItemText
                                className="form-list-item-text"
                                primary="Onboard more agents"
                            />
                        </ListItem>
                        <ListItem className="form-list-item">
                            <ListItemIcon className="form-list-item-icon">
                                <DoneIcon />
                            </ListItemIcon>
                            <ListItemText
                                className="form-list-item-text"
                                primary="Another feature that could be decided later"
                            />
                        </ListItem>
                    </List>

                    <Button
                        className="green-button"
                        onClick={() => setIsWelcomeDialogOpen(false)}
                    >
                        GET STARTED
                    </Button>

                    <Button variant="text" className="close-item">
                        LOG OUT
                    </Button>
                </AddCertificateDialogStyles>
            </Dialog>

            <Box className="header-container">
                <Container>
                    <Stack className="header">
                        <Typography className="header-title">
                            Hey Rohan, let&apos;s complete some essentials...
                        </Typography>
                        <Stack className="header-links">
                            <Button variant="text">CONTACT SUPPORT</Button>
                            <Divider
                                orientation="vertical"
                                variant="middle"
                                flexItem
                            />
                            <Button variant="text">LOG OUT</Button>
                        </Stack>
                    </Stack>
                </Container>
            </Box>

            <Container className="main-page-container">
                <Box>
                    <Stack className="step one">
                        <IconButton className="step-icon">
                            <Box
                                width="100%"
                                height="92px"
                                component="img"
                                src="/assets/icons/agent-certificate.svg"
                            />
                        </IconButton>
                        <Stack className="steps-title-container">
                            <Typography className="step-title">
                                1. Following Certificates Required!
                            </Typography>
                            <Typography className="step-text">
                                You can complete the necessary courses at your
                                convenience, and then upload the certificates
                                too.
                            </Typography>
                        </Stack>
                    </Stack>

                    <Box className="certificates-container">
                        <Stack className="certificate-list">
                            <Stack className="certificate-list-item">
                                <Typography className="title">
                                    IRDAI Agent Pre-Licensing Certificate
                                </Typography>
                                <Typography className="required-text">
                                    Required
                                </Typography>
                                <Divider flexItem />
                                <Button
                                    variant="text"
                                    className="certificate-list-btn"
                                >
                                    Add Certificate <NavigateNextOutlinedIcon />
                                </Button>
                            </Stack>
                            <Stack className="certificate-list-item">
                                <Typography className="title">
                                    IC-38 Certification
                                </Typography>
                                <Typography className="required-text">
                                    Required
                                </Typography>
                                <Divider flexItem />
                                <Button
                                    variant="text"
                                    className="certificate-list-btn"
                                >
                                    Add Certificate <NavigateNextOutlinedIcon />
                                </Button>
                            </Stack>
                            <Stack className="certificate-list-item">
                                <Typography className="title">
                                    Motor Insurance Agent Exam (MIAE)
                                </Typography>
                                <Typography className="required-text">
                                    Required
                                </Typography>
                                <Divider flexItem />
                                <Button
                                    variant="text"
                                    className="certificate-list-btn"
                                >
                                    Add Certificate <NavigateNextOutlinedIcon />
                                </Button>
                            </Stack>
                            <Button className="add-more-btn">
                                Add More Certificates
                            </Button>
                        </Stack>

                        <Stack className="upload-section">
                            <Typography className="title">
                                IRDAI Agent Pre-Licensing Certification
                            </Typography>
                            <Box className="upload-doc">
                                <TextField type="file" />
                                <Button
                                    variant="contained"
                                    color="primary"
                                    component="span"
                                >
                                    Upload
                                </Button>
                            </Box>
                            <Typography className="required-text end">
                                SKIP FOR NOW
                            </Typography>
                        </Stack>
                    </Box>
                </Box>

                <Stack className="step two">
                    <IconButton className="step-icon">
                        <Box
                            width="100%"
                            height="92px"
                            component="img"
                            src="/assets/icons/course-book.svg"
                        />
                    </IconButton>
                    <Stack className="steps-title-container">
                        <Typography className="step-title">
                            2. Mandatory Training To Be Completed!
                        </Typography>
                    </Stack>
                    <List>
                        <ListItem className="form-list-item">
                            <ListItemIcon className="form-list-item-icon">
                                <DoneIcon />
                            </ListItemIcon>
                            <ListItemText
                                className="form-list-item-text"
                                primary="App Walkthrough"
                            />
                        </ListItem>
                        <ListItem className="form-list-item">
                            <ListItemIcon className="form-list-item-icon">
                                <DoneIcon />
                            </ListItemIcon>
                            <ListItemText
                                className="form-list-item-text"
                                primary="Initiating Sales"
                            />
                        </ListItem>
                        <ListItem className="form-list-item">
                            <ListItemIcon className="form-list-item-icon">
                                <DoneIcon />
                            </ListItemIcon>
                            <ListItemText
                                className="form-list-item-text"
                                primary="Service Requests"
                            />
                        </ListItem>
                        <ListItem className="form-list-item">
                            <ListItemIcon className="form-list-item-icon">
                                <DoneIcon />
                            </ListItemIcon>
                            <ListItemText
                                className="form-list-item-text"
                                primary="Culture and WealthRight"
                            />
                        </ListItem>
                        <ListItem className="form-list-item">
                            <ListItemIcon className="form-list-item-icon">
                                <DoneIcon />
                            </ListItemIcon>
                            <ListItemText
                                className="form-list-item-text"
                                primary="Ethical Advisory"
                            />
                        </ListItem>
                    </List>
                    <Button variant="outlined">VISIT LEARNING PORTAL</Button>
                </Stack>
            </Container>

            <SuccessOrientation />
        </AddKycCertiticatesStyles>
    )
}

const AddKycCertiticatesStyles = styled(Stack)(({ theme }) => ({
    '.header-container': {
        background: '#003A4A',
        padding: theme.spacing(2.5),
    },
    '.header': {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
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
    '.main-page-container': {
        display: 'grid',
        gridTemplateColumns: '1fr 300px',
        gap: theme.spacing(4),
        marginTop: theme.spacing(4),
        '& .step': {
            borderRadius: theme.spacing(2.5),
            background: theme.palette.background.paper,
            padding: theme.spacing(2.5),
            '& .steps-title-container': {
                display: 'flex',
                flexDirection: 'column',
                gap: theme.spacing(0.5),
                '& .step-title': {
                    fontSize: theme.spacing(2.5),
                    fontWeight: 700,
                },
                '& .step-text': {
                    fontSize: theme.spacing(1.75),
                },
            },
            '& .step-icon': {
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: theme.palette.info.dark,
                padding: theme.spacing(2),
            },
            '&.one': {
                flexDirection: 'row',
                alignItems: 'center',
                gap: theme.spacing(2),
            },
            '&.two': {
                flexDirection: 'column',
                gap: theme.spacing(2),
            },
        },
        '& .certificates-container': {
            display: 'grid',
            gridTemplateColumns: '300px 1fr',
            gap: theme.spacing(2.5),
            marginTop: theme.spacing(2),
            '& .certificate-list': {
                flexDirection: 'column',
                gap: theme.spacing(2),
            },
            '& .certificate-list-item': {
                background: theme.palette.background.paper,
                borderRadius: theme.spacing(2),
                padding: theme.spacing(1.5),
                gap: theme.spacing(1),
                '& .title': {
                    fontSize: '16px',
                    fontWeight: 700,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: '1',
                    WebkitBoxOrient: 'vertical',
                },
                '& .certificate-list-btn': {
                    justifyContent: 'flex-start',
                    padding: 0,
                    fontSize: '14px',
                    alignItems: 'center',
                    gap: theme.spacing(1),
                },
            },
            '& .add-more-btn': {
                border: `1px dashed ${theme.palette.info.light}`,
                color: theme.palette.info.light,
                padding: theme.spacing(1.5),
                textAlign: 'center',
                textTransform: 'uppercase',
                fontSize: '14px',
                fontWeight: 700,
                borderRadius: 0,
                background: 'none',
            },
            '& .upload-section': {
                background: theme.palette.background.paper,
                padding: theme.spacing(2),
                borderRadius: theme.spacing(1.5),
                flexDirection: 'column',
                gap: theme.spacing(1.5),
            },
        },
        '& .required-text': {
            color: theme.palette.error.dark,
            fontSize: '14px',
            fontWeight: '700',
            '&.end': {
                textAlign: 'right',
            },
        },
    },
    '.form-list-item': {
        padding: '4px 0',
        alignItems: 'center',
        '& .form-list-item-icon': {
            minWidth: '32px',
            color: theme.palette.common.lightGreen,
        },
        '& .form-list-item-text span': {
            fontSize: '13px',
        },
    },
}))

const AddCertificateDialogStyles = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(2),
    alignItems: 'center',
    padding: '100px 0',
    '.dialog-title': {
        fontSize: theme.spacing(4),
        fontWeight: 900,
        lineHeight: '44px',
        maxWidth: 550,
        textAlign: 'center',
    },
    '.roles-chip': {
        marginTop: '20px',
        background: theme.palette.background.default,
        padding: `${theme.spacing(1)} ${theme.spacing(4)}`,
    },
    '.green-button': {
        background: '#268653',
        padding: '8px 32px',
        fontWeight: 700,
    },
    '.close-item': {
        position: 'absolute',
        top: '24px',
        right: '24px',
        fontSize: '13px',
        fontWeight: 700,
        color: theme.palette.common.white,
    },
    '.form-list-item': {
        padding: 0,
        alignItems: 'center',
        '& .form-list-item-icon': {
            minWidth: '40px',
            color: theme.palette.common.lightGreen,
        },
        '& .form-list-item-text span': {
            fontSize: '16px',
        },
    },
}))
