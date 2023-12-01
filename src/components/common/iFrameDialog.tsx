import { Dialog } from '@mui/material'

interface IFrameDialogProps {
    open: boolean
    onSuccessAction?: () => void
    url: string
}
export const IFrameDialog = ({
    open,
    onSuccessAction,
    url,
}: IFrameDialogProps) => (
    <Dialog
        open={open}
        fullScreen
        PaperProps={{
            style: {
                minHeight: '100vh',
            },
        }}
    >
        <iframe
            style={{ minHeight: '100vh' }}
            title="iframe-dialog"
            src={url}
        />
    </Dialog>
)
