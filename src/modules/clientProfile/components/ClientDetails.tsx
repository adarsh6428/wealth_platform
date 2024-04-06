import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Box, Container, Stack, Tab } from '@mui/material'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Header } from 'src/components'
import {
    ClientDocs,
    PersonalInfo,
    useClientDocsPreview,
} from 'src/components/shared'
import { useCustomerContext } from 'src/providers'
import { ClientFamilyDetails } from '.'
import { useClientFamily } from '..'

export const ClientDetails = () => {
    const { customerId } = useParams()
    const { customerData } = useCustomerContext()
    const [tabValue, setTabValue] = useState('PI')
    const navigate = useNavigate()
    const handleTabChange = (event: React.SyntheticEvent, newValue: string) =>
        setTabValue(newValue)
    const { handleDeleteDocs, uniqueDocs, handlePostProfilePhoto } =
        useClientDocsPreview()
    const { familyDetails } = useClientFamily()

    return (
        <Container sx={{ px: 0 }}>
            <Stack>
                <Header
                    options={{
                        text: {
                            title: customerData?.fullName ?? 'Hi User',
                            subtitle: customerData?.customerId,
                        },
                        iconAction: {
                            primary: () => navigate(-1),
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
                                    fontWeight: tabValue === 'PI' ? 700 : 400,
                                }}
                                label="Personal Info"
                                value="PI"
                            />
                            <Tab
                                sx={{
                                    fontWeight: tabValue === 'docs' ? 700 : 400,
                                }}
                                label="Documents"
                                value="docs"
                            />
                            <Tab
                                sx={{
                                    fontWeight:
                                        tabValue === 'family' ? 700 : 400,
                                }}
                                label="Family"
                                value="family"
                            />
                        </TabList>
                    </Box>
                    <TabPanel value="PI">
                        <PersonalInfo
                            handlePostProfilePhoto={handlePostProfilePhoto}
                        />
                    </TabPanel>
                    <TabPanel value="docs">
                        <ClientDocs
                            handleDeleteDocs={handleDeleteDocs}
                            uniqueDocs={uniqueDocs ?? []}
                            customerId={customerId}
                        />
                    </TabPanel>
                    <TabPanel value="family">
                        <ClientFamilyDetails familyDetails={familyDetails} />
                    </TabPanel>
                </TabContext>
            </Stack>
        </Container>
    )
}
