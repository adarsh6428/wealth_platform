import { Dialog } from '@mui/material'
import { useChequeUpload } from '../hooks/useUploadCheque'
import { DocumentUploadCheque } from './DocumentUploadCheque'

interface UploadChequeDialogProps {
    open: boolean
    onClose: () => void
}
export const UploadChequeDialog = ({
    open,
    onClose,
}: UploadChequeDialogProps) => {
    const {
        isLoading,
        handleDelete,
        documentDetail,
        handleClose,
        backDocDetail,
        frontDocDetail,
        handleUploadedDocs,
        isDisabled,
        setBackDocDetail,
        setFrontDocDetail,
    } = useChequeUpload(onClose)
    return (
        <Dialog
            open={open}
            fullScreen
            onClose={onClose}
            PaperProps={{
                sx: {
                    bgcolor: 'background.default',
                },
            }}
        >
            <DocumentUploadCheque
                isLoading={isLoading}
                handleDelete={handleDelete}
                documentDetail={documentDetail}
                onClose={() => {
                    handleClose()
                    onClose()
                }}
                frontDocDetail={frontDocDetail}
                setFrontDocDetail={setFrontDocDetail}
                backDocDetail={backDocDetail}
                setBackDocDetail={setBackDocDetail}
                handleUploadDocs={handleUploadedDocs}
                isDisabled={isDisabled}
            />
        </Dialog>
    )
}
