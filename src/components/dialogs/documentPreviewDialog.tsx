import { Close } from '@mui/icons-material'
import { Box, Dialog, IconButton, Stack, Typography } from '@mui/material'

export interface IDocumentDialogProps {
    open: boolean
    onClose: () => void
    files: {
        id: string
        path: string
        label: string
        isOcrchecked: boolean
        isdeleted: boolean
        deletedon: number
        addedon: number
    }[]
}
export function DocumentPreviewDialog({
    open,
    onClose,

    files: docs,
}: IDocumentDialogProps) {
    console.log(docs)

    return (
        <Dialog open={open}>
            <Stack direction="column" padding={2}>
                <Box display="flex" justifyContent="space-between" padding={2}>
                    <Typography variant="h6">Document Preview</Typography>
                    <IconButton onClick={onClose}>
                        <Close />
                    </IconButton>
                </Box>
                {docs.map((doc) => (
                    <Box
                        key={doc.id}
                        padding={2}
                        component="img"
                        src={doc.path}
                    />
                ))}
            </Stack>
        </Dialog>
    )
}
