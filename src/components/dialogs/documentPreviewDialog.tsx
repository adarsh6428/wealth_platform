import { Close } from '@mui/icons-material'
import { Box, Dialog, IconButton, Stack, Typography } from '@mui/material'
import { Nullable } from 'src/utilities'

export interface IDocumentDialogProps {
    open: boolean
    onClose: () => void
    files: {
        custDocId: number
        customerId: string
        shortname: string
        docName: string
        type: string[]
        label: string
        isocrchecked: boolean
        persontype: Nullable<string>
        extension: Nullable<string>
        docpath: string
        addeddate: string
        customer: Nullable<string>
    }[]
}
export function DocumentPreviewDialog({
    open,
    onClose,

    files: docs,
}: IDocumentDialogProps) {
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
                        key={doc.custDocId}
                        padding={2}
                        component="img"
                        src={doc.docpath}
                    />
                ))}
            </Stack>
        </Dialog>
    )
}
