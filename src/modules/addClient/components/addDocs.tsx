import { Delete, ExpandMore, OpenInFullOutlined } from '@mui/icons-material'
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Box,
    Button,
    Card,
    Chip,
    CircularProgress,
    Grid,
    IconButton,
    Stack,
    Theme,
    Typography,
    styled,
    useMediaQuery,
} from '@mui/material'
import { useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { useAdminDocs } from 'src/AgentManagerModules'
import { ButtonContainer } from 'src/components'
import { useAddClientContext, useGlobalContext } from 'src/providers'
import { IArtifacts, IUploadedDocs, Nullable } from 'src/utilities'
import { useCustomerStore, useDocs } from '../hooks'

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
    const [isAccordionExpanded, setIsAccordionExpanded] = useState(false)
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    const { clientData, isSkippingKyc } = useAddClientContext()

    const { customerId } = useCustomerStore()
    const [uploadedDocs, setUploadedDocs] = useState<Nullable<IUploadedDocs>>({
        customerId,
    })

    const { openFilePreview } = useGlobalContext()
    const {
        handleUploadDocument,
        handleSetUploadedDocs,
        onSaveAndExit,
        isApiCalling,
    } = useDocs({
        setUploadedDocs,
        uploadedDocs,
    })
    const { deleteAdminDocs } = useAdminDocs()

    const fetchedDocsFormat: IDocs[] | undefined = useMemo(
        () =>
            clientData?.docs?.reduce((acc: IDocs[], current) => {
                const foundRepeatingObj = acc?.some(
                    (obj) => obj.shortname === current.shortname
                )
                if (foundRepeatingObj) {
                    const result = acc?.map((doc) => {
                        if (
                            doc.shortname === current.shortname &&
                            !doc.type.includes(current.type)
                        ) {
                            return {
                                ...doc,
                                type: [...doc.type, current.type],
                            }
                        }
                        return doc
                    })

                    return result
                }
                return [...acc, { ...current, type: [current.type] }]
            }, []),
        [clientData]
    )

    const requiredDocsFormat = useMemo(
        () =>
            clientData?.requiredDocs
                ?.filter(
                    (requiredDoc) =>
                        !clientData?.docs?.some(
                            (doc) => doc.shortname === requiredDoc?.subtypevalue
                        )
                )
                .reduce((acc: IArtifacts[], current) => {
                    const foundSubtypeObj = acc.find(
                        (obj) => obj.subtypevalue === current.subtypevalue
                    )
                    if (foundSubtypeObj) {
                        const result = acc.map((obj) => {
                            if (obj.subtypevalue === current.subtypevalue) {
                                return {
                                    ...obj,
                                    type: [...obj.type, current.type],
                                }
                            }
                            return obj
                        })
                        return result
                    }
                    return [...acc, { ...current, type: [current.type] }]
                }, []),
        [clientData]
    )

    const handleDeleteDocs = (id: number) => {
        deleteAdminDocs.mutate({
            docId: id,
        })
    }

    return (
        <Stack height="100%">
            <AddDocumentsStyled>
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <Box
                            sx={{
                                display: 'flex',
                                flexDirection: { xs: 'column', md: 'column' },
                            }}
                            gap={2}
                        >
                            <Accordion
                                className="accordian"
                                elevation={0}
                                onClick={
                                    isDesktop
                                        ? undefined
                                        : () =>
                                              setIsAccordionExpanded((e) => !e)
                                }
                                expanded={isDesktop || isAccordionExpanded}
                            >
                                <AccordionSummary
                                    expandIcon={
                                        !isDesktop ? (
                                            <ExpandMore color="secondary" />
                                        ) : null
                                    }
                                    sx={{
                                        padding: 0,
                                        bgcolor: 'background.default',
                                        margin: { xs: 0 },
                                        border: 'transparent',
                                    }}
                                >
                                    <Typography variant="h5" fontWeight={800}>
                                        Fetched Documents
                                    </Typography>
                                </AccordionSummary>

                                <AccordionDetails
                                    sx={{
                                        padding: 0,
                                        backgroundColor: 'background.default',
                                    }}
                                >
                                    <Stack direction="column" gap={2}>
                                        <Grid container spacing={2}>
                                            {fetchedDocsFormat?.map(
                                                (card, index) => (
                                                    <Grid
                                                        item
                                                        md={4}
                                                        xs={12}
                                                        key="fetched-docs"
                                                    >
                                                        <Card
                                                            key={
                                                                card?.shortname
                                                            }
                                                            className="card"
                                                            sx={{
                                                                display: 'flex',
                                                                padding: 1,
                                                                paddingLeft: 2,
                                                                justifyContent:
                                                                    'space-between',
                                                                alignItems:
                                                                    'center',
                                                                gap: 2,
                                                            }}
                                                        >
                                                            <Box>
                                                                <Typography
                                                                    textTransform="uppercase"
                                                                    variant="h6"
                                                                >
                                                                    {
                                                                        card.shortname
                                                                    }
                                                                </Typography>
                                                                <Box
                                                                    display="flex"
                                                                    gap={1}
                                                                >
                                                                    {card?.type?.map(
                                                                        (
                                                                            type
                                                                        ) => (
                                                                            <Chip
                                                                                key={
                                                                                    type
                                                                                }
                                                                                disabled
                                                                                sx={{
                                                                                    marginTop: 1,
                                                                                    color: 'common.black',
                                                                                }}
                                                                                variant="filled"
                                                                                label={
                                                                                    type ===
                                                                                    'ID_PROOF'
                                                                                        ? 'POI'
                                                                                        : 'POA'
                                                                                }
                                                                                color="info"
                                                                            />
                                                                        )
                                                                    )}
                                                                </Box>
                                                            </Box>
                                                            <IconButton
                                                                onClick={() =>
                                                                    openFilePreview(
                                                                        {
                                                                            files: [
                                                                                {
                                                                                    id: 'userDocId',
                                                                                    path: card.docpath,
                                                                                },
                                                                            ],
                                                                        }
                                                                    )
                                                                }
                                                            >
                                                                <OpenInFullOutlined />
                                                            </IconButton>
                                                        </Card>
                                                    </Grid>
                                                )
                                            )}
                                        </Grid>
                                    </Stack>
                                </AccordionDetails>
                            </Accordion>
                            <Stack className="additional-docs">
                                <Typography variant="h5" fontWeight={800}>
                                    Additional Documents
                                </Typography>
                                <Box className="card-container">
                                    <Grid container spacing={2}>
                                        {requiredDocsFormat?.map(
                                            (card, index) => (
                                                <Grid
                                                    item
                                                    md={4}
                                                    xs={12}
                                                    key="req-docs"
                                                >
                                                    <Card
                                                        key={card.id}
                                                        className="card"
                                                    >
                                                        <Box>
                                                            <Typography variant="h6">
                                                                {
                                                                    card.subtypedisplay
                                                                }
                                                            </Typography>
                                                            <Box
                                                                display="flex"
                                                                gap={1}
                                                            >
                                                                {card.type?.map(
                                                                    (type) => (
                                                                        <Chip
                                                                            disabled
                                                                            key={
                                                                                card.id
                                                                            }
                                                                            sx={{
                                                                                marginTop: 1,
                                                                                color: 'common.black',
                                                                            }}
                                                                            variant="filled"
                                                                            label={
                                                                                type ===
                                                                                'ID_PROOF'
                                                                                    ? 'POI'
                                                                                    : 'POA'
                                                                            }
                                                                            color="info"
                                                                        />
                                                                    )
                                                                )}
                                                            </Box>
                                                        </Box>
                                                        {uploadedDocs?.artifacts?.some(
                                                            (doc) =>
                                                                doc.subtype ===
                                                                card.subtypevalue
                                                        ) ? (
                                                            <IconButton
                                                                sx={{
                                                                    color: 'info.light',
                                                                }}
                                                                onClick={() => {
                                                                    console.log(
                                                                        uploadedDocs
                                                                    )
                                                                    // handleDeleteDocs(
                                                                    //     doc?.custDocId?.toString() ??
                                                                    //         ''
                                                                    // )
                                                                }}
                                                            >
                                                                <Delete />
                                                            </IconButton>
                                                        ) : (
                                                            <Button
                                                                component="label"
                                                                variant="text"
                                                                color="secondary"
                                                                disabled={uploadedDocs?.artifacts?.some(
                                                                    (doc) =>
                                                                        doc.subtype ===
                                                                        card.subtypevalue
                                                                )}
                                                            >
                                                                UPLOAD
                                                                <VisuallyHiddenInput
                                                                    type="file"
                                                                    accept="image/* , application/pdf"
                                                                    onChange={(
                                                                        e
                                                                    ) => {
                                                                        if (
                                                                            e
                                                                                .target
                                                                                .files &&
                                                                            e
                                                                                .target
                                                                                .files[0]
                                                                        ) {
                                                                            const allowedTypes =
                                                                                [
                                                                                    'image/jpeg',
                                                                                    'image/jpg',
                                                                                    'image/png',
                                                                                    'application/pdf',
                                                                                ]
                                                                            const selectedFileType =
                                                                                e
                                                                                    .target
                                                                                    .files[0]
                                                                                    .type

                                                                            if (
                                                                                !allowedTypes.includes(
                                                                                    selectedFileType
                                                                                )
                                                                            ) {
                                                                                return toast.error(
                                                                                    'Invalid File Type'
                                                                                )
                                                                            }
                                                                            if (
                                                                                e
                                                                                    .target
                                                                                    .files[0]
                                                                                    .size >
                                                                                5000000
                                                                            ) {
                                                                                return toast.error(
                                                                                    'Maximum Image size is 5MB'
                                                                                )
                                                                            }

                                                                            handleSetUploadedDocs(
                                                                                {
                                                                                    img: e
                                                                                        .target
                                                                                        .files[0],
                                                                                    value: card,
                                                                                }
                                                                            )
                                                                        }
                                                                    }}
                                                                />
                                                            </Button>
                                                        )}
                                                    </Card>
                                                </Grid>
                                            )
                                        )}
                                    </Grid>
                                </Box>
                            </Stack>
                        </Box>
                    </Grid>
                </Grid>
            </AddDocumentsStyled>
            <ButtonContainer>
                <Button
                    fullWidth={!isDesktop}
                    color="secondary"
                    variant="outlined"
                    onClick={onSaveAndExit}
                >
                    SAVE AND EXIT
                </Button>
                <Button
                    fullWidth={!isDesktop}
                    onClick={() => handleUploadDocument(uploadedDocs, false)}
                    variant="contained"
                >
                    {isApiCalling ? (
                        <CircularProgress color="secondary" size={20} />
                    ) : (
                        'NEXT STEP'
                    )}
                </Button>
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
                alignItems: 'center',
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
