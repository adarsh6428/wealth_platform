import {
    ArrowBack,
    CheckCircle,
    ChevronRight,
    Close,
    FilterList,
    KeyboardArrowDown,
    Notifications,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    DialogTitle,
    Divider,
    Drawer,
    FormControl,
    IconButton,
    MenuItem,
    Select,
    SelectChangeEvent,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { DateInput } from 'src/components'
import { useViewPort } from 'src/hooks'

export const Notification = () => {
    const navigate = useNavigate()
    const { isMobile } = useViewPort()
    const [fillterDialogOpen, setFillterDialogOpen] = useState(false)
    const [age, setAge] = useState('')
    const [readNotification, setReadNotification] = useState(false)
    const [activeBtn, setActiveBtn] = useState('ALL')
    const handleChange = (event: SelectChangeEvent) => {
        setAge(event.target.value)
    }
    const form = useForm({
        // defaultValues: {
        //     fromDate: formData?.fromDate,
        //     toDate: formData?.toDate,
        //     transactionType: 0,
        //     purpose: 0,
        // },
        // resolver: yupResolver(
        //     yup.object({
        //         fromDate: yup.date().required('Required Field'),
        //         toDate: yup.date().required('Required Field'),
        //     })
        // ),
    })

    return (
        <StyledNotification>
            {isMobile ? (
                <Box className="header">
                    <IconButton onClick={() => navigate(-1)}>
                        <ArrowBack />
                    </IconButton>
                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h5">Notifications</Typography>
                        <Typography className="sm-text-gray">
                            Last refreshed just now
                        </Typography>
                    </Box>
                    <IconButton onClick={() => setFillterDialogOpen(true)}>
                        <FilterList />
                    </IconButton>
                </Box>
            ) : (
                <Box className="header">
                    <Box>
                        <Typography variant="h5">Notifications</Typography>
                        <Typography className="sm-text-gray">
                            Last refreshed just now
                        </Typography>
                    </Box>

                    <Stack flexDirection="row">
                        <IconButton onClick={() => setFillterDialogOpen(true)}>
                            <FilterList />
                        </IconButton>
                        <Divider
                            orientation="vertical"
                            sx={{ height: 20, mt: 1.8 }}
                        />
                        <IconButton onClick={() => navigate(-1)}>
                            <Close />
                        </IconButton>
                    </Stack>
                </Box>
            )}

            <Box p={2} mt={8}>
                <Stack flexDirection="row" gap={2}>
                    <Button
                        sx={{
                            background:
                                activeBtn === 'ALL' ? '#0A5F75' : '#1A2A30',
                        }}
                        onClick={() => {
                            setReadNotification(true)
                            setActiveBtn('ALL')
                        }}
                    >
                        ALL
                    </Button>
                    <Button
                        sx={{
                            background:
                                activeBtn === 'UNREAD' ? '#0A5F75' : '#1A2A30',
                        }}
                        onClick={() => {
                            setReadNotification(false)
                            setActiveBtn('UNREAD')
                        }}
                    >
                        UNREAD
                    </Button>
                </Stack>
            </Box>

            {/* <Stack
                direction="row"
                gap={1}
                overflow="scroll"
                sx={{
                    '::-webkit-scrollbar': {
                        display: 'none',
                    },
                    'msOverflow-style': 'none',
                    scrollbarWidth: 'none',
                }}
                mt={8}
                p={2}
            >
                <Stack
                    direction="row"
                    gap={1}
                    bgcolor="primary.dark"
                    borderRadius={5}
                    px={2}
                    py={1}
                    alignItems="center"
                    flexWrap="nowrap"
                    whiteSpace="nowrap"
                >
                    <Typography>23-Nov to 24-Dec</Typography>
                    <Close fontSize="small" />
                </Stack>
                <Stack
                    direction="row"
                    gap={1}
                    bgcolor="primary.dark"
                    borderRadius={5}
                    px={2}
                    py={1}
                    alignItems="center"
                    flexWrap="nowrap"
                    whiteSpace="nowrap"
                >
                    <Typography>4 Types</Typography>
                    <Close fontSize="small" />
                </Stack>
            </Stack> */}

            {readNotification ? (
                <Box>
                    <Box sx={{ display: 'flex', p: 2, textAlign: 'center' }}>
                        <Box className="vertical-line" />
                        <Box sx={{ px: 2, mt: -1.2 }}>
                            <Typography>Today</Typography>
                        </Box>
                        <Box className="vertical-line" />
                    </Box>

                    <Card sx={{ p: 2 }}>
                        <Stack flexDirection="row">
                            <Box className="dot-point" />
                            <Box>
                                <Stack
                                    flexDirection="row"
                                    justifyContent="space-between"
                                >
                                    <Typography>Payment Failed</Typography>
                                    <Typography>12:05 PM</Typography>
                                </Stack>
                                <Stack
                                    flexDirection="row"
                                    justifyContent="space-between"
                                    sx={{ pt: 1 }}
                                >
                                    <Typography>
                                        Payment failed for Priyansh’s Life
                                        Insurance Purchase.
                                    </Typography>
                                    <IconButton>
                                        <ChevronRight className="icon-color" />
                                    </IconButton>
                                </Stack>
                            </Box>
                        </Stack>
                    </Card>

                    <Card sx={{ p: 2, mt: 2 }}>
                        <Stack flexDirection="row">
                            <Box className="dot-point" />
                            <Box>
                                <Stack
                                    flexDirection="row"
                                    justifyContent="space-between"
                                >
                                    <Typography>New Lead Assignment</Typography>
                                    <Typography>12:05 PM</Typography>
                                </Stack>
                                <Stack
                                    flexDirection="row"
                                    justifyContent="space-between"
                                    sx={{ pt: 1 }}
                                >
                                    <Typography>
                                        Payment failed for Priyansh’s Life
                                        Insurance Purchase.
                                    </Typography>
                                    <IconButton>
                                        <ChevronRight className="icon-color" />
                                    </IconButton>
                                </Stack>
                            </Box>
                        </Stack>
                    </Card>

                    <Box sx={{ display: 'flex', p: 2, textAlign: 'center' }}>
                        <Box className="vertical-line" />
                        <Box sx={{ px: 2, mt: -1.2, width: '100%' }}>
                            <Typography>14-APR-23</Typography>
                        </Box>
                        <Box className="vertical-line" />
                    </Box>

                    <Card sx={{ p: 2, mt: 2 }}>
                        <Stack flexDirection="row">
                            <Box className="dot-point" />
                            <Box>
                                <Stack
                                    flexDirection="row"
                                    justifyContent="space-between"
                                >
                                    <Typography>New Lead Assignment</Typography>
                                    <Typography>12:05 PM</Typography>
                                </Stack>
                                <Stack
                                    flexDirection="row"
                                    justifyContent="space-between"
                                    sx={{ pt: 1 }}
                                >
                                    <Typography>
                                        Payment failed for Priyansh’s Life
                                        Insurance Purchase.
                                    </Typography>
                                    <IconButton>
                                        <ChevronRight className="icon-color" />
                                    </IconButton>
                                </Stack>
                            </Box>
                        </Stack>
                    </Card>
                    <Box sx={{ display: 'flex', p: 2, textAlign: 'center' }}>
                        <Box className="vertical-line" />
                        <Box sx={{ px: 2, mt: -1.2, width: '100%' }}>
                            <Typography>16-APR-23</Typography>
                        </Box>
                        <Box className="vertical-line" />
                    </Box>
                    <Box sx={{ p: 3, background: 'black' }}>
                        <Stack flexDirection="row" gap={1}>
                            <IconButton>
                                <Notifications />
                            </IconButton>
                            <Typography sx={{ pt: 1, opacity: 0.7 }}>
                                No notifications on this day
                            </Typography>
                        </Stack>
                    </Box>
                    <Box sx={{ display: 'flex', p: 2, textAlign: 'center' }}>
                        <Box className="vertical-line" />
                        <Box sx={{ px: 2, mt: -1.2, width: '100%' }}>
                            <Typography>18-APR-23</Typography>
                        </Box>
                        <Box className="vertical-line" />
                    </Box>
                    <Card sx={{ p: 2, mt: 2 }}>
                        <Stack flexDirection="row">
                            <Box className="dot-point" />
                            <Box>
                                <Stack
                                    flexDirection="row"
                                    justifyContent="space-between"
                                >
                                    <Typography>New Lead Assignment</Typography>
                                    <Typography>12:05 PM</Typography>
                                </Stack>
                                <Stack
                                    flexDirection="row"
                                    justifyContent="space-between"
                                    sx={{ pt: 1 }}
                                >
                                    <Typography>
                                        Payment failed for Priyansh’s Life
                                        Insurance Purchase.
                                    </Typography>
                                    <IconButton>
                                        <ChevronRight className="icon-color" />
                                    </IconButton>
                                </Stack>
                            </Box>
                        </Stack>
                    </Card>

                    <Card className="flex-container" sx={{ p: 3, mt: 2 }}>
                        <Typography
                            className="icon-color"
                            variant="h5"
                            sx={{ pt: 0.5 }}
                        >
                            SEE OLDER NOTIFICATIONS
                        </Typography>
                        <IconButton>
                            <KeyboardArrowDown className="icon-color" />
                        </IconButton>
                    </Card>
                </Box>
            ) : (
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        minHeight: '80vh',
                        textAlign: 'center',
                        px: 3,
                    }}
                >
                    <CheckCircle
                        className="doneIcon"
                        sx={{ fontSize: '55px' }}
                    />
                    <Typography variant="h5">
                        Great, you’re all caught up!
                    </Typography>
                    <Typography>
                        You’ve taken actions on all the recent notifications.
                    </Typography>
                </Box>
            )}

            <Drawer
                anchor="right"
                open={fillterDialogOpen}
                onClose={() => setFillterDialogOpen(false)}
                PaperProps={{
                    sx: {
                        width: '100%',
                        maxWidth: '520px',
                        background: '#09161C',
                    },
                }}
            >
                <Box sx={{ position: 'relative', height: '100Vh' }}>
                    <DialogTitle
                        component={Stack}
                        direction="row"
                        alignItems="center"
                        gap={2}
                        justifyContent="space-between"
                        position="sticky"
                        top={0}
                        zIndex={100}
                        border={0}
                        sx={{ background: '#1A2A30' }}
                    >
                        <Typography variant="h6" className="text-content">
                            Filter - Notifications
                        </Typography>
                        <IconButton onClick={() => setFillterDialogOpen(false)}>
                            <Close />
                        </IconButton>
                    </DialogTitle>
                    <Box>
                        <Typography p={2} fontWeight={700}>
                            Notification Type
                        </Typography>
                        <FormControl sx={{ width: '100%' }}>
                            <Select
                                value={age}
                                onChange={handleChange}
                                displayEmpty
                                inputProps={{ 'aria-label': 'Without label' }}
                                sx={{ mx: 2, background: '#1A2A30' }}
                            >
                                <MenuItem value="">
                                    <em>None</em>
                                </MenuItem>
                                <MenuItem value={10}>Ten</MenuItem>
                                <MenuItem value={20}>Twenty</MenuItem>
                                <MenuItem value={30}>Thirty</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>

                    <FormProvider {...form}>
                        <Box px={2}>
                            <DateInput
                                variant="light"
                                name="fromDate"
                                label="From Date"
                                fullWidth
                            />
                            <DateInput
                                variant="light"
                                name="toDate"
                                label="To Date"
                                fullWidth
                            />
                            <Typography>Period of 31 days selected</Typography>
                        </Box>
                    </FormProvider>
                    <Box
                        sx={{
                            left: '0',
                            right: '0',
                            position: 'absolute',
                            bottom: '0',
                        }}
                    >
                        <Stack
                            flexDirection="row"
                            justifyContent="space-between"
                            p={2}
                            sx={{ background: '#0F172A' }}
                        >
                            <Button sx={{ background: 'none', opacity: 0.6 }}>
                                RESET FILTERS
                            </Button>
                            <Button>APPLY FILTER</Button>
                        </Stack>
                    </Box>
                </Box>
            </Drawer>
        </StyledNotification>
    )
}

const StyledNotification = styled(Stack)(({ theme }) => ({
    '.header': {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '7px 10px',
        backgroundColor: theme.palette.background.paper,
        position: 'fixed',
        zIndex: 100,
        width: '100%',
    },
    '.vertical-line': {
        borderTop: `2px solid ${theme.palette.info.light}`,
        width: '100%',
        mt: 2.3,
    },
    '.bg-card': {
        background: '#1A2A30',
    },
    '.icon-color': {
        color: theme.palette.info.light,
    },
    '.flex-container': {
        display: 'flex',
        justifyContent: 'center',
    },
    '.dot-point': {
        backgroundColor: theme.palette.info.light,
        width: '16px',
        height: '13px',
        borderRadius: '100%',
        margin: '5px 10px',
    },
    '.sm-text-gray': {
        fontSize: '11px',
        fontWeight: '400',
        color: theme.palette.common.lightgrey,
    },
    '.doneIcon': {
        color: theme.palette.common.greenWarm,
    },
}))
