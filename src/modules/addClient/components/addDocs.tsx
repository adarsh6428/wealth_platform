/* eslint-disable react/jsx-key */
import { ExpandMore, OpenInFullOutlined } from '@mui/icons-material'
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Box,
    Button,
    Card,
    Chip,
    IconButton,
    Stack,
    Theme,
    Typography,
    styled,
    useMediaQuery,
} from '@mui/material'
import { useState } from 'react'
import { ButtonContainer } from 'src/components'
import {
    EAddClientSteps,
    useAddClientContext,
    useGlobalContext,
} from 'src/providers'

const fetchCardData = [
    {
        label: 'Aadhaar Card',
        chips: [
            {
                title: 'POI',
                isSelected: false,
            },
            {
                title: 'POA',
                isSelected: false,
            },
        ],
    },
    {
        label: 'Voter ID Card',
        chips: [
            {
                title: 'POI',
                isSelected: false,
            },
            {
                title: 'POA',
                isSelected: false,
            },
        ],
    },
]

const cardData = [
    {
        label: 'PAN Card',
        chips: [
            {
                title: 'POI',
                isSelected: false,
            },
            {
                title: 'POA',
                isSelected: false,
            },
        ],
    },
    {
        label: 'Client Profile Photo',
        chips: [
            {
                title: 'POI',
                isSelected: false,
            },
            {
                title: 'POA',
                isSelected: false,
            },
        ],
    },
]
export function AddDocuments({
    setActiveStep,
}: {
    setActiveStep: React.Dispatch<EAddClientSteps>
}) {
    const [fetchedDocs, setFetchedDocs] = useState(fetchCardData)
    const [additionalDocs, setAdditionalDocs] = useState(cardData)
    const [isAccordionExpanded, setIsAccordionExpanded] = useState(false)
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    const { clientData } = useAddClientContext()
    console.log(clientData?.docs, 'docs')

    const { openFilePreview } = useGlobalContext()
    const { setUploadedDocuments, setClientData, setIsAddClientOpen } =
        useAddClientContext()
    return (
        <Stack height="100%">
            <AddDocumentsStyled>
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                    }}
                    gap={2}
                >
                    <Accordion
                        className="accordian"
                        elevation={0}
                        onClick={
                            isDesktop
                                ? undefined
                                : () => setIsAccordionExpanded((e) => !e)
                        }
                        expanded={isDesktop || isAccordionExpanded}
                    >
                        <AccordionSummary
                            expandIcon={
                                !isDesktop ? (
                                    <ExpandMore color="secondary" />
                                ) : null
                            }
                            sx={{ padding: 0, margin: { xs: 0, md: '-11px' } }}
                        >
                            <Typography variant="h5" fontWeight={800}>
                                Fetched Documents
                            </Typography>
                        </AccordionSummary>

                        <AccordionDetails sx={{ padding: 0 }}>
                            <Box className="accDetails-container">
                                {clientData?.docs.map((card, cardIndex) => (
                                    <Card
                                        key={card.type}
                                        id={card.type}
                                        className="card"
                                    >
                                        <Box>
                                            <Typography
                                                textTransform="uppercase"
                                                variant="h6"
                                            >
                                                {card.type}
                                            </Typography>
                                            <Box display="flex" gap={1}>
                                                {Object.entries(
                                                    card.metadata
                                                ).map((chip, chipIndex) => (
                                                    <Chip
                                                        disabled
                                                        // key={
                                                        //     chip[1]
                                                        //         .additionalProp1
                                                        // }

                                                        sx={{
                                                            marginTop: 1,
                                                        }}
                                                        variant="filled"
                                                        label={chip[1]}
                                                        color="info"
                                                        onClick={() => {
                                                            console.log(
                                                                chip,
                                                                'Chip'
                                                            )
                                                        }}
                                                    />
                                                ))}
                                            </Box>
                                        </Box>
                                        <IconButton
                                            onClick={() =>
                                                openFilePreview({
                                                    files:
                                                        card?.artifacts ?? [],
                                                })
                                            }
                                        >
                                            <OpenInFullOutlined />
                                        </IconButton>
                                    </Card>
                                ))}
                            </Box>
                        </AccordionDetails>
                    </Accordion>

                    <Stack className="additional-docs">
                        <Typography variant="h5" fontWeight={800}>
                            Additional Documents
                        </Typography>
                        <Box className="card-container">
                            {additionalDocs.map((card, cardIndex) => (
                                <Card
                                    key={card.label}
                                    id={card.label}
                                    className="card"
                                >
                                    <Box>
                                        <Typography variant="h6">
                                            {card.label}
                                        </Typography>
                                        <Box display="flex" gap={1}>
                                            {card.chips.map(
                                                (chip, chipIndex) => (
                                                    <Chip
                                                        disabled
                                                        key={
                                                            chip.title +
                                                            chip.isSelected
                                                        }
                                                        sx={{
                                                            marginTop: 1,
                                                            backgroundColor:
                                                                'common.white',
                                                            color: 'common.black',
                                                        }}
                                                        // variant={
                                                        //     chip.isSelected
                                                        //         ? 'filled'
                                                        //         : 'outlined'
                                                        // }
                                                        variant="filled"
                                                        label={chip.title}
                                                        // color="info"

                                                        onClick={() => {
                                                            const updatedCardData =
                                                                [
                                                                    ...additionalDocs,
                                                                ]
                                                            updatedCardData[
                                                                cardIndex
                                                            ].chips[
                                                                chipIndex
                                                            ].isSelected =
                                                                !chip.isSelected
                                                            setAdditionalDocs(
                                                                updatedCardData
                                                            )
                                                        }}
                                                    />
                                                )
                                            )}
                                        </Box>
                                    </Box>
                                    <Button
                                        component="label"
                                        variant="text"
                                        color="secondary"
                                    >
                                        {' '}
                                        UPLOAD
                                        <VisuallyHiddenInput
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => {
                                                if (
                                                    e.target.files &&
                                                    e.target.files[0]
                                                ) {
                                                    setFetchedDocs((p) => [
                                                        ...p,
                                                        card,
                                                    ])
                                                    setAdditionalDocs(
                                                        (prevDocs) =>
                                                            prevDocs.filter(
                                                                (item, index) =>
                                                                    index !==
                                                                    cardIndex
                                                            )
                                                    )

                                                    const url =
                                                        URL.createObjectURL(
                                                            e.target.files[0]
                                                        )
                                                    setClientData((p) => {
                                                        if (!p) return null

                                                        return {
                                                            ...p,
                                                            docs: [
                                                                ...(p?.docs ??
                                                                    []),
                                                                {
                                                                    id: '12333212',
                                                                    type: card.label,
                                                                    subtype:
                                                                        'front',
                                                                    isactive:
                                                                        true,
                                                                    isdeleted:
                                                                        false,
                                                                    deletedOn: 0,
                                                                    addedon: 0,
                                                                    updatedon: 0,
                                                                    metadata: {
                                                                        additionalProp1:
                                                                            'POA',
                                                                        additionalProp2:
                                                                            'POI',
                                                                        additionalProp3:
                                                                            '',
                                                                    },
                                                                    artifacts: [
                                                                        {
                                                                            id: '12333212',
                                                                            path: url,
                                                                            label: card.label,
                                                                            isOcrchecked:
                                                                                false,
                                                                            isdeleted:
                                                                                false,
                                                                            deletedon: 0,
                                                                            addedon: 1,
                                                                        },
                                                                    ],
                                                                },
                                                            ],
                                                        }
                                                    })
                                                    setUploadedDocuments(
                                                        url,
                                                        card.label
                                                    )
                                                }
                                            }}
                                        />
                                    </Button>
                                </Card>
                            ))}
                        </Box>
                    </Stack>
                </Box>
            </AddDocumentsStyled>
            <ButtonContainer>
                <Button
                    fullWidth={!isDesktop}
                    color="secondary"
                    variant="outlined"
                    onClick={() => setIsAddClientOpen(false)}
                >
                    SAVE AND EXIT
                </Button>
                <Button
                    fullWidth={!isDesktop}
                    onClick={() => setActiveStep(EAddClientSteps.declaration)}
                    variant="contained"
                >
                    NEXT STEP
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
        padding: theme.spacing(2),
        gap: theme.spacing(2),
    },
    width: '100%',
    '.accordian': {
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
                flex: 1,
                display: 'flex',
                padding: theme.spacing(1),
                justifyContent: 'space-between',
                alignItems: 'center',
            },
        },
    },
    '.additional-docs': {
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
