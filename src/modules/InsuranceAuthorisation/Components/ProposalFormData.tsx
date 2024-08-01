import { ExpandLess, ExpandMore, OpenInFull } from '@mui/icons-material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    alpha,
    Box,
    Card,
    CircularProgress,
    Collapse,
    IconButton,
    Stack,
    styled,
    Tab,
    Typography,
    useTheme,
} from '@mui/material'
import { format } from 'date-fns'
import { useState } from 'react'
import { useGlobalContext } from 'src/providers'
import { IPForm } from 'src/providers/proposal/types'
import {
    IagentDetails,
    ICustomerAllDetails,
    IDocDetail,
    Nullable,
} from 'src/utilities'

const CustomerDetailsCard = ({
    customerData,
}: {
    customerData: Nullable<ICustomerAllDetails>
}) => {
    let fullAddress = ''
    const addressFields = [
        'addressLine1',
        'addressLine2',
        'addressLine3',
        'addressLine4',
        'addressLine5',
        'cityName',
        'stateName',
        'pinCode',
    ]

    const permanentAddress =
        customerData?.customerAddresses?.find(
            (address) =>
                address.addressType === 'Permanent' ||
                address.addressType === 'Communication'
        ) ?? {}

    if (Object.keys(permanentAddress).length > 0) {
        fullAddress = Object.entries(permanentAddress)
            .filter(([key, value]) => addressFields.includes(key) && value)
            .map(([, value]) => value)
            .join(', ')
    } else {
        fullAddress = 'Not Available'
    }

    const customerDetails = [
        {
            name: 'Full Name',
            value: customerData?.fullName,
        },
        {
            name: 'Date of Birth',
            value: format(new Date(customerData?.dob ?? 0), 'dd-MMM-yyyy'),
        },
        {
            name: 'Gender',
            value: customerData?.gender,
        },
        {
            name: 'Address',
            value: fullAddress,
        },
    ]

    return (
        <Card sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="h5">Personal Information</Typography>
            <Stack gap={2} mt={2}>
                {customerDetails?.map((info) => (
                    <Stack key={info.name} gap={0.25}>
                        <Typography variant="body1" sx={{ color: '#8c9597' }}>
                            {info.name}
                        </Typography>
                        <Typography variant="body1" fontWeight={700}>
                            {info.value ?? '-'}
                        </Typography>
                    </Stack>
                ))}
            </Stack>
        </Card>
    )
}

const AdditionalInformationCards = ({
    pages,
    groupAndRepeaterByPage,
    formattedSectionsInput,
}: {
    pages: IPForm[] | undefined
    groupAndRepeaterByPage: Record<string, IPForm[]> | undefined
    formattedSectionsInput: Record<string, IPForm[]> | undefined
}) => {
    const [isCollapseOpen, setIsCollapseOpen] = useState(0)

    const handleCollapse = (id: number) => {
        if (id === isCollapseOpen) {
            setIsCollapseOpen(0)
        } else {
            setIsCollapseOpen(id)
        }
    }

    const handleYesNoData = (value: string) => {
        let textValue = value
        if (value.toLowerCase() === 'n') {
            textValue = 'No'
        }
        if (value.toLowerCase() === 'y') {
            textValue = 'Yes'
        }
        return textValue
    }

    return (
        <Box>
            {pages?.map((page) => {
                const title = page.StepGroupName
                if (
                    // condition if the page is needed to show & if the sub childs has length > 0
                    page.VisibleCondition === 0 ||
                    groupAndRepeaterByPage?.[page.ControlId].every(
                        (group) =>
                            group.VisibleCondition === 0 ||
                            (formattedSectionsInput?.[group.ControlId]
                                ?.length ?? 0) === 0
                    )
                ) {
                    return null
                }
                return (
                    <Stack gap={2} mb={2} key={page.ControlId}>
                        <Typography mt={1} variant="h4">
                            {title}
                        </Typography>
                        {groupAndRepeaterByPage?.[page.ControlId]?.map(
                            (group) => {
                                if (
                                    group.VisibleCondition === 0 ||
                                    (formattedSectionsInput?.[group.ControlId]
                                        ?.length ?? 0) === 0
                                ) {
                                    return null
                                }

                                return (
                                    <Card
                                        key={group.ControlId}
                                        sx={{ borderRadius: 3, padding: 2 }}
                                    >
                                        <Stack
                                            gap={2}
                                            flexDirection="row"
                                            alignItems="center"
                                            justifyContent="space-between"
                                            onClick={() =>
                                                handleCollapse(group.Id)
                                            }
                                        >
                                            <Typography variant="h5">
                                                {group.Caption}
                                            </Typography>
                                            <IconButton>
                                                <ExpandMore
                                                    sx={{
                                                        transform:
                                                            isCollapseOpen ===
                                                            group.Id
                                                                ? 'rotate(180deg)'
                                                                : '',
                                                        transition: '0.3s',
                                                    }}
                                                />
                                            </IconButton>
                                        </Stack>
                                        <Collapse
                                            in={isCollapseOpen === group.Id}
                                        >
                                            <Stack gap={2} mt={2}>
                                                {formattedSectionsInput?.[
                                                    group.ControlId
                                                ]?.map((field) => (
                                                    <Stack
                                                        key={field.ControlId}
                                                        gap={0.25}
                                                    >
                                                        <Typography
                                                            variant="body1"
                                                            sx={{
                                                                color: '#8c9597',
                                                            }}
                                                        >
                                                            {field.Caption}
                                                        </Typography>
                                                        <Typography
                                                            variant="body1"
                                                            fontWeight={700}
                                                        >
                                                            {handleYesNoData(
                                                                field.DefaultValue ??
                                                                    ''
                                                            )}
                                                        </Typography>
                                                    </Stack>
                                                ))}
                                            </Stack>
                                        </Collapse>
                                    </Card>
                                )
                            }
                        )}
                    </Stack>
                )
            })}
        </Box>
    )
}

const AgentDetailsCard = ({
    agentDetails,
}: {
    agentDetails: Nullable<IagentDetails>
}) => {
    const [isCollapseOpen, setIsCollapseOpen] = useState(false)
    const agentData = [
        {
            name: 'Sales Agent',
            value: `${agentDetails?.firstName} ${agentDetails?.lastName}`,
        },
        {
            name: 'WealthRight ID',
            value: agentDetails?.userId,
        },
        {
            name: 'Phone',
            value: agentDetails?.mobileNumber,
        },
    ]

    return (
        <Card sx={{ p: 2, borderRadius: 3 }}>
            <Stack
                flexDirection="row"
                alignItems="center"
                justifyContent="space-between"
                onClick={() => setIsCollapseOpen(!isCollapseOpen)}
            >
                <Typography variant="h5">Agent Information</Typography>
                <IconButton>
                    <ExpandLess
                        sx={{
                            transform: isCollapseOpen ? '' : 'rotate(180deg)',
                            transition: '0.3s',
                        }}
                    />
                </IconButton>
            </Stack>
            <Collapse in={isCollapseOpen}>
                <Stack gap={2} mt={2}>
                    {agentData?.map((info) => (
                        <Stack key={info.name} gap={0.25}>
                            <Typography
                                variant="body1"
                                sx={{ color: '#8c9597' }}
                            >
                                {info.name}
                            </Typography>
                            <Typography variant="body1" fontWeight={700}>
                                {info.value ?? '-'}
                            </Typography>
                        </Stack>
                    ))}
                </Stack>
            </Collapse>
        </Card>
    )
}

const DocCard = ({ doc }: { doc: IDocDetail }) => {
    const { openFilePreview } = useGlobalContext()
    const handleOpenPreview = (doc: IDocDetail) => {
        const renderedDoc = {
            id: doc.custDocId,
            path: doc.docpath,
        }
        openFilePreview({
            files: [renderedDoc] ?? [],
        })
    }
    return (
        <Card key={doc.custDocId}>
            <Stack className="content-between" p={2}>
                <Typography variant="body1">{doc.subTypeDisplay}</Typography>
                <Stack flexDirection="row">
                    <IconButton
                        onClick={() => {
                            handleOpenPreview(doc)
                        }}
                    >
                        <OpenInFull />
                    </IconButton>
                    {/* <IconButton>
                                    <Delete
                                        sx={{ color: 'common.redWarning' }}
                                    />
                                </IconButton> */}
                </Stack>
            </Stack>
        </Card>
    )
}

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
                    <Typography variant="h4" sx={{ padding: theme.spacing(2) }}>
                        {lobName ? `${lobName} - Proposal Form` : ''}
                    </Typography>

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
