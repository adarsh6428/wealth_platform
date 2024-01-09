import { Delete, OpenInFull } from '@mui/icons-material'
import {
    CircularProgress,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { AxiosResponse } from 'axios'
import { format } from 'date-fns'
import { UseQueryResult } from 'react-query'
import { IDocs } from 'src/modules/addClient/components'
import { useGlobalContext } from 'src/providers'

interface IClientDocsProps {
    getFetchedDocuments: UseQueryResult<AxiosResponse, unknown>
    handleDeleteDocs: (id: string) => void
    uniqueDocs: IDocs[] | undefined
}
export const ClientDocs = ({
    getFetchedDocuments,
    handleDeleteDocs,
    uniqueDocs,
}: IClientDocsProps) => {
    const { openFilePreview } = useGlobalContext()

    return (
        <Stack>
            {getFetchedDocuments.isLoading ? (
                <CircularProgress
                    color="secondary"
                    size={40}
                    sx={{ alignSelf: 'center' }}
                />
            ) : (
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
                                        disabled={doc.shortname === 'PAN'}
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
            )}
        </Stack>
    )
}
