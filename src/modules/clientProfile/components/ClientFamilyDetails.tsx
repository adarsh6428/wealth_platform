import { NavigateNextOutlined } from '@mui/icons-material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Box,
    Button,
    Dialog,
    Divider,
    Stack,
    Tab,
    Typography,
    alpha,
    useTheme,
} from '@mui/material'
import { Fragment, SetStateAction, useState } from 'react'
import { Link } from 'react-router-dom'
import { Header } from 'src/components'
import {
    ClientDocs,
    PersonalInfo,
    useClientDocsPreview,
} from 'src/components/shared'
import { IFormattedFamilyDetails } from '../hooks'

export const ClientFamilyDetails = ({
    familyDetails,
}: {
    familyDetails: IFormattedFamilyDetails[]
}) => {
    const theme = useTheme()
    const [isSeprateProfile, setIsSeprateProfile] = useState(false)
    const [customerId, setCustomerId] = useState('')
    const [fullName, setFullName] = useState('')
    const handleSeprateProfile = (
        value: boolean,
        customerId: string,
        name: string
    ) => {
        setIsSeprateProfile(value)
        setCustomerId(customerId)
        setFullName(name)
    }

    return (
        <Stack direction="column" gap={2}>
            <Typography variant="body2">
                Following members are added from the mutual fund purchase
                history.
            </Typography>
            <Stack direction="column" gap={2}>
                {familyDetails.map(({ label, value }) => (
                    <Stack key={label} direction="column" gap={1}>
                        {value?.length > 0 && (
                            <Typography variant="h5">{label}</Typography>
                        )}
                        <Stack
                            direction="column"
                            bgcolor="background.paper"
                            borderRadius={4}
                        >
                            {value?.map((item, index) => (
                                <Fragment key={item.customerId}>
                                    {index !== 0 && (
                                        <Divider
                                            sx={{
                                                ml: 2,
                                                mr: 2,
                                                border: '1px solid',
                                                color: alpha(
                                                    theme.palette.common.white,
                                                    0.2
                                                ),
                                            }}
                                        />
                                    )}
                                    <Link
                                        style={{
                                            width: '100%',
                                            textDecoration: 'none',
                                            color: 'inherit',
                                        }}
                                        to={`/${item.customerId}/profile/${item.name}`}
                                    >
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            p={2}
                                            alignItems="center"
                                            onClick={() =>
                                                handleSeprateProfile(
                                                    true,
                                                    `${item.customerId}`,
                                                    `${item.name}`
                                                )
                                            }
                                        >
                                            <Stack direction="column" gap={1}>
                                                <Typography
                                                    textTransform="capitalize"
                                                    variant="h6"
                                                >
                                                    {item.name}
                                                </Typography>
                                                {label === 'Minors' && (
                                                    <Typography
                                                        textTransform="capitalize"
                                                        color={alpha(
                                                            theme.palette.common
                                                                .white,
                                                            0.5
                                                        )}
                                                        variant="body2"
                                                    >
                                                        {item.relation}
                                                    </Typography>
                                                )}
                                            </Stack>
                                            <NavigateNextOutlined
                                                fontSize="large"
                                                sx={{ color: 'info.light' }}
                                            />
                                        </Stack>
                                    </Link>
                                </Fragment>
                            ))}
                        </Stack>
                    </Stack>
                ))}
            </Stack>
            <SeprateProfile
                isSeprateProfile={isSeprateProfile}
                setIsSeprateProfile={setIsSeprateProfile}
                customerId={customerId}
                fullName={fullName}
            />
        </Stack>
    )
}

enum TabValue {
    PI = 'PI',
    docs = 'docs',
}

export const SeprateProfile = ({
    isSeprateProfile,
    setIsSeprateProfile,
    customerId,
    fullName,
}: {
    isSeprateProfile: boolean
    setIsSeprateProfile: React.Dispatch<SetStateAction<boolean>>
    customerId: string
    fullName: string
}) => {
    const [tabValue, setTabValue] = useState<TabValue>(TabValue.PI)
    const handleTabChange = (event: React.SyntheticEvent, newValue: TabValue) =>
        setTabValue(newValue)
    const { handleDeleteDocs, uniqueDocs, handlePostProfilePhoto } =
        useClientDocsPreview()
    return (
        <Dialog open={isSeprateProfile} fullScreen>
            <Stack height="100%">
                <Stack
                    direction="column"
                    flex={1}
                    bgcolor="background.default"
                    sx={{ maxHeight: 'calc(100% - 72px)' }}
                >
                    <Header
                        options={{
                            text: {
                                title: fullName ?? 'Hi User',
                                subtitle: customerId,
                            },
                            iconAction: {
                                primary: () =>
                                    setIsSeprateProfile(
                                        (prevState) => !prevState
                                    ),
                            },
                        }}
                    />

                    <TabContext value={tabValue}>
                        <Box>
                            <TabList
                                onChange={handleTabChange}
                                textColor="secondary"
                                TabIndicatorProps={{
                                    sx: {
                                        color: 'common.white',
                                        borderColor: 'common.white',
                                        height: 5,
                                    },
                                }}
                                sx={{
                                    '.MuiTabs-flexContainer': {
                                        gap: 2,
                                        pt: 1,
                                        pb: 1,
                                        backgroundColor: 'primary.dark',
                                    },
                                    ' .MuiTab-root': {
                                        textTransform: 'inherit',
                                        color: 'common.white',
                                        flex: 1,
                                        fontSize: 16,
                                        p: 1,
                                    },
                                }}
                            >
                                <Tab
                                    sx={{
                                        fontWeight:
                                            tabValue === TabValue.PI
                                                ? 700
                                                : 400,
                                    }}
                                    label="Personal Info"
                                    value="PI"
                                />
                                <Tab
                                    sx={{
                                        fontWeight:
                                            tabValue === TabValue.docs
                                                ? 700
                                                : 400,
                                    }}
                                    label="Documents"
                                    value="docs"
                                />
                            </TabList>
                        </Box>
                        <Box sx={{ overflow: 'auto' }}>
                            <TabPanel value={TabValue.PI}>
                                <PersonalInfo
                                    handlePostProfilePhoto={
                                        handlePostProfilePhoto
                                    }
                                />
                            </TabPanel>
                            <TabPanel value={TabValue.docs}>
                                <ClientDocs
                                    handleDeleteDocs={handleDeleteDocs}
                                    uniqueDocs={uniqueDocs ?? []}
                                    customerId={customerId}
                                />
                            </TabPanel>
                        </Box>
                    </TabContext>
                </Stack>
                <Box p={2} bgcolor="common.black">
                    <Link
                        style={{
                            width: '100%',
                            textDecoration: 'none',
                            color: 'inherit',
                        }}
                        to={`/${customerId}/profile`}
                    >
                        <Button color="primary" fullWidth>
                            CREATE SEPARATE PROFILE
                        </Button>
                    </Link>
                </Box>
            </Stack>
        </Dialog>
    )
}
