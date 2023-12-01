import {
    ChevronRight,
    Close,
    CloudUpload,
    DeleteOutlineOutlined,
    DescriptionOutlined,
    ErrorOutline,
    KeyboardArrowDown,
    KeyboardArrowUp,
    OpenInFull,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Collapse,
    Container,
    IconButton,
    LinearProgress,
    List,
    ListItemButton,
    MenuItem,
    Select,
    Tab,
    Tabs,
    Typography,
    useTheme,
} from '@mui/material'
import React from 'react'
import { useNavigate } from 'react-router-dom'

export function Document() {
    const theme = useTheme()
    const navigate = useNavigate()
    const [value, setValue] = React.useState('one')
    const [docPanel, setDocPanel] = React.useState('docUpload')
    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        setValue(newValue)
    }
    return (
        <Container>
            <Typography fontSize={30} fontWeight="fontWeightBold">
                Documents
            </Typography>
            <Typography>
                You will need to fill in information about the risk you are
                insuring e.g. the rebuild cost of your house or ca.. READ MORE
            </Typography>
            <Box
                my={2}
                sx={{
                    backgroundColor: theme.palette.background.paper,
                    padding: 1,
                    borderRadius: 7,
                    marginX: 2,
                }}
            >
                <Tabs
                    value={value}
                    onChange={handleChange}
                    aria-label="wrapped label tabs example"
                    variant="scrollable"
                    scrollButtons
                    allowScrollButtonsMobile
                >
                    <Tab
                        label={
                            <Box
                                display="flex"
                                alignItems="center"
                                alignContent="center"
                            >
                                <Box flexGrow={1}>
                                    <Box fontSize={13}>Primary Applicant</Box>
                                    <Box fontWeight="fontWeightBold">
                                        Rohan Sharma
                                    </Box>
                                </Box>
                                <Box flexShrink={1} p={1}>
                                    <ChevronRight />
                                </Box>
                            </Box>
                        }
                    />
                    <Tab
                        label={
                            <Box
                                display="flex"
                                alignItems="center"
                                alignContent="center"
                            >
                                <Box flexGrow={1}>
                                    <Box fontSize={13}>Applicant Two</Box>
                                    <Box fontWeight="fontWeightBold">
                                        Vikram Singh
                                    </Box>
                                </Box>
                                <Box flexShrink={1} p={1}>
                                    <ChevronRight />
                                </Box>
                            </Box>
                        }
                    />
                    <Tab
                        label={
                            <Box
                                display="flex"
                                alignItems="center"
                                alignContent="center"
                            >
                                <Box flexGrow={1}>
                                    <Box fontSize={13}>Applicant Three</Box>
                                    <Box fontWeight="fontWeightBold">
                                        Vijay Singh
                                    </Box>
                                </Box>
                                <Box flexShrink={1} p={1}>
                                    <ChevronRight />
                                </Box>
                            </Box>
                        }
                    />
                </Tabs>
            </Box>

            <List>
                <Box
                    sx={{
                        p: 2,
                        backgroundColor: theme.palette.background.paper,
                        borderRadius: 5,
                        marginY: 1,
                    }}
                >
                    <ListItemButton
                        onClick={() => setDocPanel('docUpload')}
                        sx={{ padding: 0, margin: 0 }}
                    >
                        <Box
                            display="flex"
                            alignContent="center"
                            alignItems="center"
                            width="100%"
                        >
                            <Box flexGrow={1}>
                                <Box fontWeight="fontWeightBold">
                                    Proof of Identity Document
                                </Box>
                                <Box fontSize={13}>
                                    Maximum Upload size is 1MB
                                </Box>
                            </Box>
                            {docPanel === 'docUpload' ? (
                                <Box flexShrink={1}>
                                    <KeyboardArrowUp />
                                </Box>
                            ) : (
                                <Box flexShrink={1}>
                                    <KeyboardArrowDown />
                                </Box>
                            )}
                        </Box>
                    </ListItemButton>
                    <Collapse in={docPanel === 'docUpload'}>
                        <Box my={1}>
                            <Typography>Document Type</Typography>
                            <Select label="Select Document Type" fullWidth>
                                <MenuItem>-</MenuItem>
                            </Select>
                        </Box>
                        <Box
                            display="flex"
                            flexDirection="column"
                            alignItems="center"
                            alignContent="center"
                            justifyContent="center"
                            sx={{
                                backgroundColor:
                                    theme.palette.background.default,
                                height: '450',
                                padding: 5,
                                borderRadius: 5,
                                marginTop: 2,
                            }}
                        >
                            <Box>
                                <CloudUpload sx={{ fontSize: 50 }} />
                            </Box>
                            <Box>Drag & Drop / Click to Upload</Box>
                        </Box>
                    </Collapse>
                </Box>

                <Box
                    sx={{
                        p: 2,
                        backgroundColor: theme.palette.background.paper,
                        borderRadius: 5,
                        marginY: 1,
                    }}
                >
                    <ListItemButton
                        onClick={() => setDocPanel('addDoc')}
                        sx={{ padding: 0, margin: 0 }}
                    >
                        <Box
                            display="flex"
                            alignContent="center"
                            alignItems="center"
                            width="100%"
                        >
                            <Box flexGrow={1}>
                                <Box fontWeight="fontWeightBold">
                                    Proof of Address Document
                                </Box>
                                <Box fontSize={13}>
                                    JPG Only, Maximum Upload size is 1MB
                                </Box>
                            </Box>
                            {docPanel === 'addDoc' ? (
                                <Box flexShrink={1}>
                                    <KeyboardArrowUp />
                                </Box>
                            ) : (
                                <Box flexShrink={1}>
                                    <KeyboardArrowDown />
                                </Box>
                            )}
                        </Box>
                    </ListItemButton>
                    <Collapse in={docPanel === 'addDoc'}>
                        <Box
                            display="flex"
                            flexDirection="column"
                            alignItems="center"
                            alignContent="center"
                            justifyContent="center"
                            sx={{
                                backgroundColor:
                                    theme.palette.background.default,
                                paddingTop: 10,
                                padding: 5,
                                borderRadius: 5,
                                marginTop: 2,
                            }}
                        >
                            <Box width="100%" mt={5}>
                                <Box
                                    display="flex"
                                    alignItems="center"
                                    alignContent="center"
                                    width="100%"
                                >
                                    <Box flexGrow={1}>Address0000.jpg</Box>
                                    <Box flexShrink={1} pt={1}>
                                        <Close />
                                    </Box>
                                </Box>
                            </Box>
                            <Box sx={{ width: '100%', mb: 4 }}>
                                <LinearProgress
                                    variant="determinate"
                                    value={70}
                                />
                            </Box>
                        </Box>
                    </Collapse>
                </Box>

                <Box
                    sx={{
                        p: 2,
                        backgroundColor: theme.palette.background.paper,
                        borderRadius: 5,
                        marginY: 1,
                    }}
                >
                    <ListItemButton
                        onClick={() => setDocPanel('declaration')}
                        sx={{ padding: 0, margin: 0 }}
                    >
                        <Box
                            display="flex"
                            alignContent="center"
                            alignItems="center"
                            width="100%"
                        >
                            <Box flexGrow={1}>
                                <Box fontWeight="fontWeightBold">
                                    Declaration Form
                                </Box>
                                <Box fontSize={13}>
                                    Maximum Upload size is 1MB
                                </Box>
                            </Box>
                            {docPanel === 'declaration' ? (
                                <Box flexShrink={1}>
                                    <KeyboardArrowUp />
                                </Box>
                            ) : (
                                <Box flexShrink={1}>
                                    <KeyboardArrowDown />
                                </Box>
                            )}
                        </Box>
                    </ListItemButton>
                    <Collapse in={docPanel === 'declaration'}>
                        <Box
                            display="flex"
                            flexDirection="column"
                            alignItems="center"
                            alignContent="center"
                            justifyContent="center"
                            sx={{
                                backgroundColor:
                                    theme.palette.background.default,
                                padding: 3,
                                borderRadius: 5,
                                marginTop: 2,
                            }}
                        >
                            <Box alignSelf="flex-start">
                                <IconButton
                                    disableRipple
                                    sx={{
                                        backgroundColor:
                                            theme.palette.background.paper,
                                        padding: 2,
                                    }}
                                >
                                    <DescriptionOutlined
                                        sx={{ fontSize: 40 }}
                                    />
                                </IconButton>
                            </Box>
                            <Box width="100%">
                                <Box
                                    display="flex"
                                    alignItems="center"
                                    alignContent="center"
                                    width="100%"
                                >
                                    <Box flexGrow={1}>Address0000.jpg</Box>
                                    <Box flexShrink={1} p={1}>
                                        <OpenInFull />
                                    </Box>
                                    <Box flexShrink={1} p={1}>
                                        <DeleteOutlineOutlined />
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </Collapse>
                </Box>
            </List>
            <Button fullWidth variant="contained">
                Next Applicant
            </Button>
            <Box
                display="flex"
                alignItems="center"
                alignContent="center"
                sx={{
                    backgroundColor: theme.palette.background.default,
                    p: 2,
                }}
            >
                <Box flexShrink={1} p={1}>
                    <ErrorOutline sx={{ fontSize: 35 }} />
                </Box>
                <Box flexGrow={1}>
                    <Box>
                        <Typography
                            component="span"
                            fontSize={20}
                            fontWeight={900}
                        >
                            6,504 / M
                        </Typography>
                        <Typography component="span" fontSize={13}>
                            {' '}
                            (inc. taxes)
                        </Typography>
                    </Box>
                    <Box>Payble Premium</Box>
                </Box>
                <Box flexShrink={1}>
                    <Button
                        variant="contained"
                        onClick={() =>
                            navigate('/life-insurance/review-proposal')
                        }
                    >
                        Next
                    </Button>
                </Box>
            </Box>
        </Container>
    )
}
