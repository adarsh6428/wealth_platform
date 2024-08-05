import { Card, Stack, Typography } from '@mui/material'
import { format } from 'date-fns'
import { ICustomerAllDetails, Nullable } from 'src/utilities'

export const CustomerDetailsCard = ({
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
