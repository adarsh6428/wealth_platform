import {
    AddCommentOutlined,
    ArrowForward,
    AttachFile,
    HelpOutlineOutlined,
    LocalPhoneOutlined,
    OutlinedFlagRounded,
} from '@mui/icons-material'
import {
    Button,
    Card,
    Chip,
    CircularProgress,
    Divider,
    Drawer,
    IconButton,
    Stack,
    TextField,
    Typography,
    useTheme,
} from '@mui/material'
import { differenceInDays, differenceInYears, format } from 'date-fns'
import { Fragment, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ButtonContainer, Header } from 'src/components'
import { IActivityDetails, Nullable, TakeActionMasters } from 'src/utilities'
import { useActivityDetails } from '..'

interface ActivityDetailsProps {
    activity: Nullable<IActivityDetails>

    priority: 'HIGH' | 'MEDIUM' | 'LOW'
    color?: string
}

interface TakeActionCardProps {
    open: boolean
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
    name: string
    takeActionMasters: TakeActionMasters
}

const TakeActionCard = ({
    open,
    setOpen,
    name,
    takeActionMasters,
}: TakeActionCardProps) => {
    const theme = useTheme()
    return (
        <Drawer
            open={open}
            onClose={() => setOpen(false)}
            anchor="bottom"
            sx={{
                zIndex: '1500',
            }}
            PaperProps={{
                sx: {
                    borderRadius: 4,
                    m: 2,
                },
            }}
        >
            <Stack
                bgcolor={theme.palette.background.paper}
                textAlign="center"
                gap={2}
                p={2}
                direction="column"
            >
                <Typography variant="h5">Take Action</Typography>
                <Stack direction="column" gap={1}>
                    {takeActionMasters[
                        name as keyof typeof takeActionMasters
                    ]?.map((item, index) => (
                        <Fragment key={item.label}>
                            {index !== 0 && <Divider />}
                            <Button
                                variant="text"
                                onClick={item.action}
                                sx={{
                                    p: 0,
                                    color:
                                        item.label === 'Close Activity'
                                            ? 'error.main'
                                            : 'info.light',
                                }}
                            >
                                {item.label}
                            </Button>
                        </Fragment>
                    ))}
                </Stack>
            </Stack>
        </Drawer>
    )
}
export const ActivityDetails = ({
    activity,

    color,
    priority,
}: ActivityDetailsProps) => {
    const [isAddCommentOpen, setIsAddCommentOpen] = useState(false)
    const [showTakeActionOptions, setShowTakeActionOptions] = useState(false)
    const theme = useTheme()
    const [searchParam, setSearchParam] = useSearchParams()
    const handleClose = () => {
        const params = new URLSearchParams(searchParam)
        params.delete('activity')
        setSearchParam(params)
        setIsAddCommentOpen(false)
        setShowTakeActionOptions(false)
    }

    const { takeActionMasters, customerData, getCustomer } = useActivityDetails(
        {
            activity,
            handleClose,
        }
    )
    const isBirthday = activity?.activityName === 'BIRTHDAY_GREETINGS'

    const daysRemaining =
        !isBirthday && activity?.endDate
            ? `${differenceInDays(
                  new Date(activity?.endDate),
                  new Date()
              )} Days Left`
            : 'Due Today'
    const name = activity?.taskSubHeading?.slice(
        0,
        activity?.taskSubHeading?.indexOf('|')
    )
    const phoneNumber = activity?.id?.slice(
        Number(activity?.id?.indexOf('_')) + 1,
        activity?.id?.length
    )

    return (
        <Drawer
            PaperProps={{
                sx: {
                    width: '100%',
                    backgroundColor: theme.palette.background.default,
                },
            }}
            open={!!searchParam.get('activity')}
            onClose={() => handleClose()}
            anchor="right"
        >
            <Header
                options={{
                    text: {
                        title: 'Activity Details',
                    },
                    iconAction: {
                        primary: () => handleClose(),
                    },
                    icon: {
                        secondary: <HelpOutlineOutlined />,
                    },
                }}
            />
            <Stack p={2} direction="column" gap={2} minHeight="100dvh">
                <Stack direction="row" justifyContent="space-between">
                    <Stack direction="row" alignItems="center">
                        <Typography variant="h1" fontSize={11}>
                            {format(
                                new Date(activity?.startDate ?? new Date()),
                                'dd MMM , yyyy'
                            )}
                        </Typography>
                        {activity?.endDate && !isBirthday && (
                            <Stack direction="row" alignItems="center">
                                <ArrowForward fontSize="small" />
                                <Typography variant="h1" fontSize={11}>
                                    {format(
                                        new Date(activity.endDate),
                                        'dd MMM , yyyy'
                                    )}
                                </Typography>
                            </Stack>
                        )}
                    </Stack>
                    <Typography variant="body2" fontSize={11}>
                        {daysRemaining}
                    </Typography>
                </Stack>

                {isBirthday && getCustomer.isFetching ? (
                    <CircularProgress
                        size={40}
                        color="secondary"
                        sx={{ alignSelf: 'center' }}
                    />
                ) : (
                    <Card
                        sx={{ display: 'grid', gap: 2, p: 2, borderRadius: 4 }}
                    >
                        <Stack direction="row" justifyContent="space-between">
                            <Chip
                                label="OPEN"
                                color="info"
                                sx={{ fontWeight: 700, borderRadius: 4 }}
                            />

                            <Chip
                                label={
                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        gap={0.5}
                                    >
                                        <OutlinedFlagRounded fontSize="small" />
                                        <Typography variant="h6" fontSize={11}>
                                            {priority}
                                        </Typography>
                                    </Stack>
                                }
                                sx={{
                                    borderRadius: 2,
                                    bgcolor: color,
                                }}
                            />
                        </Stack>
                        <Typography variant="h5" fontWeight={700}>
                            {activity?.taskHeading}
                        </Typography>
                        {!isBirthday && (
                            <Typography variant="body1" fontSize={11}>
                                {activity?.taskDescription}
                            </Typography>
                        )}
                        <Stack direction="row" justifyContent="space-between">
                            <Stack direction="column" gap={0.5}>
                                <Typography variant="h6">{name}</Typography>
                                <Typography variant="body2" fontSize={11}>
                                    {phoneNumber}
                                </Typography>
                            </Stack>
                            <IconButton
                                sx={{
                                    alignItems: 'center',
                                    backgroundColor: 'common.themeBgBlue',
                                    width: '45px',
                                    height: '45px',
                                }}
                                disableRipple
                            >
                                <LocalPhoneOutlined />
                            </IconButton>
                        </Stack>
                        {isBirthday && customerData && (
                            <Typography variant="h6">
                                Turned{' '}
                                {differenceInYears(
                                    new Date(),
                                    new Date(customerData?.dob)
                                )}{' '}
                                Today
                            </Typography>
                        )}
                    </Card>
                )}

                <Stack direction="row" justifyContent="space-between">
                    <Typography variant="h6">No Comments yet</Typography>
                    <IconButton
                        sx={{ alignItems: 'center', p: 0 }}
                        onClick={() => setIsAddCommentOpen(true)}
                    >
                        <AddCommentOutlined />
                    </IconButton>
                </Stack>
                <TakeActionCard
                    name={activity?.activityName ?? ''}
                    open={showTakeActionOptions}
                    setOpen={setShowTakeActionOptions}
                    takeActionMasters={takeActionMasters}
                />
            </Stack>
            <ButtonContainer noBackground>
                <Button
                    fullWidth
                    onClick={() => setShowTakeActionOptions(true)}
                    variant="contained"
                >
                    Take Action
                </Button>
            </ButtonContainer>

            <Drawer
                open={isAddCommentOpen}
                onClose={() => setIsAddCommentOpen(false)}
                anchor="bottom"
                sx={{
                    zIndex: '1500',
                }}
                PaperProps={{
                    style: {
                        borderRadius: '20px',
                        margin: '16px',
                    },
                }}
            >
                <Card>
                    <TextField
                        InputProps={{
                            endAdornment: <AttachFile />,
                            sx: {
                                position: 'sticky',
                                borderRadius: '20px',
                            },
                        }}
                        fullWidth
                    />
                </Card>
            </Drawer>
        </Drawer>
    )
}
