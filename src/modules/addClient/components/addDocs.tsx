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
import { EAddClientSteps, useAddClient } from '..'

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
    const [isAccordianExpanded, setIsAccordianExpanded] = useState(false)
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    return (
        <AddDocumentsStyled>
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                }}
            >
                <Accordion
                    className="accordian"
                    elevation={0}
                    onClick={
                        isDesktop
                            ? undefined
                            : () => setIsAccordianExpanded((e) => !e)
                    }
                    expanded={isDesktop || isAccordianExpanded}
                >
                    <AccordionSummary
                        expandIcon={
                            !isDesktop ? <ExpandMore color="secondary" /> : null
                        }
                        sx={{ padding: 0 }}
                    >
                        <Typography variant="h5" fontWeight={800}>
                            Fetched Documents
                        </Typography>
                    </AccordionSummary>

                    <AccordionDetails>
                        <Box className="accDetails-container">
                            {fetchedDocs.map((card, cardIndex) => (
                                <Card id={card.label} className="card">
                                    <Box>
                                        <Typography variant="h6">
                                            {card.label}
                                        </Typography>
                                        <Box display="flex" gap={1}>
                                            {card.chips.map(
                                                (chip, chipIndex) => (
                                                    <Chip
                                                        clickable
                                                        sx={{ marginTop: 1 }}
                                                        variant={
                                                            chip.isSelected
                                                                ? 'filled'
                                                                : 'outlined'
                                                        }
                                                        label={chip.title}
                                                        color="secondary"
                                                        onClick={() => {
                                                            const updatedCardData =
                                                                [...fetchedDocs]
                                                            updatedCardData[
                                                                cardIndex
                                                            ].chips[
                                                                chipIndex
                                                            ].isSelected =
                                                                !chip.isSelected
                                                            setFetchedDocs(
                                                                updatedCardData
                                                            )
                                                        }}
                                                    />
                                                )
                                            )}
                                        </Box>
                                    </Box>
                                    <IconButton>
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
                            <Card id={card.label} className="card">
                                <Box>
                                    <Typography variant="h6">
                                        {card.label}
                                    </Typography>
                                    <Box display="flex" gap={1}>
                                        {card.chips.map((chip, chipIndex) => (
                                            <Chip
                                                clickable
                                                sx={{ marginTop: 1 }}
                                                variant={
                                                    chip.isSelected
                                                        ? 'filled'
                                                        : 'outlined'
                                                }
                                                label={chip.title}
                                                color="secondary"
                                                onClick={() => {
                                                    const updatedCardData = [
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
                                        ))}
                                    </Box>
                                </Box>
                                <Typography variant="h6">UPLOAD</Typography>
                            </Card>
                        ))}
                    </Box>
                </Stack>
            </Box>
            <Stack className="button-container">
                <Button color="secondary" variant="outlined">
                    SAVE AND EXIT
                </Button>
                <Button
                    onClick={() => setActiveStep(EAddClientSteps.declaration)}
                    variant="contained"
                >
                    NEXT STEP
                </Button>
            </Stack>
        </AddDocumentsStyled>
    )
}

const AddDocumentsStyled = styled(Stack)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    padding: theme.spacing(2),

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
                padding: theme.spacing(2),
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
                padding: theme.spacing(2),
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
        backgroundColor: theme.palette.background.default,
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        position: 'absolute',
        '> button': { flex: 1 },
        [theme.breakpoints.up('md')]: {
            '> button': { flex: 'none' },
            justifyContent: 'space-between',
        },
    },
}))
