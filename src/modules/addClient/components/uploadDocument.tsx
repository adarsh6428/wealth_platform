import { Dialog } from '@mui/material'
import { DocumentUploadCard } from 'src/components/shared'
import { UploadProfile } from '.'
import { ProfileShortName } from '../constant'
import { useDocsUpload } from '../hooks'

export const UploadDocument = () => {
    const {
        documentType,
        onClose,
        frontDocDetail,
        setFrontDocDetail,
        backDocDetail,
        setBackDocDetail,
        handleUploadedDocs,
        isDisabled,
    } = useDocsUpload()

    if (documentType?.subtypevalue === ProfileShortName) {
        return (
            <UploadProfile
                isOpen={documentType?.subtypevalue === ProfileShortName}
                onClose={onClose}
                docDetail={frontDocDetail}
                setDocDetail={setFrontDocDetail}
                handleUploadedDocs={handleUploadedDocs}
            />
        )
    }

    return (
        <Dialog
            open={Boolean(documentType)}
            fullScreen
            onClose={onClose}
            PaperProps={{
                sx: {
                    bgcolor: 'background.default',
                },
            }}
        >
            <DocumentUploadCard
                documentType={documentType}
                onClose={onClose}
                frontDocDetail={frontDocDetail}
                setFrontDocDetail={setFrontDocDetail}
                backDocDetail={backDocDetail}
                setBackDocDetail={setBackDocDetail}
                handleUploadedDocs={handleUploadedDocs}
                isDisabled={isDisabled}
            />
        </Dialog>
    )
}
