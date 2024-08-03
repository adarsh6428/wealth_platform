import { OpenInFull } from '@mui/icons-material'
import { Card, IconButton, Stack, Typography } from '@mui/material'
import { useGlobalContext } from 'src/providers'
import { IDocDetail } from 'src/utilities'

export const DocCard = ({ doc }: { doc: IDocDetail }) => {
    const { openFilePreview } = useGlobalContext()
    const handleOpenPreview = (doc: IDocDetail) => {
        const renderedDoc = {
            id: doc.custDocId,
            path: doc.docpath,
        }
        openFilePreview({
            files: [renderedDoc] ?? [],
        })
    }
    return (
        <Card key={doc.custDocId}>
            <Stack className="content-between" p={2}>
                <Typography variant="body1">{doc.subTypeDisplay}</Typography>
                <Stack flexDirection="row">
                    <IconButton
                        onClick={() => {
                            handleOpenPreview(doc)
                        }}
                    >
                        <OpenInFull />
                    </IconButton>
                    {/* <IconButton>
                                    <Delete
                                        sx={{ color: 'common.redWarning' }}
                                    />
                                </IconButton> */}
                </Stack>
            </Stack>
        </Card>
    )
}
