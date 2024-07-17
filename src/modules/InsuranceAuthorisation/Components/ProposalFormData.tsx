import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    alpha,
    Box,
    Card,
    CircularProgress,
    Stack,
    Tab,
    Typography,
    useTheme,
} from '@mui/material'
import { format } from 'date-fns'
import { useState } from 'react'
import { IagentDetails, ICustomerAllDetails, Nullable } from 'src/utilities'
import { useProposalCustomerData } from '../Hooks'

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
            <Typography variant="h4">Personal Information</Typography>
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

const AgentDetailsCard = ({
    agentDetails,
}: {
    agentDetails: Nullable<IagentDetails>
}) => {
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
            <Typography variant="h4">Personal Information</Typography>
            <Stack gap={2} mt={2}>
                {agentData.map((info) => (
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

type TabsType = 'Information' | 'Documents'
export const ProposalDocumentFormData = () => {
    const theme = useTheme()
    const [value, setValue] = useState<TabsType>('Information')
    const handleChange = (event: React.SyntheticEvent, newValue: TabsType) => {
        setValue(newValue)
    }

    const { customerData, agentDetails, isLoading } = useProposalCustomerData()

    return (
        <TabContext value={value}>
            <Box sx={{ backgroundColor: 'primary.dark' }}>
                <Typography variant="h4" sx={{ padding: theme.spacing(2) }}>
                    Health - Proposal Form
                </Typography>

                <TabList
                    onChange={handleChange}
                    TabIndicatorProps={{
                        sx: {
                            backgroundColor: 'common.white',
                            height: 4,
                        },
                    }}
                    sx={{
                        '.MuiTabs-flexContainer': {
                            gap: 2,
                            pt: 0.5,
                            backgroundColor: 'transparent',
                            borderBottom: `2px solid ${alpha(
                                theme.palette.common.white,
                                0.5
                            )}`,
                        },
                        ' .MuiTab-root': {
                            textTransform: 'inherit',
                            color: `${theme.palette.common.white} !important`,
                            flex: 1,
                            fontSize: 16,
                            p: 1,
                        },
                    }}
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
                        <AgentDetailsCard agentDetails={agentDetails} />
                    </Stack>
                )}
            </TabPanel>
        </TabContext>
    )
}
