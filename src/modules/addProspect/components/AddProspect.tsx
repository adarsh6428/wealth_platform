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
    CircularProgress,
    Container,
    Dialog,
    Divider,
    IconButton,
    Stack,
    Tab,
    Typography,
} from '@mui/material'
import { format } from 'date-fns'
import { FormProvider } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import {
    DateInput,
    DropDown,
    Header,
    RadioButtons,
    TextInput,
    TimeInput,
} from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCustomerContext } from 'src/providers'
import { getInitials } from 'src/utilities'
import { ProspectComments, useCommentProspect, useUpdateProspect } from '..'
import {
    detailProspectShortName,
    detailedDiscussionList,
    gaugeInterestList,
    reasonListNotInterested,
    reasonListUnableReach,
    tomorrow,
} from '../addProspect.constants'

const LeftDashedLine = () => (
    <Box
        sx={{
            borderLeft: `1px dashed #FFF`,
            width: '32px',
        }}
    />
)

export const AddProspectPage = () => {
    const navigate = useNavigate()
    const { customerData } = useCustomerContext()
    const {
        isParkForLaterOpen,
        handleIsParkForLater,
        isInterested,
        setIsInterested,
        tabValue,
        handleTabChange,
        prospectInputForm,
        isDateTimeSaved,
        handleSaveDateTime,
        handleProspectInputForm,
        parkLaterForm,
        handleParkLaterSubmit,
        saveProspectStatusLog,
        handleSaveProspectAsClient,
    } = useUpdateProspect()

    const { getComments, prospectComments } = useCommentProspect()

    const {
        formState: { isValid },
    } = prospectInputForm
    const { isMobile, isDesktop } = useViewPort()
    return (
        <Container sx={{ px: 0 }}>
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
                                    alt="calendar_clock"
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
                        {getInitials(customerData?.fullName ?? 'Abcd')}
                    </Avatar>
                    <Typography variant="h5">
                        {customerData?.fullName}
                    </Typography>
                </Stack>

                <Box sx={{ mb: 16 }}>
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
                                aria-label="toggle prospect"
                                aria-expanded="false"
                            />
                            <Tab
                                label={`Comments (${prospectComments?.length ?? 0})`}
                                value="2"
                                sx={{ flex: 1, color: 'common.white', py: 2.5 }}
                                aria-label="toggle prospect"
                                aria-expanded="false"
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
                                                    options={gaugeInterestList}
                                                    sx={{
                                                        gap: 0,
                                                        p: 1,
                                                    }}
                                                    {...prospectInputForm.register(
                                                        'gaugeInterest',
                                                        {
                                                            onChange(event) {
                                                                const {
                                                                    value,
                                                                } = event.target
                                                                prospectInputForm.setValue(
                                                                    'gaugeInterest',
                                                                    value
                                                                )
                                                                if (
                                                                    value ===
                                                                    detailProspectShortName.notInterested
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
                                                ) ===
                                                    detailProspectShortName.notInterested && (
                                                    <>
                                                        <DropDown
                                                            placeholder="Select Reason"
                                                            options={reasonListNotInterested.map(
                                                                (item) => ({
                                                                    label: item,
                                                                    value: item,
                                                                })
                                                            )}
                                                            variant="light"
                                                            label="Reason"
                                                            name="ReasonNotInterested"
                                                        />
                                                        <TextInput
                                                            name="additionalComment"
                                                            label="Additional Comments (optional)"
                                                            placeholder="Add Comments"
                                                            variant="light"
                                                            multiline
                                                            maxRows="4"
                                                        />
                                                    </>
                                                )}

                                                {prospectInputForm.watch(
                                                    'gaugeInterest'
                                                ) ===
                                                    detailProspectShortName.unableToReach && (
                                                    <DropDown
                                                        name="ReasonUnableToReach"
                                                        placeholder="Reason"
                                                        label="Reason"
                                                        variant="light"
                                                        options={reasonListUnableReach.map(
                                                            (item) => ({
                                                                label: item,
                                                                value: item,
                                                            })
                                                        )}
                                                    />
                                                )}
                                            </Stack>
                                        </Stack>
                                    </Box>

                                    {prospectInputForm.watch(
                                        'gaugeInterest'
                                    ) ===
                                        detailProspectShortName.interested && (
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
                                                        options={
                                                            detailedDiscussionList
                                                        }
                                                        {...prospectInputForm.register(
                                                            'detailedDiscussions',
                                                            {
                                                                onChange(
                                                                    event
                                                                ) {
                                                                    const {
                                                                        value,
                                                                    } =
                                                                        event.target
                                                                    prospectInputForm.setValue(
                                                                        'detailedDiscussions',
                                                                        value
                                                                    )
                                                                    if (
                                                                        value ===
                                                                        detailProspectShortName.cancelled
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
                                                    ) ===
                                                        detailProspectShortName.cancelled && (
                                                        <DropDown
                                                            placeholder="Select Reason"
                                                            options={reasonListNotInterested.map(
                                                                (item) => ({
                                                                    label: item,
                                                                    value: item,
                                                                })
                                                            )}
                                                            variant="light"
                                                            label="Reason"
                                                            value=""
                                                            name="ReasonCancelledDetailedDiscussion"
                                                        />
                                                    )}

                                                    {prospectInputForm.watch(
                                                        'detailedDiscussions'
                                                    ) ===
                                                        detailProspectShortName.scheduled &&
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
                                                                            aria-label="border-color"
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
                                                                    placeholder="Select Discussion Time"
                                                                    name="TimeScheduledDetailedDiscussion"
                                                                    variant="light"
                                                                />
                                                                <Typography
                                                                    variant="body2"
                                                                    sx={{
                                                                        opacity: 0.5,
                                                                    }}
                                                                >
                                                                    An activity
                                                                    for your
                                                                    above date
                                                                    and time
                                                                    will be
                                                                    triggered to
                                                                    remind you
                                                                    about the
                                                                    discussion.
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
                                                                        ) ===
                                                                            null ||
                                                                        prospectInputForm.watch(
                                                                            'TimeScheduledDetailedDiscussion'
                                                                        ) ===
                                                                            null
                                                                    }
                                                                >
                                                                    SAVE DATE
                                                                    AND TIME
                                                                </Button>
                                                            </>
                                                        ))}
                                                </Stack>
                                            </Stack>
                                        </Box>
                                    )}

                                    {prospectInputForm.watch(
                                        'detailedDiscussions'
                                    ) === detailProspectShortName.interested &&
                                    prospectInputForm.watch('gaugeInterest') ===
                                        detailProspectShortName.interested ? (
                                        <LoadingButton
                                            // loading={}
                                            variant="contained"
                                            onClick={handleSaveProspectAsClient}
                                        >
                                            Add as a Client
                                        </LoadingButton>
                                    ) : null}
                                </Stack>
                            </FormProvider>
                        </TabPanel>
                        <TabPanel value="2">
                            {getComments.isLoading ? (
                                <CircularProgress />
                            ) : (
                                <ProspectComments />
                            )}
                        </TabPanel>
                    </TabContext>
                </Box>

                <Box
                    sx={{
                        position: 'fixed',
                        left: isDesktop ? 'auto' : 0,
                        bottom: 0,
                        width: isMobile ? '100%' : '1150px',
                        backgroundColor: 'common.black',
                    }}
                >
                    <Stack
                        flexDirection="row"
                        gap={0}
                        bgcolor="primary.dark"
                        sx={{
                            flexDirection: 'row',
                            gap: 0,
                            width: '100%',
                        }}
                    >
                        {customerData?.emailId ? (
                            <Button
                                sx={{ flex: 1, p: 1.5, gap: 1 }}
                                variant="text"
                                href={`mailto:${customerData.emailId}`}
                                aria-label="email"
                            >
                                <EmailOutlined /> Email
                            </Button>
                        ) : null}

                        <Divider
                            variant="middle"
                            orientation="vertical"
                            flexItem
                        />

                        {customerData?.mobileNo ? (
                            <Button
                                sx={{ flex: 1, p: 1.5, gap: 1 }}
                                variant="text"
                                href={`tel:${customerData.mobileNo}`}
                                aria-label="phone"
                            >
                                <PhoneOutlined /> Call
                            </Button>
                        ) : null}
                    </Stack>
                    <Box sx={{ p: 2 }}>
                        <LoadingButton
                            loading={saveProspectStatusLog.isLoading}
                            fullWidth
                            type="submit"
                            variant="contained"
                            disabled={
                                !isValid ||
                                (prospectInputForm.watch(
                                    'detailedDiscussions'
                                ) === detailProspectShortName.interested &&
                                    prospectInputForm.watch('gaugeInterest') ===
                                        detailProspectShortName.interested) ||
                                (prospectInputForm.watch(
                                    'detailedDiscussions'
                                ) === detailProspectShortName.scheduled &&
                                    !isDateTimeSaved)
                            }
                            onClick={handleProspectInputForm}
                        >
                            Save Details
                        </LoadingButton>
                    </Box>
                </Box>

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
        </Container>
    )
}
