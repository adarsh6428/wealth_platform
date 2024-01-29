import { Delete, OpenInFullOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Divider,
    Grid,
    IconButton,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useMemo } from 'react'
import { toast } from 'react-toastify'
import { useGlobalContext } from 'src/providers'
import { useAddAgentContext } from 'src/providers/addAgent'
import { IDocs } from 'src/utilities'
import { useAgentDocs } from '../hooks'

interface IAddAgentDocumentsProps {
    handleSetUploadedDocs: ({
        img,
        value,
    }: {
        img: File
        value: IDocs
    }) => Promise<void>
}
export function AddAgentDocuments({
    handleSetUploadedDocs,
}: IAddAgentDocumentsProps) {
    const { AgentData, setUploadedDocs, uploadedDocs } = useAddAgentContext()
    const { openFilePreview } = useGlobalContext()
    const { handleDeleteDocs } = useAgentDocs()

    const fetchedDocsFormat: IDocs[] | undefined = useMemo(
        () =>
            AgentData?.docs?.reduce((acc: IDocs[], current) => {
                const foundRepeatingObj = acc?.some(
                    (obj) => obj.shortname === current.shortname
                )
                if (foundRepeatingObj) {
                    const result = acc?.map((doc) => {
                        if (
                            doc.shortname === current.shortname &&
                            !doc?.type?.includes(current.type)
                        ) {
                            return {
                                ...doc,
                                type: [...(doc?.type || []), current.type],
                            }
                        }
                        return doc
                    })

                    return result
                }
                return [...acc, { ...current, type: [current.type] }]
            }, []),
        [AgentData]
    )

    const aadharPanRequired = useMemo(() => {
        const aadhar = fetchedDocsFormat?.find((doc) => doc.shortname === 'ACS')
            ?.docpath
        const pan = fetchedDocsFormat?.find((doc) => doc.shortname === 'PAN')
            ?.docpath
        const uploadedAadhar = uploadedDocs?.artifacts?.find(
            (doc) => doc.subtype === 'ACS'
        )?.imagefile
        const uploadedPan = uploadedDocs?.artifacts?.find(
            (doc) => doc.subtype === 'PAN'
        )?.imagefile
        return (aadhar || uploadedAadhar) && (pan || uploadedPan)
    }, [fetchedDocsFormat, uploadedDocs?.artifacts])

    const requiredDocsFormat = useMemo(
        () =>
            AgentData?.requiredDocs
                ?.filter(
                    (requiredDoc) =>
                        !AgentData?.docs?.some(
                            (doc) => doc.shortname === requiredDoc?.subtypevalue
                        )
                )
                .reduce((acc: IDocs[], current) => {
                    const foundSubtypeObj = acc.find(
                        (obj) => obj.subtypevalue === current.subtypevalue
                    )
                    if (foundSubtypeObj) {
                        const result = acc.map((obj) => {
                            if (obj.subtypevalue === current.subtypevalue) {
                                return {
                                    ...obj,
                                    type: [...(obj.type || []), current.type],
                                }
                            }
                            return obj
                        })
                        return result
                    }
                    return [...acc, { ...current, type: [current.type] }]
                }, []),
        [AgentData]
    )

    const handleDeleteLocalDocs = (card: IDocs) => {
        const updatedArtifacts = uploadedDocs?.artifacts?.filter(
            (doc) => doc.subtype !== card.shortname
        )

        setUploadedDocs((p) => {
            if (!p) return null
            return {
                ...p,
                artifacts: updatedArtifacts,
            }
        })
    }
    console.log({ fetchedDocsFormat, requiredDocsFormat })

    return (
        <Stack height="100%">
            <AddAgentDocumentsStyled>
                <Grid container>
                    <Grid item xs={12}>
                        <Box
                            sx={{
                                display: 'flex',
                                flexDirection: { xs: 'column', md: 'column' },
                            }}
                        >
                            <Stack direction="column">
                                <Grid container>
                                    {fetchedDocsFormat?.map((card) => (
                                        <>
                                            <Grid
                                                item
                                                md={12}
                                                key="fetched-docs"
                                            >
                                                <Card
                                                    key={
                                                        card?.subTypeDisplay ??
                                                        card.subtypedisplay ??
                                                        card.shortname
                                                    }
                                                    className="card"
                                                    sx={{
                                                        display: 'flex',
                                                        // padding: 1,
                                                        // paddingLeft: 2,
                                                        justifyContent:
                                                            'space-between',
                                                        alignItems: 'center',
                                                        gap: 2,
                                                    }}
                                                >
                                                    <Box>
                                                        <Typography
                                                            textTransform="uppercase"
                                                            variant="h6"
                                                        >
                                                            {card?.subTypeDisplay ?? // TODO: change after api is fixed
                                                                card.subtypedisplay ??
                                                                card.shortname}
                                                        </Typography>
                                                    </Box>
                                                    <Stack display="block">
                                                        <IconButton
                                                            onClick={() =>
                                                                openFilePreview(
                                                                    {
                                                                        files: [
                                                                            {
                                                                                id: 'userDocId',
                                                                                path:
                                                                                    card?.docpath ??
                                                                                    '',
                                                                            },
                                                                        ],
                                                                    }
                                                                )
                                                            }
                                                        >
                                                            <OpenInFullOutlined />
                                                        </IconButton>
                                                        <IconButton
                                                            sx={{
                                                                color: 'info.light',
                                                            }}
                                                            onClick={() => {
                                                                handleDeleteLocalDocs(
                                                                    card
                                                                )
                                                                handleDeleteDocs(
                                                                    card.userDocId?.toString() ??
                                                                        ''
                                                                )
                                                            }}
                                                        >
                                                            <Delete />
                                                        </IconButton>
                                                    </Stack>
                                                </Card>
                                            </Grid>
                                            <Grid item md={12} my={1}>
                                                <Divider />
                                            </Grid>
                                        </>
                                    ))}
                                </Grid>
                            </Stack>

                            <Stack className="additional-docs">
                                {/* <Box className="card-container"> */}
                                <Grid container>
                                    {requiredDocsFormat?.map((card) => (
                                        <>
                                            <Grid
                                                item
                                                md={12}
                                                key="req-docs"
                                                sx={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent:
                                                        'space-between',
                                                }}
                                            >
                                                <Typography variant="h6">
                                                    {card.subtypedisplay}
                                                </Typography>
                                                {uploadedDocs?.artifacts?.some(
                                                    (doc) =>
                                                        doc.subtype ===
                                                        card.subtypevalue
                                                ) ? (
                                                    <Grid>
                                                        <Button
                                                            component="label"
                                                            variant="text"
                                                            sx={{
                                                                color: 'error.main',
                                                            }}
                                                            onClick={() => {
                                                                handleDeleteLocalDocs(
                                                                    card
                                                                )
                                                            }}
                                                        >
                                                            REMOVE
                                                        </Button>
                                                    </Grid>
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
                                                            onChange={(e) => {
                                                                if (
                                                                    e.target
                                                                        .files &&
                                                                    e.target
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
                                                                        e.target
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
                                                                        e.target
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
                                            </Grid>
                                            <Grid item md={12} my={1}>
                                                <Divider />
                                            </Grid>
                                        </>
                                    ))}
                                </Grid>
                                {/* </Box> */}
                            </Stack>
                        </Box>
                    </Grid>
                </Grid>
                {!aadharPanRequired && (
                    <Typography sx={{ color: 'error.main' }}>
                        Pan and Aadhaar card images are required
                    </Typography>
                )}
            </AddAgentDocumentsStyled>
        </Stack>
    )
}

const AddAgentDocumentsStyled = styled(Stack)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    // padding: theme.spacing(2),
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
                // padding: theme.spacing(1),
                // paddingLeft: theme.spacing(2),
                justifyContent: 'space-between',
                alignItems: 'center',
            },
        },
    },
    '.additional-docs': {
        // paddingTop: theme.spacing(2),
        // gap: theme.spacing(2),
        [theme.breakpoints.up('md')]: {
            flex: 1,
        },
        '.card-container': {
            display: 'grid',
            // gap: theme.spacing(2),
            '.card': {
                display: 'flex',
                // padding: theme.spacing(1),
                // paddingLeft: theme.spacing(2),
                justifyContent: 'space-between',
                alignItems: 'center',
            },
        },
    },
    '.button-container': {
        marginTop: 'auto',
        // padding: theme.spacing(2),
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
