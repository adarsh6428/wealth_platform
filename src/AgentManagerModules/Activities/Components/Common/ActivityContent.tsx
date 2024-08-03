import {
    ArrowForward,
    LocalPhoneOutlined,
    OutlinedFlagRounded,
} from '@mui/icons-material'
import {
    Box,
    Chip,
    Divider,
    IconButton,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { format } from 'date-fns'
import {
    ActivityTimelineSchedule,
    cardActivityDesText,
    cardActivityTitle,
    cardActivitymoreText1,
    cardActivitymoreText2,
    handleShowHideContent,
} from 'src/modules/Home'
import {
    EActivityPriority,
    IActivityDetails,
    ICustomerAllDetails,
} from 'src/utilities'
import { ActivityLoader, Comments } from '.'
import { ClosureReschedulingActivity } from '..'
import { useActivityDetails } from '../..'

export const ActivityContent = ({
    activity,
}: {
    activity: IActivityDetails
}) => {
    const {
        customerData,
        getCustomer,
        daysRemaining,
        getDividerColor,
        mandateDetails,
    } = useActivityDetails({
        activity,
    })

    const showHideActivityContent = handleShowHideContent(
        activity?.activityName ?? ''
    )

    return (
        <ActivityDetaisStyle>
            <Stack>
                <Stack p={2} direction="column" gap={2}>
                    {showHideActivityContent.dateFromTo && (
                        <Stack className="card-date-details">
                            <Stack className="flex-vertical">
                                <Typography variant="h1" fontSize={11}>
                                    {format(
                                        new Date(
                                            activity?.startDate ?? new Date()
                                        ),
                                        'dd MMM , yyyy'
                                    )}
                                </Typography>
                                <ArrowForward fontSize="small" />
                                <Typography variant="h1" fontSize={11}>
                                    {format(
                                        new Date(
                                            activity?.endDate ?? new Date()
                                        ),
                                        'dd MMM , yyyy'
                                    )}
                                </Typography>
                            </Stack>
                            <Typography variant="body2" fontSize={11}>
                                {daysRemaining()}
                            </Typography>
                        </Stack>
                    )}

                    {getCustomer.isFetching ? (
                        <ActivityLoader />
                    ) : (
                        <Stack
                            bgcolor="background.paper"
                            direction="column"
                            gap={2}
                            p={2}
                            borderRadius={4}
                        >
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                gap={1}
                            >
                                <Chip
                                    label={
                                        <Stack className="flex-vertical">
                                            <OutlinedFlagRounded fontSize="small" />
                                            <Typography
                                                variant="h6"
                                                fontSize={11}
                                            >
                                                {
                                                    EActivityPriority[
                                                        activity?.activityName as keyof typeof EActivityPriority
                                                    ]
                                                }
                                            </Typography>
                                        </Stack>
                                    }
                                    sx={{
                                        borderRadius: 2,
                                        bgcolor: getDividerColor(
                                            EActivityPriority[
                                                activity?.activityName as keyof typeof EActivityPriority
                                            ] ?? 'HIGH'
                                        ),
                                    }}
                                />

                                <Stack
                                    bgcolor={
                                        activity?.status === 'WIP'
                                            ? 'common.darkGreen'
                                            : 'primary.dark'
                                    }
                                    sx={{
                                        px: 1.5,
                                        borderRadius: 6,
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        gap: 0.5,
                                    }}
                                >
                                    <Typography variant="body2">
                                        {activity?.status === 'WIP'
                                            ? 'Work In Progress'
                                            : activity?.status}
                                    </Typography>
                                </Stack>
                            </Stack>

                            {showHideActivityContent.activityTitle && (
                                <Typography variant="h5" fontWeight={700}>
                                    {cardActivityTitle(
                                        activity?.activityName ?? '',
                                        customerData?.fullName ?? ''
                                    )}
                                </Typography>
                            )}

                            {showHideActivityContent.activityDesc && (
                                <Typography variant="body1" fontSize={14}>
                                    {cardActivityDesText(
                                        activity?.activityName ?? '',
                                        customerData?.fullName ?? ''
                                    )}
                                </Typography>
                            )}

                            <Divider />

                            {showHideActivityContent.customerAgentDetail && (
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                >
                                    <Stack direction="column" gap={0.5}>
                                        <Typography
                                            variant="h6"
                                            sx={{
                                                color: 'info.light',
                                                textDecoration: 'underline',
                                            }}
                                        >
                                            {`${customerData?.firstName} ${customerData?.lastName}`}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            fontSize={11}
                                        >
                                            {customerData?.mobileNo}
                                        </Typography>
                                    </Stack>
                                    <IconButton
                                        href={`tel:${customerData?.mobileNo}`}
                                        sx={{
                                            alignItems: 'center',
                                            backgroundColor:
                                                'common.themeBgGreen',
                                            width: '45px',
                                            height: '45px',
                                        }}
                                        disableRipple
                                        className="call"
                                        aria-label="Call"
                                    >
                                        <LocalPhoneOutlined />
                                    </IconButton>
                                </Stack>
                            )}

                            {showHideActivityContent.planProductDetail && (
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                >
                                    <Stack direction="column" gap={0.5}>
                                        <Typography
                                            variant="h6"
                                            color="info.light"
                                            sx={{
                                                color: 'info.light',
                                                textDecoration: 'underline',
                                            }}
                                        >
                                            Plan / Product / Policy
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            fontSize={11}
                                        >
                                            Identification Number (if any)
                                        </Typography>
                                    </Stack>
                                    <IconButton
                                        href={`tel:${customerData?.mobileNo}`}
                                        sx={{
                                            alignItems: 'center',
                                            backgroundColor:
                                                'common.themeBgGreen',
                                            width: '45px',
                                            height: '45px',
                                        }}
                                        disableRipple
                                        className="call"
                                        aria-label="Call"
                                    >
                                        <LocalPhoneOutlined />
                                    </IconButton>
                                </Stack>
                            )}

                            {showHideActivityContent.moreText1 &&
                            activity?.activityName === 'MEETING' ? (
                                <ActivityTimelineSchedule
                                    scheduleData={activity.otherKeyID}
                                />
                            ) : (
                                <Typography variant="body1">
                                    {cardActivitymoreText1(
                                        activity ?? '',
                                        customerData as ICustomerAllDetails,
                                        mandateDetails
                                    )}
                                </Typography>
                            )}

                            {showHideActivityContent.moreText2 && (
                                <Typography variant="body1">
                                    {cardActivitymoreText2(
                                        activity ?? '',
                                        mandateDetails
                                    )}
                                </Typography>
                            )}

                            {showHideActivityContent.assignedBy && (
                                <Typography
                                    variant="h1"
                                    fontSize={11}
                                    color="warning.light"
                                >
                                    Assigned TO YOU by MANAGER NAME
                                </Typography>
                            )}
                        </Stack>
                    )}

                    <Comments activity={activity as IActivityDetails} />

                    <ClosureReschedulingActivity
                        activity={activity as IActivityDetails}
                    />
                </Stack>
            </Stack>
        </ActivityDetaisStyle>
    )
}

const ActivityDetaisStyle = styled(Box)(({ theme }) => ({
    '.card-date-details': {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: theme.palette.common.darkBlue,
        padding: theme.spacing(1.5),
        borderRadius: theme.spacing(6),
    },
    '.flex-vertical': {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing(1),
    },
}))
