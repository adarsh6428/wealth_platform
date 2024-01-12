import { Delete, OpenInFull } from '@mui/icons-material'
import { Divider, IconButton, Stack, Typography } from '@mui/material'
import { format } from 'date-fns'
import { useGlobalContext } from 'src/providers'
import { ICustomerAllDetails } from 'src/utilities'

interface IClientDocsProps {
    handleDeleteDocs: (id: string) => void
    uniqueDocs: ICustomerAllDetails['docDetails']
}
export const ClientDocs = ({
    handleDeleteDocs,
    uniqueDocs,
}: IClientDocsProps) => {
    const { openFilePreview } = useGlobalContext()
    const disableDelete = ['ACS', 'PAN']

    return (
        <Stack>
            <Stack direction="column" gap={2}>
                {uniqueDocs?.map((doc, index) => (
                    <Stack direction="column" key={doc.custDocId}>
                        {index !== 0 && <Divider sx={{ mb: 2 }} />}
                        <Stack direction="row" justifyContent="space-between">
                            <Typography variant="h6">
                                {doc.subTypeDisplay}
                            </Typography>
                            <Stack direction="row" gap={1}>
                                <IconButton
                                    onClick={() =>
                                        openFilePreview({
                                            files: [
                                                {
                                                    id: doc.custDocId ?? '',
                                                    path: doc.docpath,
                                                },
                                            ],
                                        })
                                    }
                                    sx={{ color: 'info.light' }}
                                >
                                    <OpenInFull />
                                </IconButton>
                                <IconButton
                                    disabled={disableDelete.includes(
                                        doc.shortname
                                    )}
                                    sx={{ color: 'info.light' }}
                                    onClick={() =>
                                        handleDeleteDocs(
                                            doc?.custDocId?.toString() ?? ''
                                        )
                                    }
                                >
                                    <Delete />
                                </IconButton>
                            </Stack>
                        </Stack>
                        <Typography variant="body2">
                            Fetched on{' '}
                            {format(new Date(doc.addeddate), 'dd/MM/yyyy')}
                        </Typography>
                    </Stack>
                ))}
            </Stack>
        </Stack>
    )
}
