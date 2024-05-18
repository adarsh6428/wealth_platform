import { ArrowBack } from '@mui/icons-material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Box, Button, Dialog, IconButton, Stack, Tab } from '@mui/material'
import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
    ClientDocs,
    PersonalInfo,
    useClientDocsPreview,
} from 'src/components/shared'
import { useViewPort } from 'src/hooks'
import { EAddClientSteps, useAddClientContext } from 'src/providers'

enum TabValue {
    PI = 'PI',
    docs = 'docs',
}
export const ExistingRecordDetail = () => {
    const [tabValue, setTabValue] = useState<TabValue>(TabValue.PI)
    const { handleDeleteDocs, uniqueDocs, handlePostProfilePhoto } =
        useClientDocsPreview()
    const handleTabChange = (event: React.SyntheticEvent, newValue: TabValue) =>
        setTabValue(newValue)
    const { addClientSuccess, clientData, reset, setActiveStep } =
        useAddClientContext()
    const [searchParam] = useSearchParams()
    const isOpen = useMemo(
        () => searchParam.get('existingDetail') === 'true',
        [searchParam]
    )

    const navigate = useNavigate()

    const onBack = () => {
        navigate(-1)
    }
    const { isMobile } = useViewPort()
    return (
        <Dialog
            open={isOpen}
            PaperProps={{
                sx: {
                    maxHeight: '100%',
                    height: '100%',
                    m: 0,
                },
            }}
            fullWidth
            maxWidth="md"
            fullScreen={isMobile}
        >
            <Stack height="100%">
                <Stack
                    direction="column"
                    flex={1}
                    bgcolor="background.default"
                    sx={{ maxHeight: 'calc(100% - 72px)' }}
                >
                    <IconButton
                        sx={{ alignSelf: 'flex-start', padding: 2 }}
                        onClick={onBack}
                    >
                        <ArrowBack />
                    </IconButton>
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
                                        maxWidth: 'none',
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
                                        maxWidth: 'none',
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
                                    isEdit={false}
                                />
                            </TabPanel>
                            <TabPanel value={TabValue.docs}>
                                <ClientDocs
                                    handleDeleteDocs={handleDeleteDocs}
                                    uniqueDocs={uniqueDocs ?? []}
                                    isEdit={false}
                                />
                            </TabPanel>
                        </Box>
                    </TabContext>
                </Stack>
                <Box p={2} bgcolor="common.black">
                    <Button
                        color="primary"
                        fullWidth
                        onClick={() => {
                            if (addClientSuccess?.callback) {
                                addClientSuccess?.callback?.(clientData)
                                reset()
                                return
                            }
                            setActiveStep(EAddClientSteps.personalDetails, {
                                existingDetail: 'false',
                            })
                        }}
                    >
                        Continue With This
                    </Button>
                </Box>
            </Stack>
        </Dialog>
    )
}
