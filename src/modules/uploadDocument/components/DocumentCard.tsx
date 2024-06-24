import { OpenInFull } from '@mui/icons-material'
import {
    Box,
    Button,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { format } from 'date-fns'
import { FC, useMemo, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { useMutation, useQueryClient } from 'react-query'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import { useGlobalContext } from 'src/providers'
import { useProposalContext } from 'src/providers/proposal'
import { ControlTypeEnum, ILocalPForm } from 'src/providers/proposal/types'
import { IDocDetail } from 'src/utilities'
import { UploadDocumentDialog } from './UploadDocumentDialog'

interface IDocumentCardProps {
    field: ILocalPForm
}

export const DocumentCard: FC<IDocumentCardProps> = ({ field }) => {
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const { openFilePreview } = useGlobalContext()
    const queryClient = useQueryClient()

    const { pValueOptionsByControlId, allPFControls, uploadedDocs } =
        useProposalContext()
    const proposalForm = useFormContext()

    const currentPage = useMemo(
        () =>
            allPFControls?.find(
                (control) =>
                    control.StepGroupID === field.StepGroupID &&
                    control.ControlType === ControlTypeEnum.Page
            ),
        [allPFControls, field.StepGroupID]
    )
    const siblingDrd = useMemo(
        () =>
            allPFControls?.find(
                (control) =>
                    control.ParentId === field.ParentId &&
                    control.ControlType === ControlTypeEnum.Dropdown
            ),
        [allPFControls, field.ParentId]
    )

    const selectedSubTypeDoc = useMemo(() => {
        if (!siblingDrd) return
        const siblingDrdValue = proposalForm.getValues(
            siblingDrd.ControlId
        ) as string
        return pValueOptionsByControlId?.[siblingDrd.ControlId]?.find(
            (option) => option.Value === siblingDrdValue
        )
    }, [pValueOptionsByControlId, proposalForm, siblingDrd])

    const uniqueDocs = uploadedDocs?.filter(
        (doc) =>
            (siblingDrd ?? field)?.ControlId.includes(doc.type) &&
            doc.persontype === currentPage?.Caption
    )

    const handleOpenPreview = (doc: IDocDetail) => {
        const renderedDoc = {
            id: doc.custDocId,
            path: doc.docpath,
        }
        openFilePreview({
            files: [renderedDoc] ?? [],
        })
    }

    const deleteDoc = useMutation(
        ['deleteDocs'],
        (id: number) =>
            authAxios.delete(getApiUrl('deleteDocs', { id: String(id) })),
        {
            onSuccess: () => {
                queryClient.refetchQueries(['getUploadedDocsForProposalForm'])
                toast.success('Document deleted successfully')
            },
        }
    )
    const closeDialog = () => {
        setIsOpen(false)
    }
    const openDialog = () => {
        if (siblingDrd && !selectedSubTypeDoc) return
        setIsOpen(true)
    }

    const label = useMemo(() => {
        const suffix = field.ControlId.split('_').pop()
        return suffix === 'back' ? 'back' : 'front'
    }, [field?.ControlId])

    return (
        <>
            <Stack gap={2}>
                {uniqueDocs?.map((doc, index) => (
                    <Stack direction="column" key={doc.custDocId}>
                        {index !== 0 && <Divider sx={{ mb: 2 }} />}
                        <Stack direction="row" justifyContent="space-between">
                            <Typography variant="h6">
                                {/* {doc.subTypeDisplay} */}
                                {`${doc.shortname} (${doc.label})`}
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
                                <IconButton
                                    sx={{ color: 'info.light' }}
                                    onClick={() =>
                                        deleteDoc.mutate(doc.custDocId)
                                    }
                                >
                                    <Box
                                        component="img"
                                        alt="delete"
                                        src="/assets/icons/deleteIcon.svg"
                                    />
                                </IconButton>
                            </Stack>
                        </Stack>
                        <Typography variant="body2">
                            Fetched on{' '}
                            {format(new Date(doc.addeddate), 'dd/MM/yyyy')}
                        </Typography>
                    </Stack>
                ))}
                <Button
                    variant="contained"
                    fullWidth
                    onClick={openDialog}
                    disabled={
                        (siblingDrd && !selectedSubTypeDoc) ||
                        uniqueDocs.length > 0
                    }
                    sx={{
                        textTransform: 'none',
                    }}
                >
                    {`upload document (${label})`}
                </Button>
            </Stack>
            {isOpen && (
                <UploadDocumentDialog
                    isOpen={isOpen}
                    closeDialog={closeDialog}
                    selectedSubTypeDoc={
                        siblingDrd ? selectedSubTypeDoc! : field
                    }
                    proposerType={currentPage?.Caption ?? 'personType'}
                />
            )}
        </>
    )
}
