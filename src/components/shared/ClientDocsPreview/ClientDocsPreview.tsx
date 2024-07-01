import {
    AddCircleOutlineOutlined,
    Close,
    OpenInFull,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Container,
    Dialog,
    DialogTitle,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { format } from 'date-fns'
import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { ButtonContainer, DropDown, Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCustomerContext, useGlobalContext } from 'src/providers'
import { IArtifacts, ICustomerAllDetails } from 'src/utilities'
import { useDocsUpload } from '.'
import { DocUploadCard, DocumentUploadCard } from '..'

type IUniqueDocs = Omit<ICustomerAllDetails['docDetails'][number], 'type'> & {
    type: string[]
}

type IClientDocsProps = {
    handleDeleteDocs: (id: IUniqueDocs) => void
    uniqueDocs: IUniqueDocs[]
    isEdit?: boolean
    customerId?: string
}

type IClientAdditionDocsProps = {
    custDocId: number
    customerId: string
    shortname: string
    docName: string
    type: string
    label: string
    isocrchecked: boolean
    persontype: string | null
    extension: string | null
    docpath: string
    addeddate: string
    subTypeDisplay: string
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
        isDialogVersionOpen,
        setIsDialogVersionOpen,
    } = useDocsUpload({ customerId, uniqueDocs })
    const handleOpenPreview = (doc: IUniqueDocs) => {
        const filteredDoc = customerData?.docDetails
            .filter(
                ({ shortname, custDocId }) =>
                    doc.shortname === shortname && doc.custDocId === custDocId
            )
            .filter(
                ({ label }, index, array) =>
                    array.findIndex((item) => item.label === label) === index
            )
            .reduce((acc, item) => {
                acc.push(item)
                if (item.label === 'back') {
                    const correspondingFront = customerData?.docDetails.find(
                        (doc) => doc.custDocId === item.custDocId - 1
                    )
                    if (correspondingFront) {
                        const newItem = {
                            ...correspondingFront,
                            label: 'front',
                            custDocId: item.custDocId - 1,
                            docpath: correspondingFront.docpath.replace(
                                'back',
                                'front'
                            ),
                        }
                        acc.push(newItem)
                    }
                }
                return acc
            }, [] as IClientAdditionDocsProps[])
            ?.map(({ custDocId, docpath }) => ({
                id: custDocId,
                path: docpath,
            }))
        openFilePreview({
            files: filteredDoc ?? [],
        })
    }

    const [selectDocType, setSelectDocType] = useState('')
    const filtereAddDocs = customerData?.docDetails.filter(
        ({ shortname }) => selectDocType === shortname
    )

    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const { isMobile } = useViewPort()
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

                                    <Box
                                        sx={{
                                            display:
                                                requireDoc?.mandatory?.some(
                                                    ({
                                                        subtypevalue,
                                                    }: IArtifacts) =>
                                                        subtypevalue ===
                                                        doc.shortname
                                                )
                                                    ? 'block'
                                                    : 'none',
                                        }}
                                    >
                                        <IconButton
                                            sx={{ color: 'info.light' }}
                                            onClick={() => {
                                                setIsDialogOpen(true)
                                                setSelectDocType(doc?.shortname)
                                                documentForm.setValue(
                                                    'document',
                                                    doc.shortname
                                                )
                                            }}
                                        >
                                            <AddCircleOutlineOutlined />
                                        </IconButton>
                                    </Box>

                                    {isEdit ? (
                                        <IconButton
                                            disabled={requireDoc?.mandatory?.some(
                                                ({
                                                    subtypevalue,
                                                }: IArtifacts) =>
                                                    subtypevalue ===
                                                    doc.shortname
                                            )}
                                            sx={{
                                                color: 'info.light',
                                                display:
                                                    requireDoc?.mandatory?.some(
                                                        ({
                                                            subtypevalue,
                                                        }: IArtifacts) =>
                                                            subtypevalue ===
                                                            doc.shortname
                                                    )
                                                        ? 'none'
                                                        : 'block',
                                            }}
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

            <Dialog
                open={isDialogOpen}
                onClose={() => setIsDialogOpen(false)}
                fullWidth
                maxWidth="md"
                fullScreen={isMobile}
                PaperProps={{
                    sx: {
                        backgroundColor: 'common.black',
                    },
                }}
            >
                <Header
                    options={{
                        text: {
                            title: customerData?.fullName ?? 'Hi User',
                            subtitle: customerData?.customerId,
                        },
                        iconAction: {
                            primary: () => setIsDialogOpen(false),
                        },
                    }}
                />
                <Container>
                    <Box py={3}>
                        <Typography variant="h4" fontWeight={800}>
                            {filtereAddDocs?.[0]?.subTypeDisplay ?? ''} Versions
                        </Typography>
                    </Box>

                    {filtereAddDocs
                        ?.filter((doc, index) => {
                            if (doc?.subTypeDisplay === 'Aadhaar Card') {
                                return index % 2 === 0
                            }
                            return true
                        })
                        .map((doc, index) => (
                            <Stack direction="column" key={doc.custDocId}>
                                <Card sx={{ p: 2, borderRadius: '8px', my: 1 }}>
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography variant="h6">
                                            {/* {doc.subTypeDisplay}  */}
                                            Version {index + 1}
                                        </Typography>
                                        <Stack direction="row" gap={1}>
                                            <IconButton
                                                onClick={() => {
                                                    handleOpenPreview(
                                                        doc as unknown as IUniqueDocs
                                                    )
                                                }}
                                                sx={{ color: 'info.light' }}
                                            >
                                                <OpenInFull />
                                            </IconButton>
                                        </Stack>
                                    </Stack>
                                    <Typography variant="body2">
                                        Fetched on{' '}
                                        {format(
                                            new Date(doc?.addeddate),
                                            'dd/MM/yyyy'
                                        )}
                                    </Typography>
                                </Card>
                            </Stack>
                        ))}

                    <Box
                        onClick={() => setIsDialogVersionOpen(true)}
                        sx={{ my: 2.5, color: '#33BADD' }}
                    >
                        <Typography variant="h5">ADD LATEST VERSION</Typography>
                    </Box>
                </Container>
            </Dialog>

            <Dialog
                open={isDialogVersionOpen}
                onClose={() => setIsDialogVersionOpen(false)}
                fullWidth
                maxWidth="md"
                fullScreen={isMobile}
                PaperProps={{
                    sx: {
                        backgroundColor: 'common.black',
                    },
                }}
            >
                <DialogTitle>
                    <Stack
                        flexDirection="row"
                        alignItems="center"
                        justifyContent="space-between"
                        gap={2}
                    >
                        <IconButton
                            onClick={() => {
                                setIsDialogVersionOpen(false)
                            }}
                        >
                            <Close />
                        </IconButton>
                    </Stack>
                </DialogTitle>

                <Container>
                    <Box py={3}>
                        <Typography variant="h4" fontWeight={800}>
                            Upload New{' '}
                            {filtereAddDocs?.[0]?.subTypeDisplay ?? ''}
                        </Typography>
                    </Box>

                    <Stack gap={2} flex={1}>
                        <DocUploadCard
                            title="Front Side"
                            docDetail={frontDocDetail}
                            setDocDetail={setFrontDocDetail}
                        />
                        {documentType?.doclabel === 'both' ? (
                            <DocUploadCard
                                title="Back Side"
                                docDetail={backDocDetail}
                                setDocDetail={setBackDocDetail}
                            />
                        ) : null}
                    </Stack>

                    <ButtonContainer
                        sx={{
                            position: 'fixed',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            backgroundColor: 'primary.dark',
                        }}
                    >
                        <Button
                            variant="contained"
                            fullWidth
                            onClick={() => {
                                handleUploadedDocs()
                            }}
                        >
                            SAVE DOCUMENT
                        </Button>
                    </ButtonContainer>
                </Container>
            </Dialog>
        </>
    )
}
