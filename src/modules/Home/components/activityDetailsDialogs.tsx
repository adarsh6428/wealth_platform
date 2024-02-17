import { yupResolver } from '@hookform/resolvers/yup'
import {
    CalendarMonthOutlined,
    Close,
    Delete,
    DeleteOutline,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Dialog,
    Drawer,
    IconButton,
    Stack,
    TextField,
    Typography,
    styled,
} from '@mui/material'
import { SetStateAction, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { TextInput } from 'src/components'
import { IActivityDetails, Nullable, yup } from 'src/utilities'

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
            <Box component="img" src={currentViewDoc.file} maxWidth="360px" />
        </Stack>
    </DrawerOptionsStyle>
)

export const ActivityRequestClosureDialog = ({
    isActivityClosure,
    setIsActivityClosure,
    activity,
    name,
    handleRequestforClosure,
}: {
    isActivityClosure: boolean
    setIsActivityClosure: React.Dispatch<SetStateAction<boolean>>
    activity?: Nullable<IActivityDetails>
    name?: Nullable<string>
    handleRequestforClosure: (payload: {
        remark: string
        stages: string
    }) => void
}) => {
    const [reasonClosure, setReasonClosure] = useState<string>('')
    const formRequestForClosure = useForm({
        defaultValues: {
            remark: '',
        },
        resolver: yupResolver(
            yup.object().shape({
                remark: yup
                    .string()
                    .required('Message is required')
                    .min(3)
                    .max(200),
            })
        ),
    })

    const handleSubmit = formRequestForClosure.handleSubmit((values) => {
        handleRequestforClosure({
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
                            Activity Clossdaure
                        </Typography>
                        <Typography variant="body2" sx={{ mt: 1 }}>
                            {`${activity?.taskHeading} - ${name}`}
                        </Typography>
                    </Stack>
                    <Box>
                        <Typography variant="h6" className="text-req">
                            Reason For Closure
                        </Typography>
                        <TextInput
                            placeholder="Enter Reason For Closure"
                            fullWidth
                            name="remark"
                            multiline
                            value={reasonClosure}
                            onChange={(e) => setReasonClosure(e.target.value)}
                            rows={4}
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
                                console.log('test')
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
    // handleRequestforReschedule,
}: {
    isActivityRescheduling: boolean
    setIsActivityRescheduling: React.Dispatch<SetStateAction<boolean>>
    activity?: Nullable<IActivityDetails>
    name?: Nullable<string>
    // handleRequestforReschedule: (reqPayload: {
    //     comment: string
    //     date: string
    // }) => void
}) => {
    const [comment, setComment] = useState<string>('')
    const [date, setDate] = useState<string>('')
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
                    <Typography variant="h6" className="text-req">
                        Suggested Date of Closure
                    </Typography>
                    <TextField
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        placeholder="Select Date"
                        fullWidth
                    />
                    <Typography
                        variant="h6"
                        className="text-req"
                        sx={{ mt: 1.5 }}
                    >
                        Reason For Rescheduling
                    </Typography>
                    <TextField
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Enter Reason For Rescheduling"
                        fullWidth
                        multiline
                        rows={4}
                        InputProps={{
                            className: 'reason-multiline',
                        }}
                    />
                </Box>

                <Box>
                    <Button
                        fullWidth
                        variant="contained"
                        onClick={() => {
                            // handleRequestforReschedule({
                            //     comment,
                            //     date,
                            // })
                        }}
                    >
                        REQUEST POSTPONEMENT
                    </Button>
                    <Button
                        onClick={() =>
                            setIsActivityRescheduling(!isActivityRescheduling)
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
