import {
    ArrowForward,
    HelpOutlineOutlined,
    LocalPhoneOutlined,
    OutlinedFlagRounded,
} from '@mui/icons-material'
import {
    Box,
    Chip,
    Divider,
    Drawer,
    IconButton,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { differenceInDays, format } from 'date-fns'
import { useSearchParams } from 'react-router-dom'
import { Header } from 'src/components'
import {
    cardActivityDesText,
    cardActivityTitle,
    cardActivitymoreText1,
    handleShowHideContent,
} from 'src/modules/Home'
import { IActivityDetails, ICustomerAllDetails, Nullable } from 'src/utilities'
import { ActivityLoader, useActivityDetails } from '../..'
import { Comments } from '../Common/ActivityComment'
import { ClosureReschedulingActivity } from './ClosureReschedulingActivity'

interface ActivityDetailsProps {
    allActivities: Nullable<IActivityDetails[]>
    priority: 'HIGH' | 'MEDIUM' | 'LOW'
    color?: string
}

export const AgentActivityDetails = ({
    allActivities,
    color,
    priority,
}: ActivityDetailsProps) => {
    const [searchParam, setSearchParam] = useSearchParams()

    const handleClose = () => {
        const params = new URLSearchParams(searchParam)
        params.delete('agent-activity')
        setSearchParam(params)
    }

    const activity = allActivities?.find(
        (item) => item.id === searchParam.get('agent-activity')
    )

    const daysRemaining = () => {
        if (activity?.endDate) {
            const days = differenceInDays(
                new Date(activity?.endDate),
                new Date()
            )
            if (days >= 0) {
                return `${days} Days Left`
            }
            return 'Due Date Passed'
        }
        return 'Due Today'
    }

    const showHideActivityContent = handleShowHideContent(
        activity?.activityName ?? ''
    )

    const { customerData, getCustomer } = useActivityDetails({
        activity,
    })

    console.log(activity)

    return (
        <Drawer
            PaperProps={{
                sx: {
                    width: '100%',
                    maxWidth: '600px',
                    backgroundColor: 'background.default',
                },
            }}
            open={!!searchParam.get('agent-activity')}
            onClose={() => handleClose()}
            anchor="right"
            sx={{
                '& > .MuiBackdrop-root': {
                    background: 'none',
                },
            }}
        >
            <Header
                options={{
                    text: {
                        title: activity?.taskHeading ?? 'Activity Details',
                    },
                    iconAction: {
                        primary: () => handleClose(),
                    },
                    icon: {
                        secondary: <HelpOutlineOutlined />,
                    },
                }}
            />
            <ActivityDetaisStyle>
                <Stack>
                    <Stack p={2} direction="column" gap={2} minHeight="100dvh">
                        {showHideActivityContent.dateFromTo && (
                            <Stack className="card-date-details">
                                <Stack className="flex-vertical">
                                    <Typography variant="h1" fontSize={11}>
                                        {format(
                                            new Date(
                                                activity?.startDate ??
                                                    new Date()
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
                                                    {priority}
                                                </Typography>
                                            </Stack>
                                        }
                                        sx={{
                                            borderRadius: 2,
                                            bgcolor: color,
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
                                                    'common.themeBgBlue',
                                                width: '45px',
                                                height: '45px',
                                            }}
                                            disableRipple
                                            className="call"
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
                                                    'common.themeBgBlue',
                                                width: '45px',
                                                height: '45px',
                                            }}
                                            disableRipple
                                            className="call"
                                        >
                                            <LocalPhoneOutlined />
                                        </IconButton>
                                    </Stack>
                                )}

                                {showHideActivityContent.moreText1 && (
                                    <Typography variant="body1">
                                        {cardActivitymoreText1(
                                            activity?.activityName ?? '',
                                            customerData as ICustomerAllDetails
                                        )}
                                    </Typography>
                                )}

                                {showHideActivityContent.moreText2 && (
                                    <Typography variant="body1">
                                        More Details 2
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
        </Drawer>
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
