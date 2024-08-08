import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    alpha,
    Box,
    CircularProgress,
    Stack,
    styled,
    Tab,
    Typography,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { IPForm } from 'src/providers/proposal/types'
import {
    IagentDetails,
    ICustomerAllDetails,
    IDocDetail,
    Nullable,
} from 'src/utilities'
import {
    AdditionalInformationCards,
    AgentDetailsCard,
    CustomerDetailsCard,
    DocCard,
} from './ProposalFormCards'

type TabsType = 'Information' | 'Documents'
export const ProposalDocumentFormData = ({
    customerData,
    agentDetails,
    isLoading,
    uploadedDocumentsData,
    lobName,
    pages,
    groupAndRepeaterByPage,
    formattedSectionsInput,
}: {
    customerData: Nullable<ICustomerAllDetails>
    agentDetails: Nullable<IagentDetails>
    isLoading: boolean
    uploadedDocumentsData: IDocDetail[]
    lobName: string
    pages: IPForm[] | undefined
    groupAndRepeaterByPage: Record<string, IPForm[]> | undefined
    formattedSectionsInput: Record<string, IPForm[]> | undefined
}) => {
    const theme = useTheme()

    const [value, setValue] = useState<TabsType>('Information')
    const handleChange = (event: React.SyntheticEvent, newValue: TabsType) => {
        setValue(newValue)
    }

    return (
        <StyledProposalDocumentFormData>
            <TabContext value={value}>
                <Box sx={{ backgroundColor: 'primary.dark' }}>
                    {lobName ? (
                        <Typography
                            variant="h4"
                            sx={{ padding: theme.spacing(2) }}
                        >
                            {`${lobName} - Proposal Form`}
                        </Typography>
                    ) : null}

                    <TabList
                        onChange={handleChange}
                        TabIndicatorProps={{
                            sx: {
                                backgroundColor: 'common.white',
                                height: 4,
                            },
                        }}
                        className="tabs-container"
                    >
                        <Tab
                            label="Information"
                            value="Information"
                            sx={{
                                maxWidth: 'none',
                                fontWeight: value === 'Information' ? 700 : 400,
                            }}
                        />
                        <Tab
                            label="Documents"
                            value="Documents"
                            sx={{
                                maxWidth: 'none',
                                fontWeight: value === 'Documents' ? 700 : 400,
                            }}
                        />
                    </TabList>
                </Box>
                <TabPanel sx={{ p: 2 }} value="Information">
                    {isLoading ? (
                        <Box textAlign="center">
                            <CircularProgress sx={{ color: 'common.white' }} />
                        </Box>
                    ) : (
                        <Stack gap={2} mb={10}>
                            <CustomerDetailsCard customerData={customerData} />
                            <AdditionalInformationCards
                                pages={pages}
                                groupAndRepeaterByPage={groupAndRepeaterByPage}
                                formattedSectionsInput={formattedSectionsInput}
                            />
                            <AgentDetailsCard agentDetails={agentDetails} />
                        </Stack>
                    )}
                </TabPanel>
                <TabPanel sx={{ p: 2 }} value="Documents">
                    {uploadedDocumentsData?.map((doc) => (
                        <DocCard key={doc.custDocId} doc={doc} />
                    ))}
                </TabPanel>
            </TabContext>
        </StyledProposalDocumentFormData>
    )
}

const StyledProposalDocumentFormData = styled(Box)(({ theme }) => ({
    '.tabs-container': {
        '.MuiTabs-flexContainer': {
            gap: 2,
            pt: 0.5,
            backgroundColor: 'transparent',
            borderBottom: `2px solid ${alpha(theme.palette.common.white, 0.5)}`,
        },
        ' .MuiTab-root': {
            textTransform: 'inherit',
            color: `${theme.palette.common.white} !important`,
            flex: 1,
            fontSize: 16,
            p: 1,
        },
    },
    '.content-between': {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
}))
