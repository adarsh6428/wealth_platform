import { yupResolver } from '@hookform/resolvers/yup'
import {
    AttachFile,
    CalendarMonthOutlined,
    Close,
    Delete,
    DeleteOutline,
    OpenInFullOutlined,
    SendOutlined,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Chip,
    CircularProgress,
    Dialog,
    Drawer,
    IconButton,
    Stack,
    TextField,
    Typography,
    styled,
} from '@mui/material'
import { AxiosResponse } from 'axios'
import { format } from 'date-fns'
import { SetStateAction } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Document, Page } from 'react-pdf'
import { UseMutationResult } from 'react-query'
import { DateInput, TextInput } from 'src/components'
import { tomorrow } from 'src/modules/addClient/constant'
import {
    IActivityDetails,
    IPostComment,
    Nullable,
    formRequestClosure,
    formSchedulingReqest,
} from 'src/utilities'
import { IDocFormat } from '..'

export const ViewDocBeforeUpload = ({
    isViewDocOpen,
    setIsViewDocOpen,
    currentViewDoc,
    handleDeleteDoc,
}: {
    isViewDocOpen: boolean
    setIsViewDocOpen: React.Dispatch<SetStateAction<boolean>>
    currentViewDoc: { name: string; file: string }
    handleDeleteDoc: (docName: string) => void
}) => (
    <DrawerOptionsStyle
        open={isViewDocOpen}
        onClose={() => setIsViewDocOpen(false)}
        anchor="right"
        PaperProps={{
            style: {
                width: '100%',
                padding: '12px',
                backgroundColor: 'primary.dark',
            },
        }}
    >
        <Stack className="content-between">
            {/* {console.log(currentViewDoc.name, currentViewDoc.file)} */}
            <Typography variant="h6" className="showDocTitle">
                {currentViewDoc.name}
            </Typography>
            <Stack flexDirection="row">
                <IconButton
                    sx={{ color: 'common.redWarning' }}
                    onClick={() => {
                        setIsViewDocOpen(false)
                        handleDeleteDoc(currentViewDoc.name)
                    }}
                >
                    <Delete />
                </IconButton>
                <IconButton
                    sx={{ color: 'info.light' }}
                    onClick={() => setIsViewDocOpen(false)}
                >
                    <Close />
                </IconButton>
            </Stack>
        </Stack>

        <Stack className="dialog-img-center">
            {currentViewDoc.name.endsWith('.pdf') ? (
                <Document file={currentViewDoc.file}>
                    <Page
                        scale={0.7}
                        pageNumber={1}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                    />
                </Document>
            ) : (
                <Box
                    component="img"
                    src={currentViewDoc.file}
                    maxWidth="360px"
                />
            )}
        </Stack>
    </DrawerOptionsStyle>
)

export const ActivityRequestClosureDialog = ({
    isActivityClosure,
    setIsActivityClosure,
    activity,
    name,
    handleRequestforClosureSchedule,
}: {
    isActivityClosure: boolean
    setIsActivityClosure: React.Dispatch<SetStateAction<boolean>>
    activity?: Nullable<IActivityDetails>
    name?: Nullable<string>
    handleRequestforClosureSchedule: (payload: {
        remark: string
        stages: string
    }) => void
}) => {
    const formRequestForClosure = useForm({
        defaultValues: {
            remark: '',
        },
        resolver: yupResolver(formRequestClosure),
    })

    const handleSubmit = formRequestForClosure.handleSubmit((values) => {
        handleRequestforClosureSchedule({
            remark: values.remark,
            stages: 'REQUEST_CLOSED',
        })
        formRequestForClosure.reset()
        setIsActivityClosure(false)
    })

    return (
        <DialogActivityOptionsStyle
            open={isActivityClosure}
            onClose={() => setIsActivityClosure(!isActivityClosure)}
            fullWidth
            PaperProps={{
                style: {
                    padding: '30px 15px',
                },
            }}
        >
            <FormProvider {...formRequestForClosure}>
                <Stack className="main-container">
                    <Stack className="align-center">
                        <IconButton className="main-dialog-icon" disableRipple>
                            <Close />
                        </IconButton>
                        <Typography variant="h1" className="dialog-title">
                            Activity Closure
                        </Typography>
                        <Typography variant="body2" sx={{ mt: 1 }}>
                            {`${activity?.taskHeading} - ${name}`}
                        </Typography>
                    </Stack>
                    <Box>
                        <TextInput
                            label="Reason For Closure"
                            placeholder="Enter Reason For Closure"
                            fullWidth
                            name="remark"
                            // rows={4}
                            // multiline
                            // InputProps={{
                            //     className: 'reason-multiline',
                            // }}
                        />
                    </Box>

                    <Box>
                        <Button
                            fullWidth
                            variant="contained"
                            type="submit"
                            onClick={() => {
                                handleSubmit()
                            }}
                        >
                            Request Closure
                        </Button>
                        <Button
                            onClick={() =>
                                setIsActivityClosure(!isActivityClosure)
                            }
                            fullWidth
                            variant="text"
                            sx={{ mt: 2 }}
                        >
                            Cancel
                        </Button>
                    </Box>
                </Stack>
            </FormProvider>
        </DialogActivityOptionsStyle>
    )
}

export const ActivityRescheduleDialog = ({
    isActivityRescheduling,
    setIsActivityRescheduling,
    activity,
    name,
    handleRequestforClosureSchedule,
}: {
    isActivityRescheduling: boolean
    setIsActivityRescheduling: React.Dispatch<SetStateAction<boolean>>
    activity?: Nullable<IActivityDetails>
    name?: Nullable<string>
    handleRequestforClosureSchedule: (payload: {
        remark: string
        stages: string
        date?: string
    }) => void
}) => {
    const formRequestForScheduling = useForm({
        defaultValues: {
            remark: '',
            date: '',
        },
        resolver: yupResolver(formSchedulingReqest),
    })

    const handleSubmit = formRequestForScheduling.handleSubmit((values) => {
        handleRequestforClosureSchedule({
            remark: values.remark,
            stages: 'REQUEST_RESCHEDULE',
            date: format(new Date(values.date ?? ''), 'dd-MM-yyyy'),
        })
        formRequestForScheduling.reset()
        setIsActivityRescheduling(false)
    })

    return (
        <DialogActivityOptionsStyle
            open={isActivityRescheduling}
            onClose={() => setIsActivityRescheduling(!isActivityRescheduling)}
            fullWidth
            PaperProps={{
                style: {
                    padding: '30px 15px',
                },
            }}
        >
            <FormProvider {...formRequestForScheduling}>
                <Stack className="main-container">
                    <Stack className="align-center">
                        <IconButton className="main-dialog-icon">
                            <CalendarMonthOutlined />
                        </IconButton>
                        <Typography variant="h1" className="dialog-title">
                            Activity Rescheduling
                        </Typography>
                        <Typography variant="body2" sx={{ mt: 1 }}>
                            {`${activity?.taskHeading} - ${name}`}
                        </Typography>
                    </Stack>
                    <Box>
                        <DateInput
                            name="date"
                            fullWidth
                            disablePast
                            minDate={tomorrow}
                            label="Suggested Date of Closure"
                        />
                        <TextInput
                            label="Reason For Rescheduling"
                            placeholder="Enter Reason For Closure"
                            fullWidth
                            name="remark"
                            // rows={4}
                        />
                    </Box>

                    <Box>
                        <Button
                            fullWidth
                            variant="contained"
                            onClick={handleSubmit}
                        >
                            Request Rescheduling
                        </Button>
                        <Button
                            onClick={() =>
                                setIsActivityRescheduling(
                                    !isActivityRescheduling
                                )
                            }
                            fullWidth
                            variant="text"
                            sx={{ mt: 2 }}
                        >
                            Cancel
                        </Button>
                    </Box>
                </Stack>
            </FormProvider>
        </DialogActivityOptionsStyle>
    )
}

export const RequestCompletionDateChangeDialog = ({
    isCompletionDateChangeOpen,
    setIsCompletionDateChangeOpen,
}: {
    isCompletionDateChangeOpen: boolean
    setIsCompletionDateChangeOpen: React.Dispatch<SetStateAction<boolean>>
}) => (
    <DialogActivityOptionsStyle
        open={isCompletionDateChangeOpen}
        onClose={() =>
            setIsCompletionDateChangeOpen(!isCompletionDateChangeOpen)
        }
        fullWidth
        PaperProps={{
            style: {
                padding: '30px 15px',
            },
        }}
    >
        <Stack className="main-container">
            <Stack className="align-center">
                <IconButton className="main-dialog-icon">
                    <CalendarMonthOutlined />
                </IconButton>
                <Typography variant="h1" className="dialog-title">
                    Request Completion Date Change
                </Typography>
            </Stack>
            <Box>
                <Typography variant="h6" className="text-req">
                    New Completion Date
                </Typography>
                <TextField placeholder="Select Date" fullWidth />
                <Typography variant="h6" className="text-req" sx={{ mt: 1 }}>
                    Comments(if any)
                </Typography>
                <TextField
                    placeholder="Enter Comments"
                    fullWidth
                    multiline
                    rows={4}
                    InputProps={{
                        className: 'reason-multiline',
                    }}
                />
            </Box>

            <Box>
                <Button fullWidth variant="contained">
                    REQUEST Date Change
                </Button>
                <Button
                    onClick={() =>
                        setIsCompletionDateChangeOpen(
                            !isCompletionDateChangeOpen
                        )
                    }
                    fullWidth
                    variant="text"
                    sx={{ mt: 2 }}
                >
                    Cancel
                </Button>
            </Box>
        </Stack>
    </DialogActivityOptionsStyle>
)

export const DeleteCommentDialog = ({
    activeComment,
    isDeleteCommentActive,
    setIsDeleteCommentActive,
    handleDeleteComment,
}: {
    activeComment: string
    isDeleteCommentActive: boolean
    setIsDeleteCommentActive: React.Dispatch<SetStateAction<boolean>>
    handleDeleteComment: (commentId: string) => void
}) => (
    <DialogActivityOptionsStyle
        open={isDeleteCommentActive}
        onClose={() => setIsDeleteCommentActive(!isDeleteCommentActive)}
        fullWidth
        PaperProps={{
            style: {
                padding: '30px 15px',
            },
        }}
    >
        <Stack className="main-container">
            <Stack className="align-center">
                <IconButton className="main-dialog-icon delete-icon">
                    <DeleteOutline />
                </IconButton>
                <Typography
                    variant="h1"
                    className="dialog-title"
                    sx={{ textAlign: 'center' }}
                >
                    Are you sure you want to delete this comment?
                </Typography>
            </Stack>

            <Box>
                <Button
                    fullWidth
                    variant="contained"
                    onClick={() => {
                        handleDeleteComment(activeComment)
                        setIsDeleteCommentActive(false)
                    }}
                >
                    Delete Comment
                </Button>
                <Button
                    onClick={() =>
                        setIsDeleteCommentActive(!isDeleteCommentActive)
                    }
                    fullWidth
                    variant="text"
                    sx={{ mt: 2 }}
                >
                    Cancel
                </Button>
            </Box>
        </Stack>
    </DialogActivityOptionsStyle>
)

export const DeleteCommentAttachmentDialog = ({
    activeComment,
    isDeleteCommentAttachmentActive,
    setIsDeleteCommentAttachmentActive,
    handleDeleteCommentAttachment,
}: {
    activeComment: string
    isDeleteCommentAttachmentActive: boolean
    setIsDeleteCommentAttachmentActive: React.Dispatch<SetStateAction<boolean>>
    handleDeleteCommentAttachment: (documentId: string) => void
}) => (
    <DialogActivityOptionsStyle
        open={isDeleteCommentAttachmentActive}
        onClose={() =>
            setIsDeleteCommentAttachmentActive(!isDeleteCommentAttachmentActive)
        }
        fullWidth
        PaperProps={{
            style: {
                padding: '30px 15px',
            },
        }}
    >
        <Stack className="main-container">
            <Stack className="align-center">
                <IconButton className="main-dialog-icon delete-icon">
                    <DeleteOutline />
                </IconButton>
                <Typography
                    variant="h1"
                    className="dialog-title"
                    sx={{ textAlign: 'center' }}
                >
                    Are you sure you want to delete this attachment?
                </Typography>
            </Stack>

            <Box>
                <Button
                    fullWidth
                    variant="contained"
                    onClick={() => {
                        handleDeleteCommentAttachment(activeComment)
                        setIsDeleteCommentAttachmentActive(false)
                    }}
                >
                    Delete Attachment
                </Button>
                <Button
                    onClick={() =>
                        setIsDeleteCommentAttachmentActive(
                            !isDeleteCommentAttachmentActive
                        )
                    }
                    fullWidth
                    variant="text"
                    sx={{ mt: 2 }}
                >
                    Cancel
                </Button>
            </Box>
        </Stack>
    </DialogActivityOptionsStyle>
)

export const ActivityCommentRoll = ({
    isAddCommentOpen,
    setIsAddCommentOpen,
    postComment,
    handleDocs,
    postActivityComment,
    commentText,
    setCommentText,
    docs,
    setIsViewDocOpen,
    setCurrentViewDoc,
    handleDeleteDoc,
}: {
    isAddCommentOpen: boolean
    setIsAddCommentOpen: React.Dispatch<SetStateAction<boolean>>
    postComment: UseMutationResult<
        AxiosResponse,
        unknown,
        IPostComment,
        unknown
    >
    handleDocs: ({ imgList }: { imgList: FileList }) => void
    postActivityComment: () => void
    commentText: string
    setCommentText: React.Dispatch<SetStateAction<string>>
    docs: Nullable<IDocFormat[]>
    setIsViewDocOpen: React.Dispatch<SetStateAction<boolean>>
    setCurrentViewDoc: React.Dispatch<
        SetStateAction<{ name: string; file: string }>
    >
    handleDeleteDoc: (docName: string) => void
}) => (
    <Drawer
        open={isAddCommentOpen}
        onClose={() => setIsAddCommentOpen(false)}
        anchor="bottom"
        sx={{
            zIndex: '1500',
            backgroundColor: 'transparent',
            '.MuiDrawer-paper': {
                backgroundColor: 'primary.dark',
            },
        }}
        PaperProps={{
            style: {
                borderRadius: '0px',
                backgroundColor: 'primary.dark',
            },
        }}
    >
        {postComment.isLoading ? (
            <CircularProgress
                size={40}
                color="secondary"
                sx={{ alignSelf: 'center' }}
            />
        ) : (
            <Card sx={{ backgroundColor: 'transparent' }}>
                <TextField
                    placeholder="Enter your comment here"
                    InputProps={{
                        startAdornment: (
                            <Button
                                variant="text"
                                component="label"
                                color="secondary"
                                sx={{ minWidth: 'auto' }}
                            >
                                <AttachFile />
                                <VisuallyHiddenInput
                                    type="file"
                                    id="file"
                                    multiple
                                    accept="image/*,application/pdf"
                                    onChange={(e) => {
                                        handleDocs({
                                            imgList:
                                                e.target.files ??
                                                ({} as FileList),
                                        })
                                    }}
                                />
                            </Button>
                        ),
                        endAdornment: (
                            <Button
                                variant="text"
                                component="label"
                                color="secondary"
                                sx={{ minWidth: 'auto' }}
                                onClick={() => postActivityComment()}
                                disabled={
                                    commentText.length === 0 ||
                                    commentText.trim() === ''
                                }
                            >
                                <SendOutlined />
                            </Button>
                        ),
                        sx: {
                            position: 'sticky',
                            border: 0,
                            backgroundColor: 'primary.dark',
                        },
                    }}
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    fullWidth
                    multiline
                    maxRows={4}
                    onKeyDown={(e) => {
                        if (
                            e.key === 'Enter' &&
                            commentText.length > 0 &&
                            commentText.trim() !== ''
                        ) {
                            postActivityComment()
                        }
                    }}
                    sx={{
                        '& fieldset': {
                            border: 0,
                        },
                    }}
                />
                {docs && docs.length > 0 ? (
                    <Stack
                        bgcolor="transparent"
                        px={2}
                        py={1.5}
                        direction="row"
                        gap={1}
                        flexWrap="wrap"
                    >
                        {docs?.map((doc) => (
                            <Chip
                                sx={{
                                    backgroundColor: 'background.default',
                                    height: '40px',
                                    borderRadius: 6,
                                    px: 2,
                                }}
                                key={doc.name}
                                label={doc.name}
                                icon={
                                    <OpenInFullOutlined
                                        onClick={() => {
                                            setIsViewDocOpen(true)
                                            setCurrentViewDoc({
                                                name: doc.name,
                                                file: doc.image,
                                            })
                                        }}
                                        sx={{
                                            color: 'common.redWarning',
                                        }}
                                    />
                                }
                                deleteIcon={<Delete />}
                                onDelete={() => handleDeleteDoc(doc.name)}
                            />
                        ))}
                    </Stack>
                ) : null}
            </Card>
        )}
    </Drawer>
)

const DialogActivityOptionsStyle = styled(Dialog)(({ theme }) => ({
    '.main-container': {
        gap: theme.spacing(4),
    },
    '.align-center': {
        alignItems: 'center',
    },
    '.main-dialog-icon': {
        width: '64px',
        height: '64px',
        background: theme.palette.primary.dark,
        '&.delete-icon': {
            background: '#6A2320',
        },
    },
    '.dialog-title': {
        fontSize: '20px',
        marginTop: theme.spacing(3),
    },
    '.text-req': {
        fontSize: '14px',
        marginBottom: theme.spacing(0.5),
    },
    '.reason-multiline': {
        border: 0,
        backgroundColor: theme.palette.background.default,
    },
}))

const DrawerOptionsStyle = styled(Drawer)(() => ({
    zIndex: 1550,
    '.content-between': {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    '.showDocTitle': {
        maxWidth: '250px',
        textOverflow: 'ellipsis',
        overflow: 'hidden',
    },
    '.dialog-img-center': {
        alignItems: 'center',
        marginTop: 3,
    },
}))

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
})
