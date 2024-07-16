import {
    AttachFile,
    Delete,
    OpenInFullOutlined,
    SendOutlined,
    WestOutlined,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Chip,
    CircularProgress,
    DialogTitle,
    Drawer,
    IconButton,
    Stack,
    styled,
    TextField,
    Typography,
    useTheme,
} from '@mui/material'
import { AxiosResponse } from 'axios'
import { SetStateAction } from 'react'
import { UseMutationResult } from 'react-query'
import { Nullable } from 'src/utilities'
import { IDocFormat } from '../Home'

export const AddNewNotes = ({
    postComment,
    isAddCommentOpen,
    setIsAddCommentOpen,
    handleDocs,
    postCustomerNote,
    commentText,
    setCommentText,
    docs,
    setIsViewDocOpen,
    setCurrentViewDoc,
    handleDeleteDoc,
}: {
    postComment: UseMutationResult<
        AxiosResponse,
        unknown,
        {
            comments: string
            customerId: string
            createdBy: string
            category: string
            lstdocument: {
                docfile: string
                docname: string
                contentyype: Nullable<string>
                id?: string
            }[]
        },
        unknown
    >
    isAddCommentOpen: boolean
    setIsAddCommentOpen: React.Dispatch<SetStateAction<boolean>>
    handleDocs: ({ imgList }: { imgList: FileList }) => void
    postCustomerNote: () => void
    commentText: string
    setCommentText: React.Dispatch<SetStateAction<string>>
    docs: Nullable<IDocFormat[]>
    setIsViewDocOpen: React.Dispatch<SetStateAction<boolean>>
    setCurrentViewDoc: React.Dispatch<
        SetStateAction<{ name: string; file: string }>
    >
    handleDeleteDoc: (docName: string) => void
}) => {
    const theme = useTheme()
    return (
        <Drawer
            anchor="right"
            open={isAddCommentOpen}
            onClose={() => setIsAddCommentOpen(false)}
            PaperProps={{
                sx: {
                    width: '100%',
                    maxWidth: '520px',
                    background: theme.palette.background.default,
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
                    sx={{ background: theme.palette.background.paper }}
                >
                    <IconButton onClick={() => setIsAddCommentOpen(false)}>
                        <WestOutlined />
                    </IconButton>
                </DialogTitle>

                <Box sx={{ p: 3 }}>
                    <Typography variant="h4">Add New Note</Typography>
                </Box>

                <Box
                    sx={{
                        left: '0',
                        right: '0',
                        position: 'absolute',
                        bottom: '0',
                    }}
                >
                    {postComment.isLoading ? (
                        <CircularProgress
                            size={40}
                            color="secondary"
                            sx={{ alignSelf: 'center', p: 2 }}
                        />
                    ) : (
                        <Card
                            sx={{
                                backgroundColor: 'transparent',
                            }}
                        >
                            <TextField
                                placeholder="Enter your comment here"
                                InputProps={{
                                    startAdornment: (
                                        <Button
                                            variant="text"
                                            component="label"
                                            color="secondary"
                                            sx={{
                                                minWidth: 'auto',
                                            }}
                                        >
                                            <AttachFile />
                                            <VisuallyHiddenInput
                                                type="file"
                                                id="file"
                                                accept="image/*,application/pdf"
                                                multiple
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
                                            sx={{
                                                minWidth: 'auto',
                                            }}
                                            onClick={() => postCustomerNote()}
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
                                        postCustomerNote()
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
                                                backgroundColor:
                                                    'background.default',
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
                                            onDelete={() =>
                                                handleDeleteDoc(doc.name)
                                            }
                                        />
                                    ))}
                                </Stack>
                            ) : null}
                        </Card>
                    )}
                </Box>
            </Box>
        </Drawer>
    )
}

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
