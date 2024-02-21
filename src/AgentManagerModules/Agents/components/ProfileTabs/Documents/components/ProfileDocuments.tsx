import { NavigateNextOutlined } from '@mui/icons-material'
import { Box, Button, Divider, Stack, Typography, styled } from '@mui/material'
import clsx from 'clsx'
import { useState } from 'react'
import { useAgentBoardingContext } from 'src/providers'

export const ProfileDocuments = () => {
    const [activeDocNumber, setActiveDocNumber] = useState<number>(0)
    const handleShowCertificate = (value: number) => {
        setActiveDocNumber(value)
    }

    const { agentDetailAPI } = useAgentBoardingContext()
    const docsDetails = agentDetailAPI?.userDocs.filter(
        (docs) => docs.type === 'USER_ID_PROOF'
    )

    const [docDetails, setDocDetails] = useState(docsDetails)

    return (
        <AgentDocumentStyles>
            <Box className="document-container">
                <Stack className="certificate-list">
                    {docDetails?.map((item, index) => (
                        <Stack
                            key={item.userDocId}
                            className={clsx('document-list-item', {
                                active: activeDocNumber === index,
                            })}
                        >
                            <Typography
                                variant="h6"
                                sx={{
                                    width: '100%',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                }}
                            >
                                {item.docName}
                            </Typography>
                            <Divider flexItem />
                            <Button
                                variant="text"
                                className="document-list-btn"
                                disableRipple
                                onClick={() => handleShowCertificate(index)}
                            >
                                View Document
                                <NavigateNextOutlined />
                            </Button>
                        </Stack>
                    ))}
                </Stack>

                {docDetails?.map(
                    (item, index) =>
                        index === activeDocNumber && (
                            <Stack
                                key={item.userDocId}
                                className="image-container"
                            >
                                <Typography
                                    variant="h6"
                                    className="title"
                                    sx={{
                                        width: '100%',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                    }}
                                >
                                    {item.docName}
                                </Typography>
                                <Box className="image-section">
                                    <img
                                        src={item.docpath}
                                        alt="Uploaded"
                                        style={{
                                            maxWidth: '100%',
                                            maxHeight: '350px',
                                            objectFit: 'contain',
                                        }}
                                    />
                                    <Divider />
                                    <Typography
                                        variant="body1"
                                        className="image-title"
                                    >
                                        {item.label}
                                    </Typography>
                                </Box>
                            </Stack>
                        )
                )}
            </Box>
        </AgentDocumentStyles>
    )
}

export const AgentDocumentStyles = styled(Stack)(({ theme }) => ({
    '& .document-container': {
        display: 'grid',
        gridTemplateColumns: '300px 1fr',
        gap: theme.spacing(2.5),
        marginTop: theme.spacing(2),
        marginBottom: theme.spacing(2),
        '& .certificate-list': {
            flexDirection: 'column',
            gap: theme.spacing(2),
        },
        '& .document-list-item': {
            background: theme.palette.background.default,
            borderRadius: theme.spacing(2),
            padding: theme.spacing(1.5),
            gap: theme.spacing(1),
            '&.active': {
                background: theme.palette.background.paper,
            },
            '& .title': {
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: '1',
                WebkitBoxOrient: 'vertical',
            },
            '& .document-list-btn': {
                justifyContent: 'flex-start',
                padding: 0,
                fontSize: '14px',
                alignItems: 'center',
                gap: theme.spacing(1),
            },
        },
        '& .add-more-btn': {
            border: `1px dashed ${theme.palette.info.light}`,
            color: theme.palette.info.light,
            padding: theme.spacing(1.5),
            textAlign: 'center',
            textTransform: 'uppercase',
            fontSize: '14px',
            fontWeight: 700,
            borderRadius: 0,
            background: 'none',
        },
        '& .image-container': {
            padding: theme.spacing(2),
            borderRadius: theme.spacing(2),
            background: theme.palette.background.paper,
            height: 'min-content',
            postion: 'sticky',
            top: '0',
            '& .title': {
                fontSize: '18px',
                fontWeight: 800,
            },
            '& .image-section': {
                background: theme.palette.background.default,
                textAlign: 'center',
                marginTop: theme.spacing(2),
                borderRadius: theme.spacing(2),
                '& img': {
                    paddingTop: theme.spacing(1),
                    paddingBottom: theme.spacing(1),
                },
            },
            '.upload-doc': {
                border: `1px dashed ${theme.palette.info.light}`,
                background: theme.palette.background.paper,
                minHeight: '180px',
                padding: theme.spacing(2),
                marginTop: theme.spacing(2),
                borderRadius: theme.spacing(2),
                display: 'flex',
                flexDirection: 'column',
                gap: theme.spacing(2),
                alignItems: 'center',
                justifyContent: 'center',
            },
            '& .image-title': {
                textAlign: 'left',
                padding: `${theme.spacing(1)} ${theme.spacing(2)}`,
                opacity: 0.8,
            },
            '& .details-item': {
                color: theme.palette.common.lightgrey,
            },
            '.name-container': {
                background: theme.palette.background.default,
                marginTop: theme.spacing(2),
                borderRadius: theme.spacing(1),
                padding: `${theme.spacing(1.5)} ${theme.spacing(2)}`,
                gap: theme.spacing(2),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                '& button': {
                    padding: 0,
                },
            },
        },
        '.required-text': {
            fontSize: '14px',
            fontWeight: '700',
        },
    },
}))
