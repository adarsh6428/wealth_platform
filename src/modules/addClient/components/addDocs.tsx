import { ChevronRight } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Box,
    Button,
    Card,
    Chip,
    Grid,
    IconButton,
    Stack,
    Theme,
    Typography,
    styled,
    useMediaQuery,
} from '@mui/material'
import { ButtonContainer, LoadingAnimation } from 'src/components'
import { useAddClientContext } from 'src/providers'
import { Nullable } from 'src/utilities'
import { ProfileShortName } from '../constant'
import { useDocs } from '../hooks'

export interface IDocs {
    userDocId?: number
    userId?: string
    custDocId?: number
    customerId?: string
    shortname: string
    docName: string
    type: string[]
    label: string
    isocrchecked: boolean
    persontype: Nullable<string>
    extension: Nullable<string>
    docpath: string
    addeddate: string
    subTypeDisplay?: string
    customer?: Nullable<string>
}
export function AddDocuments() {
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    const {
        uploadedDocs,
        handleUploadDocument,
        handleSetUploadedDocs,
        onSaveAndExit,
        isApiCalling,
        areRequiredDocsUploaded,
        documentFields,
        fetchedDocsFormat,
        handleUploadDialog,
        isFetchingDocs,
    } = useDocs()

    const { clientData } = useAddClientContext()

    return (
        <Stack height="100%">
            {isFetchingDocs ? (
                <LoadingAnimation />
            ) : (
                <AddDocumentsStyled>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    flexDirection: {
                                        xs: 'column',
                                        md: 'column',
                                    },
                                }}
                                gap={2}
                            >
                                <Stack className="additional-docs">
                                    <Typography variant="h5" fontWeight={800}>
                                        Mandatory Documents
                                    </Typography>
                                    <Box className="card-container">
                                        {documentFields?.mandatory?.map(
                                            (card) =>
                                                card.subtypevalue ===
                                                ProfileShortName ? (
                                                    <Card
                                                        className="card"
                                                        key={card.id}
                                                        sx={{ order: -1 }}
                                                    >
                                                        <Stack
                                                            direction="row"
                                                            alignItems="center"
                                                            gap={2}
                                                        >
                                                            {clientData?.docs?.some(
                                                                (doc) =>
                                                                    doc.shortname ===
                                                                    card.subtypevalue
                                                            ) && (
                                                                <Box
                                                                    component="img"
                                                                    src="/assets/icons/new_releases.svg"
                                                                />
                                                            )}

                                                            <Box flex={1}>
                                                                <Typography variant="h6">
                                                                    Profile
                                                                    Photo
                                                                </Typography>
                                                            </Box>
                                                            <IconButton
                                                                onClick={() =>
                                                                    handleUploadDialog(
                                                                        card.subtypevalue
                                                                    )
                                                                }
                                                            >
                                                                <ChevronRight />
                                                            </IconButton>
                                                        </Stack>
                                                    </Card>
                                                ) : (
                                                    <Card
                                                        key={card.id}
                                                        className="card"
                                                    >
                                                        <Stack
                                                            direction="row"
                                                            alignItems="center"
                                                            gap={2}
                                                        >
                                                            {clientData?.docs?.some(
                                                                (doc) =>
                                                                    doc.shortname ===
                                                                    card.subtypevalue
                                                            ) && (
                                                                <Box
                                                                    component="img"
                                                                    src="/assets/icons/new_releases.svg"
                                                                />
                                                            )}

                                                            <Box flex={1}>
                                                                <Typography variant="h6">
                                                                    {
                                                                        card.subtypedisplay
                                                                    }
                                                                </Typography>
                                                            </Box>
                                                            <IconButton
                                                                onClick={() =>
                                                                    handleUploadDialog(
                                                                        card.subtypevalue
                                                                    )
                                                                }
                                                            >
                                                                <ChevronRight />
                                                            </IconButton>
                                                        </Stack>
                                                        <Box
                                                            display="flex"
                                                            gap={1}
                                                        >
                                                            {card.type?.map(
                                                                (type) => (
                                                                    <Chip
                                                                        key={
                                                                            card.id
                                                                        }
                                                                        sx={{
                                                                            marginTop: 1,
                                                                            color: 'common.white',
                                                                            fontSize:
                                                                                '12px',
                                                                            fontWeight: 400,
                                                                            backgroundColor:
                                                                                'primary.dark',
                                                                        }}
                                                                        variant="filled"
                                                                        label={
                                                                            type ===
                                                                            'ID_PROOF'
                                                                                ? 'Proof of identity'
                                                                                : 'Proof of address'
                                                                        }
                                                                        color="info"
                                                                    />
                                                                )
                                                            )}
                                                        </Box>
                                                    </Card>
                                                )
                                        )}
                                    </Box>
                                    <Typography variant="h5" fontWeight={800}>
                                        Optional Documents
                                    </Typography>
                                    <Box className="card-container">
                                        {documentFields?.notMandatory?.map(
                                            (card) => (
                                                <Card
                                                    key={card.id}
                                                    className="card"
                                                >
                                                    <Stack
                                                        direction="row"
                                                        alignItems="center"
                                                        gap={2}
                                                    >
                                                        {clientData?.docs?.some(
                                                            (doc) =>
                                                                doc.shortname ===
                                                                card.subtypevalue
                                                        ) && (
                                                            <Box
                                                                component="img"
                                                                src="/assets/icons/new_releases.svg"
                                                            />
                                                        )}

                                                        <Box flex={1}>
                                                            <Typography variant="h6">
                                                                {
                                                                    card.subtypedisplay
                                                                }
                                                            </Typography>
                                                        </Box>
                                                        <IconButton
                                                            onClick={() =>
                                                                handleUploadDialog(
                                                                    card.subtypevalue
                                                                )
                                                            }
                                                        >
                                                            <ChevronRight />
                                                        </IconButton>
                                                    </Stack>
                                                    <Box display="flex" gap={1}>
                                                        {card.type?.map(
                                                            (type) => (
                                                                <Chip
                                                                    key={
                                                                        card.id
                                                                    }
                                                                    sx={{
                                                                        marginTop: 1,
                                                                        color: 'common.white',
                                                                        fontSize:
                                                                            '12px',
                                                                        fontWeight: 400,
                                                                        backgroundColor:
                                                                            'primary.dark',
                                                                    }}
                                                                    variant="filled"
                                                                    label={
                                                                        type ===
                                                                        'ID_PROOF'
                                                                            ? 'Proof of identity'
                                                                            : 'Proof of address'
                                                                    }
                                                                    color="info"
                                                                />
                                                            )
                                                        )}
                                                    </Box>
                                                </Card>
                                            )
                                        )}
                                    </Box>
                                </Stack>
                            </Box>
                        </Grid>
                    </Grid>
                </AddDocumentsStyled>
            )}
            <ButtonContainer>
                <Button
                    fullWidth={!isDesktop}
                    color="secondary"
                    variant="outlined"
                    onClick={onSaveAndExit}
                    sx={{ fontSize: '0.875rem' }}
                >
                    SAVE AND EXIT
                </Button>
                <LoadingButton
                    disabled={!areRequiredDocsUploaded}
                    loading={isApiCalling}
                    fullWidth={!isDesktop}
                    onClick={() => handleUploadDocument(uploadedDocs, false)}
                    variant="contained"
                    sx={{ fontSize: '0.875rem' }}
                >
                    NEXT STEP
                </LoadingButton>
            </ButtonContainer>
        </Stack>
    )
}

const AddDocumentsStyled = styled(Stack)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    padding: theme.spacing(2),
    position: 'relative',

    // position: 'relative',
    [theme.breakpoints.up('md')]: {
        gap: theme.spacing(2),
    },
    width: '100%',
    '.accordion': {
        width: '100%',
        backgroundColor: theme.palette.background.default,
        [theme.breakpoints.up('md')]: {
            flex: 1,
        },

        '.accDetails-container': {
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(2),

            '.card': {
                display: 'flex',
                padding: theme.spacing(1),
                paddingLeft: theme.spacing(2),
                justifyContent: 'space-between',
                alignItems: 'center',
            },
        },
    },
    '.additional-docs': {
        paddingTop: theme.spacing(2),
        gap: theme.spacing(2),
        [theme.breakpoints.up('md')]: {
            flex: 1,
        },
        '.card-container': {
            display: 'grid',
            gap: theme.spacing(2),
            '.card': {
                display: 'flex',
                padding: theme.spacing(1),
                paddingLeft: theme.spacing(2),
                justifyContent: 'space-between',
                flexDirection: 'column',
            },
        },
    },
    '.button-container': {
        marginTop: 'auto',
        padding: theme.spacing(2),
        bottom: 0,
        left: 0,
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        position: 'absolute',
        gap: theme.spacing(2),
        backgroundColor: theme.palette.common.black,
        '> button': { flex: 1 },
        [theme.breakpoints.up('md')]: {
            '> button': { flex: 'none' },
            justifyContent: 'space-between',
        },
    },
}))

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
})
