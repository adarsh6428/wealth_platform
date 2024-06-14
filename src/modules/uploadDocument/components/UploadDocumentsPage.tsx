import { Close, ExpandMore } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Collapse,
    Container,
    Dialog,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { SetStateAction, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Document, Page } from 'react-pdf'
import { useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { ActivityLoader } from 'src/AgentManagerModules'
import { ButtonContainer, DropDown, PLACEHOLDER_VALUE } from 'src/components'
import { authAxios, getApiUrl } from 'src/http'
import { AllowedTypes } from 'src/modules/addClient/constant'
import { useLoginStore } from 'src/providers'
import { ControlTypeEnum, IPForm, IPValue } from 'src/providers/proposal/types'
import { compressImage, LabelWithValue, Nullable } from 'src/utilities'

export const UploadDocumentsPage = () => {
    const [searchParams] = useSearchParams()
    const quotationId = searchParams.get('quotationId')
    const { loggedInData } = useLoginStore()
    const [expandedControls, setExpandedControls] = useState<string[]>([])
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const handleToggleDialog = (controlId?: string) => {
        console.log('controlId', controlId)
        setIsOpen((prev) => !prev)
    }

    const { data: documentControls, isLoading: isGetControlsLoading } =
        useQuery(
            'getControlsForUpload',
            () =>
                authAxios.post(
                    getApiUrl('getProposalFormData', {
                        quotationId: String(quotationId),
                        userId: String(loggedInData?.userid),
                    })
                ),
            {
                select: (data) => {
                    const res = JSON.parse(data.data.response).Responce

                    const allControls =
                        res?.PFProductMappingFormData as IPForm[]
                    const documentCollectionGroup = allControls?.find(
                        (control) =>
                            control?.ControlId === 'grp_DocumentCollection'
                    )
                    const documentControls = allControls?.filter(
                        (control) =>
                            control?.ParentId === 'grp_DocumentCollection'
                    )
                    const formattedDocumentControls = documentControls?.map(
                        (docControl) => {
                            const options =
                                res.PFProductFormValueList as IPValue[]
                            const documentOption = options?.reduce(
                                (acc, option) => {
                                    if (
                                        option.ControlId ===
                                        docControl.ControlId
                                    ) {
                                        acc.push({
                                            value: option.Value,
                                            label: option.Display,
                                        })
                                    }
                                    return acc
                                },
                                [] as LabelWithValue<string | number>[]
                            )
                            return {
                                ...docControl,
                                options: documentOption,
                            }
                        }
                    )
                    return formattedDocumentControls
                },
                onError: (error) => console.error(error),
                enabled: !!quotationId && !!loggedInData?.userid,
            }
        )

    const documentForm = useForm()
    console.log('documentForm', documentForm.watch())

    const toggleExpandedControls = (ControlId: string) => {
        setExpandedControls((prev) =>
            prev.includes(ControlId)
                ? prev.filter((id) => id !== ControlId)
                : [...prev, ControlId]
        )
    }

    if (isGetControlsLoading) return <ActivityLoader />

    return (
        <Container
            sx={{
                p: 2,
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                gap: 2,
            }}
        >
            <Typography variant="h4">Documents</Typography>
            <Stack gap={2}>
                {documentControls?.map((control) => {
                    const isExpanded =
                        true || expandedControls.includes(control.ControlId)
                    return (
                        <Card
                            key={control.ControlId}
                            sx={{
                                p: 2,
                                borderRadius: 4,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 2,
                            }}
                        >
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                onClick={() =>
                                    toggleExpandedControls(control.ControlId)
                                }
                            >
                                <Stack>
                                    <Typography>{control?.Caption}</Typography>
                                    <Typography>{`(${control?.ControlId})`}</Typography>
                                </Stack>
                                <IconButton sx={{ alignSelf: 'flex-start' }}>
                                    <ExpandMore
                                        sx={{
                                            color: 'info.light',
                                            transform: isExpanded
                                                ? 'rotateX(180deg)'
                                                : '',
                                            transition: '0.1s ease',
                                        }}
                                    />
                                </IconButton>
                            </Stack>
                            <Collapse in={isExpanded}>
                                <Stack gap={2}>
                                    {control.ControlType ===
                                        ControlTypeEnum.Dropdown && (
                                        <FormProvider {...documentForm}>
                                            <DropDown
                                                placeholder="Select Document"
                                                options={control.options}
                                                variant="dark"
                                                label="Document"
                                                name={control.ControlId}
                                            />
                                        </FormProvider>
                                    )}
                                    <Button
                                        variant="contained"
                                        fullWidth
                                        onClick={() =>
                                            handleToggleDialog(
                                                control.ControlId
                                            )
                                        }
                                        disabled={
                                            documentForm.watch(
                                                control.ControlId
                                            ) === PLACEHOLDER_VALUE
                                        }
                                    >
                                        UPLOAD DOCUMENT
                                    </Button>
                                </Stack>
                            </Collapse>
                        </Card>
                    )
                })}
            </Stack>
            <UploadDialog
                isOpen={isOpen}
                handleToggleDialog={handleToggleDialog}
            />
        </Container>
    )
}

interface IUploadDialogProps {
    isOpen: boolean
    handleToggleDialog: () => void
}

const UploadDialog: React.FC<IUploadDialogProps> = ({
    isOpen,
    handleToggleDialog,
}) => {
    const [frontDocDetail, setFrontDocDetail] = useState<IDocDetail | null>(
        null
    )
    const [backDocDetail, setBackDocDetail] = useState<IDocDetail | null>(null)
    return (
        <Dialog
            open={isOpen}
            fullScreen
            onClose={() => handleToggleDialog()}
            PaperProps={{
                sx: {
                    bgcolor: 'background.default',
                },
            }}
        >
            <Container
                sx={{
                    px: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                }}
            >
                <Stack flex={1} bgcolor="background.default" p={2}>
                    <IconButton
                        sx={{ alignSelf: 'flex-start' }}
                        onClick={() => handleToggleDialog()}
                    >
                        <Close />
                    </IconButton>
                    <Typography
                        variant="h4"
                        sx={{ fontWeight: 800, paddingY: 2 }}
                    >
                        Document
                    </Typography>
                    <Stack gap={2} flex={1}>
                        <DocUploadCard
                            title="Front Side"
                            docDetail={frontDocDetail}
                            setDocDetail={setFrontDocDetail}
                        />
                        <DocUploadCard
                            title="Back Side"
                            docDetail={backDocDetail}
                            setDocDetail={setBackDocDetail}
                        />
                    </Stack>
                </Stack>
                <ButtonContainer>
                    <Button
                        variant="contained"
                        fullWidth
                        // onClick={handleUploadedDocs}
                        disabled
                        // disabled={isDisabled}
                    >
                        Save Document
                    </Button>
                </ButtonContainer>
            </Container>
        </Dialog>
    )
}

export interface IDocDetail {
    file?: Nullable<File>
    url?: string
    name?: string
    type?: Nullable<string>
    id?: number
    label?: string
    proofType?: string
    shortName?: string
}

interface IDocUploadCard {
    title: 'Front Side' | 'Back Side'
    docDetail: IDocDetail | null
    setDocDetail: React.Dispatch<SetStateAction<IDocDetail | null>>
}

const DocUploadCard: React.FC<IDocUploadCard> = ({
    title,
    docDetail,
    setDocDetail,
}) => {
    const handleImageChange = async (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0]
        if (!file) {
            return
        }
        const selectedFileType = file.type

        if (!AllowedTypes.includes(selectedFileType)) {
            return toast.error('Invalid File Type')
        }

        const compressedFile = await compressImage(file)
        if (!compressedFile) return

        const blob = new Blob([compressedFile], { type: compressedFile.type })
        const url = URL.createObjectURL(blob)
        setDocDetail((pre) => ({
            id: pre?.id ?? 0,
            file: compressedFile,
            url,
            name: compressedFile.name,
            type: compressedFile.type,
            label: pre?.label ?? '',
            proofType: pre?.proofType ?? '',
        }))
    }

    const handleDelete = async () => {
        if (docDetail?.id !== 0) {
            // handleDeleteDocs()
            alert('how to delete')
            return
        }
        setDocDetail((prev) => ({ id: prev?.id ?? 0 }))
    }

    return (
        <Card component={Stack} sx={{ p: 2, borderRadius: 2 }}>
            {docDetail?.url ? (
                <Box sx={{ p: 2, borderRadius: 2, width: '100%' }}>
                    {docDetail?.type === 'application/pdf' ? (
                        <Document file={docDetail.url}>
                            <Page
                                scale={0.5}
                                pageNumber={1}
                                renderTextLayer={false}
                                renderAnnotationLayer={false}
                            />
                        </Document>
                    ) : (
                        <Box
                            component="img"
                            sx={{
                                width: '100%',
                                objectFit: 'contain',
                                maxHeight: '40vh',
                            }}
                            src={docDetail?.url}
                        />
                    )}
                </Box>
            ) : null}
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <Stack gap={0.75}>
                    <Typography variant="h6">{title}</Typography>
                    <Typography
                        variant="caption"
                        sx={{ wordBreak: 'break-word' }}
                    >
                        {docDetail?.name ?? 'Filename appears here'}
                    </Typography>
                </Stack>
                {docDetail?.url ? (
                    <IconButton onClick={handleDelete}>
                        <Box
                            component="img"
                            src="/assets/icons/deleteIcon.svg"
                        />
                    </IconButton>
                ) : (
                    <Stack component="label">
                        <Box
                            sx={{
                                transform: 'rotate(180deg)',
                            }}
                            component="img"
                            src="/assets/icons/download.svg"
                        />
                        <input
                            type="file"
                            accept={AllowedTypes.join(',')}
                            onChange={handleImageChange}
                            hidden
                        />
                    </Stack>
                )}
            </Stack>
        </Card>
    )
}
