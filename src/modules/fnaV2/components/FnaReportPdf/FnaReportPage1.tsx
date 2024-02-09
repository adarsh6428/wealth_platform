import { Avatar, Box, Divider, Stack, Typography } from '@mui/material'
import { useCustomerContext, useFnaGoalContext } from 'src/providers'
import { occupationCodeMasters } from 'src/utilities/masters'
import { ReportFooter } from './ReportFooter'

const Header = () => (
    <Stack
        sx={{
            p: 2.5,
            pb: 3,
            flexDirection: 'row',
            height: 140,
            backgroundImage: 'url(/assets/images/header_bg.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            bgcolor: '#0A5F75', // only used in pdf design
            justifyContent: 'flex-end',
        }}
    >
        <Box
            component="img"
            src="/assets/images/logo.png"
            sx={{
                objectFit: 'contain',
            }}
        />
    </Stack>
)

export const FnaReportPage1 = () => (
    <Stack
        minHeight={900}
        height="100%"
        width={640}
        position="relative"
        sx={{
            aspectRatio: 1 / 1.414,
        }}
    >
        <Header />
        <Stack direction="row" flex={1}>
            <CustomerProfileSection />
            <FnaReportSummarySection />
        </Stack>
        <ReportFooter page={1} />
    </Stack>
)

const CustomerProfileSection = () => {
    const { customerData, userAge, permanentAddress } = useCustomerContext()
    const customerDetails = [
        {
            label: 'Age and Gender',
            value: `${userAge}, ${customerData?.gender?.toUpperCase()}`,
        },
        {
            label: 'Location',
            value: `${permanentAddress?.cityName}, ${permanentAddress?.stateName}`,
        },
        {
            label: 'Occupation',
            value:
                occupationCodeMasters.find(
                    ({ value }) => value === customerData?.occupation
                )?.label ?? 'N/A',
        },
        {
            label: 'Phone',
            value: customerData?.mobileNo,
        },
        {
            label: 'Email',
            value: customerData?.emailId,
        },
    ]
    return (
        <Stack bgcolor="common.black" p={2.5} flex={1}>
            <Avatar
                sx={{
                    transform: 'translate(0,-100%)',
                    height: '60px',
                    width: '60px',
                }}
            >
                {customerData?.firstName?.charAt(0) ?? ''}
                {customerData?.lastName?.charAt(0) ?? ''}
            </Avatar>
            <Stack mb={2} mt={-4}>
                <Typography
                    sx={{ opacity: 0.5 }}
                    variant="caption"
                    fontWeight={500}
                >
                    Full Name
                </Typography>
                <Typography variant="body2" fontWeight={700}>
                    {customerData?.fullName}
                </Typography>
            </Stack>
            <Stack gap={2}>
                {customerDetails.map(({ label, value }) => (
                    <Stack key={label}>
                        <Typography
                            sx={{ opacity: 0.5 }}
                            variant="caption"
                            fontWeight={400}
                        >
                            {label}
                        </Typography>
                        <Typography variant="caption" fontWeight={400}>
                            {value}
                        </Typography>
                    </Stack>
                ))}
            </Stack>
        </Stack>
    )
}

const FNAScore = () => {
    const { clientFnaData } = useFnaGoalContext()
    const score = clientFnaData?.custFnaScore ?? 0
    const getColor = () => {
        if (score > 7) return 'common.lightGreen'
        if (score > 4 && score < 7) return 'error.dark'
        return 'error.main'
    }
    const color = getColor()
    return (
        <Stack
            justifyContent="space-between"
            alignItems="center"
            direction="row"
            sx={{
                borderRadius: 4,
                border: 1,
                borderColor: color,
                px: 2,
                py: 1.5,
                bgcolor: 'background.default',
            }}
        >
            <Stack>
                <Typography variant="caption" sx={{ opacity: 0.5 }}>
                    FNA Score (by Wealth-Right)
                </Typography>
                <Typography variant="body1">
                    Your performance across our financial wellness parameters.
                </Typography>
            </Stack>
            <Typography variant="body2" whiteSpace="nowrap">
                <Typography
                    component="span"
                    variant="h4"
                    sx={{
                        color,
                    }}
                >
                    {score}
                </Typography>{' '}
                / 10
            </Typography>
        </Stack>
    )
}

const FnaReportSummarySection = () => {
    const { customerData } = useCustomerContext()
    return (
        <Stack flex={4} p={2.5} gap={5} bgcolor="background.paper">
            <Stack gap={2}>
                <Typography variant="body1" sx={{ opacity: 0.5 }}>
                    Hey, {customerData?.firstName}! 👋
                </Typography>
                <Typography variant="h2" fontWeight={900} fontSize={36}>
                    Uplift your finances with WealthRight&apos;s assurance.
                </Typography>
                <Typography variant="body1">
                    Let&apos;s take control together!
                </Typography>
            </Stack>
            <Divider />
            <Stack gap={2.5}>
                <FNAScore />
                <Typography variant="body2" sx={{ opacity: 0.5 }}>
                    You are already well prepared for financial adversities and
                    we are glad to know that you have good investments in place!
                    <br /> <br /> Let&apos;s see where we can now improve.
                </Typography>
            </Stack>
        </Stack>
    )
}
