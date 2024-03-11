import { Close } from '@mui/icons-material'
import { Box, Dialog, IconButton, Stack, Typography } from '@mui/material'
import { useOverrideFlutterBack } from 'src/hooks/useOverrideFlutterBack'

export interface IDocumentDialogProps {
    open: boolean
    onClose: () => void
    files: {
        id: string | number
        path: string
    }[]
    resetGoBack?: () => void
}
export function DocumentPreviewDialog({
    open,
    onClose,
    files: docs,
    resetGoBack,
}: IDocumentDialogProps) {
    useOverrideFlutterBack({
        onBack: onClose,
        shouldOverride: open,
        defaultBack: resetGoBack,
    })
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
