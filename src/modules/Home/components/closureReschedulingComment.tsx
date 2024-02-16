import { ExpandLess, ExpandMore } from '@mui/icons-material'
import {
    Timeline,
    TimelineConnector,
    TimelineContent,
    TimelineDot,
    TimelineItem,
    TimelineSeparator,
    timelineItemClasses,
} from '@mui/lab'
import {
    Box,
    Card,
    Chip,
    Collapse,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { SetStateAction } from 'react'

export const ClosureReschedulingComment = ({
    isClosureCommentRequestOpen,
    setIsClosureCommentRequestOpen,
    isReschedulingRequestOpen,
    setIsReschedulingRequestOpen,
}: {
    isClosureCommentRequestOpen: boolean
    setIsClosureCommentRequestOpen: React.Dispatch<SetStateAction<boolean>>
    isReschedulingRequestOpen: boolean
    setIsReschedulingRequestOpen: React.Dispatch<SetStateAction<boolean>>
}) => (
    <>
        <Stack flexDirection="row" gap={0.5}>
            <Box
                justifyContent="center"
                component="img"
                src="/assets/icons/closure_request.svg"
            />
            <Typography variant="h5">Closure Request</Typography>
        </Stack>
        <SecondaryComment
            isOpen={isClosureCommentRequestOpen}
            handleOpenClose={setIsClosureCommentRequestOpen}
        />

        <Stack flexDirection="row" gap={0.5}>
            <Box
                justifyContent="center"
                component="img"
                src="/assets/icons/closure_request.svg"
            />
            <Typography variant="h5">Closure Request</Typography>
        </Stack>
        <SecondaryComment
            isOpen={isReschedulingRequestOpen}
            handleOpenClose={setIsReschedulingRequestOpen}
        />
    </>
)

const SecondaryComment = ({
    isOpen,
    handleOpenClose,
}: {
    isOpen: boolean
    handleOpenClose: React.Dispatch<SetStateAction<boolean>>
}) => (
    <Card>
        <Timeline
            sx={{
                [`& .${timelineItemClasses.root}:before`]: {
                    flex: 0,
                    p: 0,
                    paddingLeft: 1,
                },
            }}
        >
            <TimelineItem>
                <TimelineSeparator>
                    <TimelineDot
                        sx={{
                            backgroundColor: '#5ecc76',
                            padding: '6px',
                        }}
                    />
                    <TimelineConnector sx={{ backgroundColor: 'info.light' }} />
                </TimelineSeparator>
                <TimelineContent>
                    <Stack gap={1}>
                        <Stack
                            flexDirection="row"
                            alignItems="center"
                            justifyContent="space-between"
                        >
                            <Typography variant="h6">Rajesh Kumar</Typography>
                            <Typography variant="body2" fontSize="11px">
                                Today, 12:56 PM
                            </Typography>
                        </Stack>

                        <Box>
                            <Chip
                                label="APPROVED"
                                sx={{
                                    backgroundColor: 'success.light',
                                }}
                            />
                        </Box>

                        <Typography variant="body2" sx={{ opacity: '0.7' }}>
                            Approving this now, thanks!
                        </Typography>
                    </Stack>
                </TimelineContent>
            </TimelineItem>
            <Collapse in={isOpen}>
                <TimelineItem>
                    <TimelineSeparator>
                        <TimelineDot
                            sx={{
                                backgroundColor: '#0E86A6',
                                padding: '6px',
                            }}
                        />
                        <TimelineConnector
                            sx={{
                                backgroundColor: 'info.light',
                            }}
                        />
                    </TimelineSeparator>
                    <TimelineContent>
                        <Stack gap={1}>
                            <Stack
                                flexDirection="row"
                                alignItems="center"
                                justifyContent="space-between"
                            >
                                <Typography variant="h6">You</Typography>
                                <Typography variant="body2" fontSize="11px">
                                    25-Jan-23, 12:56 PM
                                </Typography>
                            </Stack>

                            <Typography variant="body2" sx={{ opacity: '0.7' }}>
                                Arjun picked up the call and we have closed our
                                discussion. He has agreed to arrange the payment
                                and make the payment through the link this
                                weekend.
                            </Typography>
                        </Stack>
                    </TimelineContent>
                </TimelineItem>
                <TimelineItem>
                    <TimelineSeparator>
                        <TimelineDot
                            sx={{
                                backgroundColor: 'common.redWarning',
                                padding: '6px',
                            }}
                        />
                        <TimelineConnector
                            sx={{
                                backgroundColor: 'info.light',
                            }}
                        />
                    </TimelineSeparator>
                    <TimelineContent>
                        <Stack gap={1}>
                            <Stack
                                flexDirection="row"
                                alignItems="center"
                                justifyContent="space-between"
                            >
                                <Typography variant="h6">
                                    Rajesh Kumar
                                </Typography>
                                <Typography variant="body2" fontSize="11px">
                                    24-Jan-23, 12:56 PM
                                </Typography>
                            </Stack>

                            <Box>
                                <Chip
                                    label="DENIED"
                                    sx={{
                                        backgroundColor: 'common.redWarning',
                                    }}
                                />
                            </Box>

                            <Typography variant="body2" sx={{ opacity: '0.7' }}>
                                Please mention the conclusion here about what
                                was discussed in the meeting too.
                            </Typography>
                        </Stack>
                    </TimelineContent>
                </TimelineItem>
                <TimelineItem>
                    <TimelineSeparator>
                        <TimelineDot
                            sx={{
                                backgroundColor: '#0E86A6',
                                padding: '6px',
                            }}
                        />
                    </TimelineSeparator>
                    <TimelineContent>
                        <Stack gap={1}>
                            <Stack
                                flexDirection="row"
                                alignItems="center"
                                justifyContent="space-between"
                            >
                                <Typography variant="h6">You</Typography>
                                <Typography variant="body2" fontSize="11px">
                                    23-Jan-23, 12:56 PM
                                </Typography>
                            </Stack>

                            <Typography variant="body2" sx={{ opacity: '0.7' }}>
                                Arjun picked up the call and we have closed our
                                discussion.
                            </Typography>
                        </Stack>
                    </TimelineContent>
                </TimelineItem>
            </Collapse>
        </Timeline>
        <Divider />
        <Stack alignItems="center">
            {isOpen ? (
                <IconButton
                    onClick={() => handleOpenClose((p) => !p)}
                    sx={{ p: 2 }}
                >
                    <ExpandLess />
                </IconButton>
            ) : (
                <IconButton
                    onClick={() => handleOpenClose((p) => !p)}
                    sx={{ p: 2 }}
                >
                    <ExpandMore />
                </IconButton>
            )}
        </Stack>
    </Card>
)
