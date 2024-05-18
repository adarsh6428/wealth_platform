import { OpenInFull } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Dialog,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { format } from 'date-fns'
import { FormProvider } from 'react-hook-form'
import { DropDown } from 'src/components'
import { useCustomerContext, useGlobalContext } from 'src/providers'
import { IArtifacts, ICustomerAllDetails } from 'src/utilities'
import { useDocsUpload } from '.'
import { DocumentUploadCard } from '..'

type IUniqueDocs = Omit<ICustomerAllDetails['docDetails'][number], 'type'> & {
    type: string[]
}

type IClientDocsProps = {
    handleDeleteDocs: (id: IUniqueDocs) => void
    uniqueDocs: IUniqueDocs[]
    isEdit?: boolean
    customerId?: string
}
export const ClientDocs = ({
    handleDeleteDocs,
    uniqueDocs,
    customerId,
    isEdit = true,
}: IClientDocsProps) => {
    const { openFilePreview } = useGlobalContext()
    const { customerData } = useCustomerContext()
    const {
        documentType,
        onClose,
        frontDocDetail,
        setFrontDocDetail,
        backDocDetail,
        setBackDocDetail,
        handleUploadedDocs,
        isDisabled,
        documentForm,
        documentOption,
        handleUploadDialogOpen,
        isOpen,
        requireDoc,
    } = useDocsUpload({ customerId, uniqueDocs })

    const handleOpenPreview = (doc: IUniqueDocs) => {
        const filteredDoc = customerData?.docDetails
            .filter(({ shortname }) => doc.shortname === shortname)
            .filter(
                ({ label }, index, array) =>
                    array.findIndex((item) => item.label === label) === index
            )
            .map(({ docpath, custDocId }, index) => ({
                id: custDocId + index ?? '',
                path: docpath,
            }))
        openFilePreview({
            files: filteredDoc ?? [],
        })
    }

    return (
        <>
            <Stack>
                <Stack direction="column" gap={2}>
                    {uniqueDocs?.map((doc, index) => (
                        <Stack direction="column" key={doc.custDocId}>
                            {index !== 0 && <Divider sx={{ mb: 2 }} />}
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography variant="h6">
                                    {doc.subTypeDisplay}
                                </Typography>
                                <Stack direction="row" gap={1}>
                                    <IconButton
                                        onClick={() => {
                                            handleOpenPreview(doc)
                                        }}
                                        sx={{ color: 'info.light' }}
                                    >
                                        <OpenInFull />
                                    </IconButton>
                                    {isEdit ? (
                                        <IconButton
                                            disabled={requireDoc?.mandatory?.some(
                                                ({
                                                    subtypevalue,
                                                }: IArtifacts) =>
                                                    subtypevalue ===
                                                    doc.shortname
                                            )}
                                            sx={{ color: 'info.light' }}
                                            onClick={() =>
                                                handleDeleteDocs(doc)
                                            }
                                        >
                                            <Box
                                                component="img"
                                                alt="delete"
                                                src="/assets/icons/deleteIcon.svg"
                                                sx={{
                                                    opacity:
                                                        requireDoc?.mandatory?.some(
                                                            ({
                                                                subtypevalue,
                                                            }: IArtifacts) =>
                                                                subtypevalue ===
                                                                doc.shortname
                                                        )
                                                            ? 0.5
                                                            : 1,
                                                }}
                                            />
                                        </IconButton>
                                    ) : null}
                                </Stack>
                            </Stack>
                            <Typography variant="body2">
                                Fetched on{' '}
                                {format(new Date(doc.addeddate), 'dd/MM/yyyy')}
                            </Typography>
                        </Stack>
                    ))}
                </Stack>
                {isEdit ? (
                    <Card
                        component={Stack}
                        gap={2}
                        sx={{
                            mt: 3,
                            p: 2,
                            borderRadius: 2,
                        }}
                    >
                        <Typography variant="h5">
                            Upload more documents?
                        </Typography>
                        <FormProvider {...documentForm}>
                            <DropDown
                                placeholder="Select Document"
                                options={documentOption}
                                variant="dark"
                                label="Document"
                                name="document"
                            />
                        </FormProvider>
                        <Button
                            variant="contained"
                            fullWidth
                            disabled={documentOption?.every(
                                (option: { disabled: boolean }) =>
                                    option.disabled
                            )}
                            onClick={handleUploadDialogOpen}
                        >
                            UPLOAD DOCUMENT
                        </Button>
                    </Card>
                ) : null}
            </Stack>
            <Dialog
                open={isOpen}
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
        </>
    )
}
