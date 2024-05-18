import { InfoOutlined } from '@mui/icons-material'
import { Box, Button, Card, Stack, Typography } from '@mui/material'
import { differenceInYears, parseISO } from 'date-fns'
import { useSearchParams } from 'react-router-dom'
import {
    useAddClientContext,
    useCountryContext,
    useCustomerContext,
    useMFSetupFormContext,
} from 'src/providers'
import { countryMasters, stateMasters } from 'src/utilities/masters'

export const AccountDetailsCard = ({
    setIsAddingForMinor,
    isEdit = true,
}: {
    setIsAddingForMinor?: React.Dispatch<React.SetStateAction<boolean>>
    isEdit?: boolean
}) => {
    const [searchParam] = useSearchParams()
    const userType = searchParam.get('investingFor')
    const { customerData } = useCustomerContext()
    const { setIsAddClientOpen } = useAddClientContext()
    const {
        minorDetails,
        jointAccountHolderDetails,
        setJointAccountHolderDetails,
    } = useMFSetupFormContext()
    const { dialCode } = useCountryContext()
    switch (userType) {
        case 'self':
            return (
                <Card sx={{ borderRadius: 4, p: 2, display: 'grid', gap: 1 }}>
                    <Typography variant="h6">
                        {customerData?.fullName}
                    </Typography>
                    <Typography variant="body2">
                        {differenceInYears(
                            new Date(),
                            parseISO(customerData?.dob ?? '')
                        )}
                        {customerData?.gender?.toUpperCase()} |{' '}
                        {countryMasters?.find(
                            (country) =>
                                country?.value ===
                                customerData?.customerAddresses?.[0]
                                    ?.countryName
                        )?.label ??
                            customerData?.customerAddresses?.[0]?.countryName}
                        ,
                        {
                            stateMasters.find(
                                (state) =>
                                    state.value ===
                                    customerData?.customerAddresses?.[0]
                                        ?.stateName
                            )?.label
                        }
                    </Typography>
                    <Typography variant="body2">
                        {dialCode} {customerData?.mobileNo}
                    </Typography>
                    <Typography variant="body2">
                        {customerData?.emailId}
                    </Typography>
                </Card>
            )
        case 'minor':
            return minorDetails ? (
                <Card sx={{ borderRadius: 4, p: 2, display: 'grid', gap: 1 }}>
                    <Typography variant="h6">
                        {minorDetails.fullName}
                    </Typography>
                    <Typography variant="h6">
                        {minorDetails.parentRelationship?.toUpperCase()}
                    </Typography>
                    <Typography variant="body2">
                        {differenceInYears(
                            new Date(),
                            new Date(minorDetails?.dob)
                        )}
                        {minorDetails.gender?.toUpperCase()} |{' '}
                        {countryMasters?.find(
                            (country) =>
                                country?.value ===
                                minorDetails?.countryOfResidence
                        )?.label ?? minorDetails?.countryOfResidence}
                    </Typography>

                    {/* <Typography variant="body2">
                    ID Document - {minorDetails?.}
                </Typography> */}
                </Card>
            ) : (
                <Card sx={{ borderRadius: 4, p: 2, gap: 2, display: 'grid' }}>
                    <Stack direction="row" gap={2}>
                        <InfoOutlined />
                        <Typography variant="h6">
                            Minor&apos;s details required
                        </Typography>
                    </Stack>
                    {isEdit && (
                        <Button
                            onClick={() => setIsAddingForMinor?.(true)}
                            fullWidth
                            variant="contained"
                        >
                            Add Details
                        </Button>
                    )}
                </Card>
            )
        case 'joint':
            return (
                <Stack direction="column" gap={2}>
                    {isEdit && (
                        <Card
                            sx={{
                                borderRadius: 4,
                                p: 2,
                                gap: 2,
                                display: 'grid',
                            }}
                        >
                            <Typography variant="h6">
                                {customerData?.fullName}
                            </Typography>
                            <Typography variant="body2">
                                First Holder
                            </Typography>
                        </Card>
                    )}
                    {jointAccountHolderDetails?.map((item) => (
                        <Card
                            sx={{
                                borderRadius: 4,
                                p: 2,
                                display: 'grid',
                                gap: 1,
                            }}
                            key={item?.customerId}
                        >
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography variant="h6">
                                    {item?.fullName}
                                </Typography>
                                {isEdit && (
                                    <Box
                                        component="img"
                                        src="/assets/icons/deleteIcon.svg"
                                        onClick={() => {
                                            if (!jointAccountHolderDetails)
                                                return null
                                            setJointAccountHolderDetails(
                                                (prev) => {
                                                    if (!prev) return null

                                                    return prev?.filter(
                                                        (p) =>
                                                            p?.customerId !==
                                                            item?.customerId
                                                    )
                                                }
                                            )
                                        }}
                                    />
                                )}
                            </Stack>
                            <Typography variant="body2">
                                {differenceInYears(
                                    new Date(),
                                    new Date(item?.dob ?? new Date())
                                )}
                                {item?.gender?.toUpperCase()} |{' '}
                                {countryMasters?.find(
                                    (country) =>
                                        country?.value ===
                                        item?.customerAddresses?.[0]
                                            ?.countryName
                                )?.label ??
                                    item?.customerAddresses?.[0]?.countryName}
                                ,
                                {
                                    stateMasters.find(
                                        (state) =>
                                            state.value ===
                                            item?.customerAddresses?.[0]
                                                ?.stateName
                                    )?.label
                                }
                            </Typography>
                            <Typography variant="body2">
                                {dialCode} {item?.mobileNo}
                            </Typography>
                            <Typography variant="body2">
                                {item?.emailId}
                            </Typography>
                        </Card>
                    ))}
                    {isEdit && (
                        <Stack direction="column" gap={2} alignItems="center">
                            <Button
                                fullWidth
                                onClick={() => setIsAddClientOpen(true)}
                                variant="text"
                                color="secondary"
                                sx={{
                                    border: '1px dashed',
                                    // backgroundImage: `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' stroke='white' stroke-width='1' stroke-dasharray='30%2c 25' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e")`,
                                    borderRadius: 0,
                                    p: 1,
                                }}
                                disabled={
                                    (jointAccountHolderDetails?.length ?? 0) >=
                                    2
                                }
                            >
                                Add Joint Holder
                            </Button>
                            <Typography variant="body2">
                                Up to 2 joint holders can be added
                            </Typography>
                        </Stack>
                    )}
                </Stack>
            )
        default:
            return null
    }
}
