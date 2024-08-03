import {
    CallOutlined,
    CancelOutlined,
    CheckCircleOutlined,
    EmailOutlined,
} from '@mui/icons-material'
import {
    Box,
    Collapse,
    Divider,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { differenceInYears, format } from 'date-fns'
import { useInView } from 'react-intersection-observer'
import { useNavigate } from 'react-router-dom'
import { useLoginStore } from 'src/providers'
import { Nullable } from 'src/utilities'

interface ICustomerCardProps {
    showDetailedView: boolean
    redirectionUrl: string
    customerDetails: {
        name: string
        userDetails: string
        customerId: string
        lastInteraction: Nullable<string>
        isFnaDone: boolean
        isGoalDone: boolean
        productsSold: number
        createdOn: Nullable<string>
        addedBy: Nullable<string>
        isMobileAvailable: boolean
        isEmailAvailable: boolean
        dob: Nullable<string>
        phoneNumber: Nullable<string>
        emailId: Nullable<string>
    }
}

const IsActivityDone = ({ isDone }: { isDone: boolean }) => {
    if (isDone) {
        return <CheckCircleOutlined />
    }
    return <CancelOutlined />
}

export const CustomerDetailsCard = ({
    customerDetails,
    showDetailedView,
    redirectionUrl,
}: ICustomerCardProps) => {
    const {
        addedBy,
        customerId,
        name,
        userDetails,
        lastInteraction,
        isEmailAvailable,
        isMobileAvailable,
        createdOn,
        isFnaDone,
        isGoalDone,
        productsSold,
        dob,
    } = customerDetails
    const theme = useTheme()
    const navigate = useNavigate()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const age = differenceInYears(new Date(), new Date(dob ?? new Date()))
    const { ref, inView, entry } = useInView({
        threshold: 0,
    })
    return (
        <Box
            ref={ref}
            onClick={() => navigate(redirectionUrl)}
            // to={redirectionUrl}
            style={{
                textDecoration: 'none',
                width: '100%',
                color: theme.palette.common.white,
            }}
        >
            <Stack p={2} borderRadius={5} bgcolor="background.paper">
                <Stack direction="row" justifyContent="space-between">
                    <Stack direction="column" gap={0.7}>
                        <Typography variant="h6">{name}</Typography>

                        <Typography variant="body2" fontSize={12}>
                            {age}
                            {userDetails}
                        </Typography>

                        <Typography variant="body2">{customerId}</Typography>

                        <Typography variant="body2" fontSize={12}>
                            Last Interacted:{' '}
                            {lastInteraction
                                ? format(new Date(lastInteraction), 'do MMM')
                                : 'Never'}
                        </Typography>
                    </Stack>
                    <Stack direction="row" gap={1} alignItems="end">
                        {isMobileAvailable && (
                            <IconButton
                                onClick={(e) => e.stopPropagation()}
                                href={`tel:${customerDetails.phoneNumber}`}
                                target="_blank"
                                LinkComponent="a"
                                sx={{
                                    backgroundColor: 'info.main',
                                    p: 0.6,
                                    height: 36,
                                    width: 36,
                                }}
                                disableRipple
                                aria-label="call-btn"
                            >
                                <CallOutlined
                                    sx={{
                                        fontSize: '20px',
                                        alignSelf: 'center',
                                    }}
                                />
                            </IconButton>
                        )}
                        {isEmailAvailable && (
                            <IconButton
                                onClick={(e) => e.stopPropagation()}
                                href={`mailto:${customerDetails.emailId}`}
                                target="_blank"
                                LinkComponent="a"
                                sx={{
                                    backgroundColor: 'info.main',
                                    p: 0.6,
                                    height: 36,
                                    width: 36,
                                }}
                                disableRipple
                                aria-label="email-btn"
                            >
                                <EmailOutlined
                                    sx={{
                                        fontSize: '20px',
                                        alignSelf: 'center',
                                    }}
                                />
                            </IconButton>
                        )}
                    </Stack>
                </Stack>
                {inView && (
                    <Collapse in={showDetailedView}>
                        <Stack direction="column" gap={1.2} sx={{ mt: 2 }}>
                            <Divider />
                            <Stack direction="row" gap={2}>
                                <Stack
                                    direction="row"
                                    gap={1}
                                    alignItems="center"
                                >
                                    <IsActivityDone
                                        key="isFnaDone"
                                        isDone={isFnaDone}
                                    />
                                    <Typography variant="body2">FNA</Typography>
                                </Stack>
                                <Stack
                                    direction="row"
                                    gap={1}
                                    alignItems="center"
                                >
                                    <IsActivityDone
                                        key="isFnaDone"
                                        isDone={isFnaDone}
                                    />
                                    <Typography variant="body2">
                                        Goal
                                    </Typography>
                                </Stack>
                            </Stack>
                            {/* <Stack direction="row" gap={1} alignItems="center">
                                <CategoryOutlined />
                                <Typography variant="body2">
                                    {productsSold} Products Sold
                                </Typography>
                            </Stack> */}
                            <Typography variant="body2" fontSize={11}>
                                Date Added:{' '}
                                {format(
                                    new Date(createdOn ?? new Date()),
                                    'do MMM'
                                )}
                                ,{' '}
                                {addedBy === userLoggedInData?.userid
                                    ? 'By Self'
                                    : `From ${addedBy}`}
                            </Typography>
                        </Stack>
                    </Collapse>
                )}
            </Stack>
        </Box>
    )
}
