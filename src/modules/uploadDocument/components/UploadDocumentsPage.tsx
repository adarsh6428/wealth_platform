import { ExpandMore } from '@mui/icons-material'
import { Card, Container, IconButton, Stack, Typography } from '@mui/material'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { IPForm } from 'src/providers/proposal/types'

export const UploadDocumentsPage = () => {
    const { data: documentControls } = useQuery(
        'getControlsForUpload',
        () =>
            authAxios.post(
                getApiUrl('getProposalFormData', {
                    productId: '21033',
                    partnerId: '1',
                    sameProposer: '1',
                })
            ),
        {
            select: (data) => {
                const res = JSON.parse(data.data.response).Responce
                    .PFProductMappingFormData as IPForm[]
                const documentCollectionGroup = res?.find(
                    (control) => control?.ControlId === 'grp_DocumentCollection'
                )
                const documentControls = res?.filter(
                    (control) => control?.ParentId === 'grp_DocumentCollection'
                )
                return documentControls
            },
            onError: (error) => console.error(error),
        }
    )
    console.log('controlsForUpload', documentControls)

    return (
        <Container
            sx={{
                p: 2,
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
            }}
        >
            <Stack>
                <Typography>Documents Collection</Typography>
            </Stack>
            <Stack gap={2}>
                {documentControls?.map((control) => (
                    <Card
                        key={control.ControlId}
                        sx={{ p: 2, borderRadius: 4 }}
                    >
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                        >
                            <Stack>
                                <Typography>{control?.Caption}</Typography>
                                <Typography variant="caption">
                                    {control?.Caption}
                                </Typography>
                            </Stack>
                            <IconButton sx={{ alignSelf: 'flex-start' }}>
                                <ExpandMore
                                    sx={{
                                        color: 'info.light',
                                        // transform: isExpanded
                                        //     ? 'rotateX(180deg)'
                                        //     : '',
                                        transition: '0.1s ease',
                                    }}
                                />
                            </IconButton>
                        </Stack>
                    </Card>
                ))}
            </Stack>
        </Container>
    )
}
