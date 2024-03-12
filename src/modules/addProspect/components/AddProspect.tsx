import { yupResolver } from '@hookform/resolvers/yup'
import {
    BorderColorOutlined,
    Close,
    EmailOutlined,
    PhoneOutlined,
} from '@mui/icons-material'
import { LoadingButton, TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Avatar,
    Box,
    Button,
    Card,
    Dialog,
    Divider,
    IconButton,
    Stack,
    Tab,
    Typography,
} from '@mui/material'
import { format } from 'date-fns'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import {
    DateInput,
    DropDown,
    Header,
    RadioButtons,
    TextInput,
    TimeInput,
} from 'src/components'
import { tomorrow } from 'src/modules/addClient/constant'
import { useProspectContext } from 'src/providers/addProspect'
import { getInitials, yup } from 'src/utilities'

const LeftDashedLine = () => (
    <Box
        sx={{
            borderLeft: `1px dashed #FFF`,
            width: '32px',
        }}
    />
)

export const AddProspectPage = () => {
    const { leadData } = useProspectContext()
    const [isInterested, setIsInterested] = useState<boolean>(true)
    const [tabValue, setTabValue] = useState<string>('1')
    const navigate = useNavigate()

    const handleTabChange = (event: React.SyntheticEvent, newValue: string) => {
        setTabValue(newValue)
    }
    const [isParkForLaterOpen, setIsParkForLaterOpen] = useState<boolean>(false)
    const [isDateTimeSaved, setIsDateTimeSaved] = useState<boolean>(false)

    const handleSaveDateTime = () => setIsDateTimeSaved((p) => !p)

    const handleIsParkForLater = () => setIsParkForLaterOpen((p) => !p)

    const parkLaterForm = useForm({
        defaultValues: {
            date: '',
        },
        resolver: yupResolver(
            yup.object().shape({
                date: yup.string().required(),
            })
        ),
    })

    const prospectInputForm = useForm({
        defaultValues: {
            gaugeInterest: '',
            ReasonNotInterested: '',
            additionalComment: '',
            ReasonUnableToReach: '',
            detailedDiscussions: '',
            ReasonCancelledDetailedDiscussion: '',
            DateScheduledDetailedDiscussion: '',
            TimeScheduledDetailedDiscussion: '',
        },
        resolver: yupResolver(
            yup.object().shape({
                gaugeInterest: yup.string().required(),
                ReasonNotInterested: yup
                    .string()
                    .notRequired()
                    .when('gaugeInterest', {
                        is: (value: string) => value === 'ni',
                        then: (schema) =>
                            schema.required(
                                'Select reason for Unable to Reach'
                            ),
                    }),
                additionalComment: yup.string().notRequired(),

                ReasonUnableToReach: yup
                    .string()
                    .notRequired()
                    .when('gaugeInterest', {
                        is: (value: string) => value === 'unableToReach',
                        then: (schema) =>
                            schema.required(
                                'Select reason for Unable to Reach'
                            ),
                    }),
                detailedDiscussions: yup
                    .string()
                    .notRequired()
                    .when('gaugeInterest', {
                        is: (value: string) => value === 'interested',
                        then: (schema) =>
                            schema.required('Select Detailed Discussion'),
                    }),

                ReasonCancelledDetailedDiscussion: yup
                    .string()
                    .notRequired()
                    .when('detailedDiscussions', {
                        is: (value: string) => value === 'cancelled',
                        then: (schema) => schema.required('Select Reason'),
                    }),

                DateScheduledDetailedDiscussion: yup
                    .string()
                    .notRequired()
                    .when('detailedDiscussions', {
                        is: (value: string) => value === 'scheduled',
                        then: (schema) =>
                            schema.required('Select Discussion Date'),
                    }),
                TimeScheduledDetailedDiscussion: yup
                    .string()
                    .notRequired()
                    .when('detailedDiscussions', {
                        is: (value: string) => value === 'scheduled',
                        then: (schema) =>
                            schema.required('Select Discussion Time'),
                    }),
            })
        ),
    })

    const handleParkLaterSubmit = parkLaterForm.handleSubmit((values) => {
        console.log(values)
    })

    const handleProspectInputForm = prospectInputForm.handleSubmit((values) => {
        console.log(values)
    })

    return (
        <Stack>
            <Header
                options={{
                    text: {
                        title: 'Prospect',
                    },
                    icon: {
                        secondary: (
                            <Box
                                component="img"
                                src="/assets/icons/calendar_clock.svg"
                            />
                        ),
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                        secondary: handleIsParkForLater,
                    },
                }}
            />

            <Stack
                flexDirection="row"
                gap={2}
                alignItems="center"
                bgcolor={isInterested ? 'primary.dark' : '#6A2320'}
                p={2}
            >
                <Avatar
                    sx={{
                        bgcolor: isInterested
                            ? 'info.main'
                            : 'common.redWarning',
                        color: 'common.white',
                        fontWeight: '700',
                        width: '60px',
                        height: '60px',
                    }}
                >
                    {getInitials(leadData?.fullName ?? '')}
                </Avatar>
                <Typography variant="h5">{leadData?.fullName}</Typography>
            </Stack>

            <Box sx={{ mb: 8 }}>
                <TabContext value={tabValue}>
                    <TabList
                        onChange={handleTabChange}
                        textColor="secondary"
                        sx={{
                            backgroundColor: isInterested
                                ? 'primary.dark'
                                : '#6A2320',
                            '.MuiTabs-indicator': {
                                height: 4,
                                backgroundColor: 'info.light',
                            },
                        }}
                    >
                        <Tab
                            label="Convert To Client"
                            value="1"
                            sx={{
                                flex: 1,
                                color: 'common.white',
                                px: 1.5,
                                py: 2.5,
                            }}
                        />
                        <Tab
                            label="Comments"
                            value="2"
                            sx={{ flex: 1, color: 'common.white', py: 2.5 }}
                        />
                    </TabList>
                    <TabPanel value="1">
                        <FormProvider {...prospectInputForm}>
                            <Stack gap={3}>
                                <Box>
                                    <Typography variant="h6">
                                        Called to gauge interest?
                                    </Typography>

                                    <Stack flexDirection="row" mt={2}>
                                        <LeftDashedLine />
                                        <Stack
                                            flexDirection="column"
                                            gap={2}
                                            flex={1}
                                        >
                                            <RadioButtons
                                                label=""
                                                divider
                                                variant="light"
                                                options={[
                                                    {
                                                        label: 'Not Interested',
                                                        value: 'ni',
                                                    },
                                                    {
                                                        label: 'Unable to reach',
                                                        value: 'unableToReach',
                                                    },
                                                    {
                                                        label: 'Interested',
                                                        value: 'interested',
                                                    },
                                                ]}
                                                sx={{
                                                    gap: 0,
                                                    p: 1,
                                                }}
                                                {...prospectInputForm.register(
                                                    'gaugeInterest',
                                                    {
                                                        onChange(event) {
                                                            const { value } =
                                                                event.target
                                                            prospectInputForm.setValue(
                                                                'gaugeInterest',
                                                                value
                                                            )
                                                            if (
                                                                value === 'ni'
                                                            ) {
                                                                setIsInterested(
                                                                    false
                                                                )
                                                            } else {
                                                                setIsInterested(
                                                                    true
                                                                )
                                                            }
                                                        },
                                                    }
                                                )}
                                            />
                                            {prospectInputForm.watch(
                                                'gaugeInterest'
                                            ) === 'ni' && (
                                                <>
                                                    <DropDown
                                                        placeholder="Select Occupation"
                                                        options={[
                                                            {
                                                                label: 'Reason 1',
                                                                value: '1',
                                                            },
                                                            {
                                                                label: 'Reason 2',
                                                                value: '2',
                                                            },
                                                            {
                                                                label: 'Reason 3',
                                                                value: '3',
                                                            },
                                                        ]}
                                                        variant="light"
                                                        label="Reason"
                                                        name="ReasonNotInterested"
                                                    />
                                                    <TextInput
                                                        name="additionalComment"
                                                        label="Additional Comments (optional)"
                                                        placeholder="Add Comments"
                                                        variant="light"
                                                    />
                                                </>
                                            )}

                                            {prospectInputForm.watch(
                                                'gaugeInterest'
                                            ) === 'unableToReach' && (
                                                <DropDown
                                                    name="ReasonUnableToReach"
                                                    placeholder="Reason"
                                                    label="Reason"
                                                    variant="light"
                                                    options={[
                                                        {
                                                            label: 'Reason 1',
                                                            value: '1',
                                                        },
                                                        {
                                                            label: 'Reason 2',
                                                            value: '2',
                                                        },
                                                        {
                                                            label: 'Reason 3',
                                                            value: '3',
                                                        },
                                                    ]}
                                                />
                                            )}
                                        </Stack>
                                    </Stack>
                                </Box>

                                {prospectInputForm.watch('gaugeInterest') ===
                                    'interested' && (
                                    <Box>
                                        <Typography variant="h6">
                                            Scheduled a detailed discussion?
                                        </Typography>
                                        <Stack flexDirection="row" mt={2}>
                                            <LeftDashedLine />
                                            <Stack
                                                flexDirection="column"
                                                gap={2}
                                                flex={1}
                                            >
                                                <RadioButtons
                                                    label=""
                                                    divider
                                                    variant="light"
                                                    options={[
                                                        {
                                                            label: 'Cancelled',
                                                            value: 'cancelled',
                                                        },
                                                        {
                                                            label: 'Scheduled',
                                                            value: 'scheduled',
                                                        },
                                                        {
                                                            label: 'Interested (directly)',
                                                            value: 'interested',
                                                        },
                                                    ]}
                                                    {...prospectInputForm.register(
                                                        'detailedDiscussions',
                                                        {
                                                            onChange(event) {
                                                                const {
                                                                    value,
                                                                } = event.target
                                                                prospectInputForm.setValue(
                                                                    'detailedDiscussions',
                                                                    value
                                                                )
                                                                if (
                                                                    value ===
                                                                    'cancelled'
                                                                ) {
                                                                    setIsInterested(
                                                                        false
                                                                    )
                                                                } else {
                                                                    setIsInterested(
                                                                        true
                                                                    )
                                                                }
                                                            },
                                                        }
                                                    )}
                                                    sx={{
                                                        gap: 0,
                                                        p: 1,
                                                    }}
                                                />

                                                {prospectInputForm.watch(
                                                    'detailedDiscussions'
                                                ) === 'cancelled' && (
                                                    <DropDown
                                                        placeholder="Select Reason"
                                                        options={[
                                                            {
                                                                label: 'Reason 1',
                                                                value: '1',
                                                            },
                                                            {
                                                                label: 'Reason 2',
                                                                value: '2',
                                                            },
                                                            {
                                                                label: 'Reason 3',
                                                                value: '3',
                                                            },
                                                        ]}
                                                        variant="light"
                                                        label="Reason"
                                                        value=""
                                                        name="ReasonCancelledDetailedDiscussion"
                                                    />
                                                )}

                                                {prospectInputForm.watch(
                                                    'detailedDiscussions'
                                                ) === 'scheduled' &&
                                                    (isDateTimeSaved ? (
                                                        <>
                                                            <Card
                                                                sx={{
                                                                    p: 1.5,
                                                                    borderRadius: 1,
                                                                }}
                                                            >
                                                                <Stack
                                                                    gap={2}
                                                                    flexDirection="row"
                                                                    alignItems="center"
                                                                    justifyContent="space-between"
                                                                >
                                                                    <Typography>
                                                                        {`${format(
                                                                            new Date(
                                                                                prospectInputForm.getValues(
                                                                                    'DateScheduledDetailedDiscussion'
                                                                                ) ??
                                                                                    ''
                                                                            ),
                                                                            'do MMM, yy'
                                                                        )} | ${format(
                                                                            new Date(
                                                                                prospectInputForm.getValues(
                                                                                    'TimeScheduledDetailedDiscussion'
                                                                                ) ??
                                                                                    ''
                                                                            ),
                                                                            'hh:mm a'
                                                                        )}`}
                                                                    </Typography>
                                                                    <IconButton
                                                                        onClick={
                                                                            handleSaveDateTime
                                                                        }
                                                                    >
                                                                        <BorderColorOutlined />
                                                                    </IconButton>
                                                                </Stack>
                                                            </Card>
                                                            <Typography
                                                                variant="body2"
                                                                sx={{
                                                                    opacity: 0.5,
                                                                }}
                                                            >
                                                                Activity
                                                                reminder
                                                                scheduled.
                                                            </Typography>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <DateInput
                                                                name="DateScheduledDetailedDiscussion"
                                                                minDate={
                                                                    tomorrow
                                                                }
                                                                placeholder="Select Date"
                                                                label="Select Discussion Date"
                                                                variant="light"
                                                            />
                                                            <TimeInput
                                                                label="Select Discussion Time"
                                                                name="TimeScheduledDetailedDiscussion"
                                                                variant="light"
                                                            />
                                                            <Typography
                                                                variant="body2"
                                                                sx={{
                                                                    opacity: 0.5,
                                                                }}
                                                            >
                                                                An activity for
                                                                your above date
                                                                and time will be
                                                                triggered to
                                                                remind you about
                                                                the discussion.
                                                            </Typography>
                                                            <Button
                                                                onClick={
                                                                    handleSaveDateTime
                                                                }
                                                                variant="contained"
                                                                fullWidth
                                                                disabled={
                                                                    prospectInputForm.watch(
                                                                        'DateScheduledDetailedDiscussion'
                                                                    ) === '' ||
                                                                    prospectInputForm.watch(
                                                                        'TimeScheduledDetailedDiscussion'
                                                                    ) === ''
                                                                }
                                                            >
                                                                SAVE DATE AND
                                                                TIME
                                                            </Button>
                                                        </>
                                                    ))}
                                            </Stack>
                                        </Stack>
                                    </Box>
                                )}

                                {prospectInputForm.watch(
                                    'detailedDiscussions'
                                ) === 'interested' && (
                                    <LoadingButton
                                        // loading={}
                                        type="submit"
                                        variant="contained"
                                        onClick={handleProspectInputForm}
                                    >
                                        Add as a Client
                                    </LoadingButton>
                                )}
                            </Stack>
                        </FormProvider>
                    </TabPanel>
                    <TabPanel value="2">
                        <h1>Hello asda</h1>
                    </TabPanel>
                </TabContext>
            </Box>

            <Stack
                flexDirection="row"
                gap={0}
                bgcolor="primary.dark"
                sx={{
                    flexDirection: 'row',
                    gap: 0,
                    position: 'fixed',
                    left: 0,
                    bottom: 0,
                    width: '100%',
                }}
            >
                {leadData?.email ? (
                    <Button
                        sx={{ flex: 1, p: 1.5, gap: 1 }}
                        variant="text"
                        href={`mailto:${leadData.email}`}
                    >
                        <EmailOutlined /> Email
                    </Button>
                ) : null}

                <Divider variant="middle" orientation="vertical" flexItem />

                {leadData?.mobile ? (
                    <Button
                        sx={{ flex: 1, p: 1.5, gap: 1 }}
                        variant="text"
                        href={`tel:${leadData.mobile}`}
                    >
                        <PhoneOutlined /> Call
                    </Button>
                ) : null}
            </Stack>

            <Dialog
                open={isParkForLaterOpen}
                onClose={handleIsParkForLater}
                fullWidth
                PaperProps={{
                    style: {
                        padding: '16px',
                    },
                }}
            >
                <Stack gap={1.5}>
                    <Stack
                        flexDirection="row"
                        justifyContent="space-between"
                        alignItems="center"
                        gap={2}
                    >
                        <Typography variant="h4">Park for Later</Typography>
                        <IconButton onClick={handleIsParkForLater}>
                            <Close />
                        </IconButton>
                    </Stack>
                    <Typography variant="body2" sx={{ opacity: 0.5 }}>
                        Parked leads will be re-assigned to you again at the
                        selected date.
                    </Typography>
                </Stack>

                <FormProvider {...parkLaterForm}>
                    <Stack gap={1.5} mt={3.75}>
                        <DateInput
                            name="date"
                            placeholder="Select Date"
                            minDate={tomorrow}
                            fullWidth
                            disableHighlightToday
                        />
                        <LoadingButton
                            type="submit"
                            variant="contained"
                            color="primary"
                            onClick={handleParkLaterSubmit}
                        >
                            Park this prospect
                        </LoadingButton>
                    </Stack>
                </FormProvider>
            </Dialog>
        </Stack>
    )
}
