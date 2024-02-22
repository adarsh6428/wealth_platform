import { Check, Delete, Done, NavigateNextOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Chip,
    CircularProgress,
    Container,
    Dialog,
    Divider,
    Icon,
    IconButton,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { ChangeEvent, useEffect, useRef, useState } from 'react'
import { Document, Page } from 'react-pdf'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAdminDocs, useUpdateAgent } from 'src/AgentManagerModules'
import { useViewPort } from 'src/hooks'
import { IAgentInfo, useAddAgentContext } from 'src/providers/addAgent'
import { UserDoc } from 'src/utilities'
import { SuccessOrientation } from '.'

interface FileData {
    name: string
    subtype: string
    file: string
    fileName: string
    userDocId: number
    isRequired: boolean
}

export const AddKycCertiticates = () => {
    const theme = useTheme()
    const [isWelcomeDialogOpen, setIsWelcomeDialogOpen] =
        useState<boolean>(true)
    const { AgentData, setAgentData } = useAddAgentContext()

    const [formCertificateNumber, setFormCertificateNumber] =
        useState<number>(0)
    const [isTrainingComplete, setIsTrainginComplete] = useState<boolean>(false)
    const maxCertificatesLength = 10

    const { updateAgentDetail } = useUpdateAgent()
    const { saveAdminDocs, deleteAdminDocs } = useAdminDocs()
    const { isDesktop } = useViewPort()
    const onLearnClick = () => {
        updateAgentDetail.mutate({
            userId: AgentData?.userId ?? '',
            loggedUserID: AgentData?.userId ?? '',
            stagecode: 'ACTV',
        })
    }

    const [filesData, setFilesData] = useState<FileData[]>([
        {
            name: 'IRDAI Agent Pre-Licensing Certificate',
            subtype: 'IGRP',
            file: '',
            fileName: '',
            userDocId: 1,
            isRequired: true,
        },
        {
            name: 'IC-38 Certification',
            subtype: 'IC',
            file: '',
            fileName: '',
            userDocId: 0,
            isRequired: true,
        },
        {
            name: 'Motor Insurance Agent Exam (MIAE)',
            subtype: 'MT',
            file: '',
            fileName: '',
            userDocId: -1,
            isRequired: true,
        },
    ])

    const checkFilesValidity = (files: FileData[]): boolean =>
        files.every((file) => !file.isRequired || file.file !== '')

    const isValid = checkFilesValidity(filesData)

    const handleDeleteCertificate = (id: number) => {
        deleteAdminDocs.mutate(
            {
                docId: id,
            },
            {
                onSuccess: () => {
                    setFilesData((prevState) =>
                        prevState.map((fileData, index) => {
                            if (index === formCertificateNumber) {
                                return {
                                    ...fileData,
                                    file: '',
                                    fileName: '',
                                    userDocId: 1,
                                }
                            }
                            return fileData
                        })
                    )
                },
            }
        )
    }

    const handleAddCertificate = () => {
        setFilesData((prevFilesData) => {
            const newCertificateNumber = prevFilesData.length
            const newCertificate = {
                name: `Additional Certificate ${newCertificateNumber - 2}`,
                subtype: 'other',
                file: '',
                fileName: '',
                userDocId: newCertificateNumber,
                isRequired: false,
            }
            return [...prevFilesData, newCertificate]
        })
    }

    const handleShowCertificate = (value: number) => {
        setFormCertificateNumber(value)
    }

    const [isDragging, setIsDragging] = useState(false)
    const [isFileLoading, setIsFileLoading] = useState(false)

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        setIsDragging(false)
    }

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
    }

    const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        setIsDragging(false)

        const { files } = e.dataTransfer
        if (files && files.length > 0) {
            handleFileDrop(files)
        }
    }

    const isPDF = (fileName: string) => {
        const extension = fileName.split('.').pop()?.toLowerCase() ?? ''
        return extension === 'pdf'
    }

    const removeRequiredFromImage = (userDocIdToUpdate: number) => {
        setFilesData((prev) =>
            prev.map((fileData) => {
                if (fileData.userDocId === userDocIdToUpdate) {
                    return { ...fileData, isRequired: false }
                }
                return fileData
            })
        )
    }

    const convertFileToBase64 = (file: File): Promise<string> =>
        new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.onloadend = () => resolve(reader.result as string)
            reader.onerror = (error) => reject(error)
            reader.readAsDataURL(file)
        })

    const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { files } = e.target
        if (files && files.length > 0) {
            handleFileDrop(files)
        }
    }

    const handleFileDrop = async (files: FileList) => {
        const file = files[0]

        if (file.size <= 5 * 1024 * 1024) {
            if (
                file.type === 'application/pdf' ||
                file.name.toLowerCase().endsWith('.jpg') ||
                file.name.toLowerCase().endsWith('.jpeg') ||
                file.name.toLowerCase().endsWith('.png') ||
                file.name.toLowerCase().endsWith('.pdf')
            ) {
                setIsFileLoading(true)
                const base64String = await convertFileToBase64(file)

                if (AgentData?.userId) {
                    saveAdminDocs.mutate(
                        {
                            userid: AgentData?.userId,
                            artifacts: [
                                {
                                    imagefile: base64String.slice(
                                        base64String.indexOf(',') + 1
                                    ),
                                    type: 'USER_TRAINING',
                                    subtype:
                                        filesData[formCertificateNumber]
                                            .subtype,
                                    label: file.name,
                                    isOcrchecked: true,
                                    contentyype: file.type,
                                },
                            ],
                        },

                        {
                            onSuccess: (res) => {
                                setIsFileLoading(false)
                                setAgentData((prevState) => {
                                    if (!prevState) {
                                        return {
                                            userDocs: res.data
                                                .response as UserDoc[],
                                        } as IAgentInfo
                                    }

                                    return {
                                        ...prevState,
                                        userDocs: res.data
                                            .response as UserDoc[],
                                    }
                                })
                            },
                            onError: (err) => {
                                console.log(err)
                            },
                        }
                    )
                }
            } else {
                toast.error('Invalid File Type')
            }
        } else {
            toast.error('Maximum Image size is 5MB')
        }
    }

    const fileInputRef = useRef<HTMLInputElement | null>(null)

    useEffect(() => {
        if (AgentData?.stagecode === 'STCO') return
        if (AgentData?.stagecode === 'ACTV') setIsTrainginComplete(true)
        if (
            AgentData?.stagecode === 'APPD' ||
            AgentData?.stagecode === 'TRCE' ||
            AgentData?.stagecode === 'TRCO' ||
            AgentData?.stagecode === 'ACTV'
        ) {
            if (isValid && isTrainingComplete) {
                console.log('test')
                updateAgentDetail.mutate({
                    userId: AgentData?.userId ?? '',
                    loggedUserID: AgentData?.userId ?? '',
                    stagecode: 'ACTV',
                })
            } else {
                updateAgentDetail.mutate({
                    userId: AgentData?.userId ?? '',
                    loggedUserID: AgentData?.userId ?? '',
                    stagecode: 'TRCE',
                })
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isValid])

    useEffect(() => {
        setFilesData((prevFilesData) => {
            const filteredPrevFilesData = prevFilesData.filter(
                (fileData) => fileData.subtype !== 'other'
            )

            const updatedFilesData = filteredPrevFilesData.map((fileData) => {
                const matchingUserDoc = AgentData?.userDocs.find(
                    (userDoc) => userDoc.shortname === fileData.subtype
                )

                if (matchingUserDoc) {
                    return {
                        ...fileData,
                        file: matchingUserDoc.docpath || '',
                        fileName: matchingUserDoc.label || '',
                        userDocId: matchingUserDoc.userDocId || 0,
                    }
                }

                return fileData
            })

            const existingOtherSubtypes = new Set(
                updatedFilesData
                    .filter((fileData) => fileData.subtype === 'other')
                    .map((fileData) => fileData.name)
            )

            ;(AgentData?.userDocs || [])
                .filter((userDoc) => userDoc.shortname === 'other')
                .forEach((otherData, index) => {
                    const existingName = otherData.label || ''

                    if (!existingOtherSubtypes.has(existingName)) {
                        const newOtherSubtype: FileData = {
                            name: `Additional Certificate ${index + 1}`,
                            subtype: 'other',
                            file: otherData.docpath || '',
                            fileName: otherData.label || '',
                            userDocId: otherData.userDocId || 0,
                            isRequired: false,
                        }

                        updatedFilesData.push(newOtherSubtype)
                        existingOtherSubtypes.add(existingName)
                    }
                })

            return updatedFilesData
        })
    }, [AgentData?.userDocs])

    return (
        <>
            <Dialog
                fullWidth
                maxWidth="md"
                open={isWelcomeDialogOpen}
                PaperProps={{
                    style: {
                        background: theme.palette.common.darkBlue,
                    },
                }}
            >
                <AddCertificateDialogStyles>
                    <Box
                        height={103}
                        width={94}
                        justifyContent="center"
                        component="img"
                        src="/assets/images/logo.svg"
                    />

                    <Typography variant="h3" className="dialog-title">
                        {`Congratulations on completing your onboarding, 
                        ${AgentData?.firstName}!`}
                    </Typography>

                    <Chip className="roles-chip" label={AgentData?.roleName} />

                    <List>
                        <ListItem className="form-list-item">
                            <ListItemIcon className="form-list-item-icon">
                                <Done />
                            </ListItemIcon>
                            <ListItemText
                                className="form-list-item-text"
                                primary="Sell pre-underwritten Insurance policies"
                            />
                        </ListItem>
                        <ListItem className="form-list-item">
                            <ListItemIcon className="form-list-item-icon">
                                <Done />
                            </ListItemIcon>
                            <ListItemText
                                className="form-list-item-text"
                                primary="Sell complex insurance policies via BQP"
                            />
                        </ListItem>
                        <ListItem className="form-list-item">
                            <ListItemIcon className="form-list-item-icon">
                                <Done />
                            </ListItemIcon>
                            <ListItemText
                                className="form-list-item-text"
                                primary="Onboard more agents"
                            />
                        </ListItem>
                        <ListItem className="form-list-item">
                            <ListItemIcon className="form-list-item-icon">
                                <Done />
                            </ListItemIcon>
                            <ListItemText
                                className="form-list-item-text"
                                primary="Another feature that could be decided later"
                            />
                        </ListItem>
                    </List>

                    <Button
                        className="green-button"
                        onClick={() => setIsWelcomeDialogOpen(false)}
                    >
                        GET STARTED
                    </Button>

                    <Button
                        variant="text"
                        className="close-item"
                        href="/agent-onboarding/logout"
                    >
                        LOG OUT
                    </Button>
                </AddCertificateDialogStyles>
            </Dialog>

            <AddKycCertiticatesStyles>
                <Box className="header-container">
                    <Container>
                        <Stack className="header">
                            <Typography
                                variant="h5"
                                sx={{ px: isDesktop ? '' : '10px' }}
                            >
                                Hey {AgentData?.firstName}, let&apos;s complete
                                some essentials...
                            </Typography>
                            <Stack className="header-links">
                                <Button
                                    variant="text"
                                    href="https://www.wealth-right.com/contact"
                                >
                                    CONTACT SUPPORT
                                </Button>

                                <Divider
                                    orientation="vertical"
                                    variant="middle"
                                    flexItem
                                />
                                <Button
                                    variant="text"
                                    href="/agent-onboarding/logout"
                                >
                                    LOG OUT
                                </Button>
                            </Stack>
                        </Stack>
                    </Container>
                </Box>

                <Container className="main-page-container">
                    {/* {agentDetailAPI?.stagecode === 'APPD' && ( */}
                    <Box>
                        <Stack className="step one">
                            {isValid ? (
                                <Icon className="step-icon success">
                                    <Check
                                        width="100%"
                                        height="92px"
                                        fontSize="large"
                                    />
                                </Icon>
                            ) : (
                                <IconButton className="step-icon">
                                    <Box
                                        width="100%"
                                        height="92px"
                                        component="img"
                                        src="/assets/icons/agent-certificate.svg"
                                    />
                                </IconButton>
                            )}

                            <Stack className="steps-title-container">
                                <Typography variant="h5">
                                    1. Following Certificates Required!
                                </Typography>
                                <Typography variant="body2">
                                    You can complete the necessary courses at
                                    your convenience, and then upload the
                                    certificates too.
                                </Typography>
                            </Stack>
                        </Stack>

                        <Box className="certificates-container">
                            <Stack className="certificate-list">
                                {filesData.map((item, index) => (
                                    <Stack
                                        key={item.name}
                                        className="certificate-list-item"
                                    >
                                        <Typography
                                            variant="h6"
                                            className="title"
                                        >
                                            {item.name}
                                        </Typography>
                                        {item.isRequired &&
                                            (item.file.length > 0 ? (
                                                <Typography variant="body2">
                                                    Uploaded, Approval Pending
                                                </Typography>
                                            ) : (
                                                <Typography
                                                    variant="body2"
                                                    className="required-text"
                                                >
                                                    Required
                                                </Typography>
                                            ))}
                                        <Divider flexItem />
                                        {item.file === '' ? (
                                            <Button
                                                variant="text"
                                                className="certificate-list-btn"
                                                disableRipple
                                                onClick={() =>
                                                    handleShowCertificate(index)
                                                }
                                            >
                                                Add Certificate
                                                <NavigateNextOutlined />
                                            </Button>
                                        ) : (
                                            <Button
                                                variant="text"
                                                className="certificate-list-green-btn"
                                                disableRipple
                                                onClick={() =>
                                                    handleShowCertificate(index)
                                                }
                                            >
                                                View / Edit Certificate
                                                <NavigateNextOutlined />
                                            </Button>
                                        )}
                                    </Stack>
                                ))}

                                {filesData.length < maxCertificatesLength && (
                                    <Button
                                        className="add-more-btn"
                                        onClick={() => handleAddCertificate()}
                                        disabled={filesData.some(
                                            (certificate) =>
                                                certificate.subtype ===
                                                    'other' &&
                                                certificate.file === ''
                                        )}
                                    >
                                        Add More Certificates
                                    </Button>
                                )}
                            </Stack>

                            {filesData.map(
                                (item, index) =>
                                    index === formCertificateNumber && (
                                        <Stack
                                            key={item.name}
                                            className="upload-section"
                                        >
                                            <Typography
                                                variant="h6"
                                                className="title"
                                            >
                                                {item.name}
                                            </Typography>

                                            {item.file ? (
                                                <Card className="img-show">
                                                    {isPDF(item.fileName) ? (
                                                        <Document
                                                            file={item.file}
                                                        >
                                                            <Page
                                                                scale={0.7}
                                                                pageNumber={1}
                                                                renderTextLayer={
                                                                    false
                                                                }
                                                                renderAnnotationLayer={
                                                                    false
                                                                }
                                                            />
                                                        </Document>
                                                    ) : (
                                                        <img
                                                            src={item.file}
                                                            alt="Uploaded"
                                                            style={{
                                                                maxWidth:
                                                                    '100%',
                                                                maxHeight:
                                                                    '350px',
                                                                objectFit:
                                                                    'contain',
                                                            }}
                                                        />
                                                    )}

                                                    <Stack className="name-container">
                                                        <Typography variant="body2">
                                                            {item.fileName}
                                                        </Typography>
                                                        <IconButton
                                                            onClick={() =>
                                                                handleDeleteCertificate(
                                                                    item.userDocId
                                                                )
                                                            }
                                                        >
                                                            <Delete />
                                                        </IconButton>
                                                    </Stack>
                                                </Card>
                                            ) : (
                                                <Box
                                                    className={`upload-doc ${
                                                        isDragging
                                                            ? 'dragging'
                                                            : ''
                                                    }`}
                                                    onDragEnter={
                                                        handleDragEnter
                                                    }
                                                    onDragLeave={
                                                        handleDragLeave
                                                    }
                                                    onDragOver={handleDragOver}
                                                    onDrop={(e) =>
                                                        handleDrop(e)
                                                    }
                                                    onClick={() =>
                                                        fileInputRef?.current?.click()
                                                    }
                                                >
                                                    {isFileLoading ? (
                                                        <Box>
                                                            <CircularProgress color="secondary" />
                                                        </Box>
                                                    ) : (
                                                        <>
                                                            <input
                                                                type="file"
                                                                accept=".jpg, .jpeg, .png, .pdf"
                                                                ref={
                                                                    fileInputRef
                                                                }
                                                                style={{
                                                                    display:
                                                                        'none',
                                                                }}
                                                                onChange={(e) =>
                                                                    handleFileInputChange(
                                                                        e
                                                                    )
                                                                }
                                                            />
                                                            <Box
                                                                width="24"
                                                                component="img"
                                                                className="upload-doc-img"
                                                                src="/assets/icons/upload-doc.svg"
                                                            />
                                                            <Typography variant="body1">
                                                                {isDragging
                                                                    ? 'Drop here to upload'
                                                                    : 'Drag & Drop / Click to Upload'}
                                                            </Typography>
                                                        </>
                                                    )}
                                                </Box>
                                            )}

                                            {item.isRequired &&
                                                item.subtype.toLowerCase() !==
                                                    'other' &&
                                                item.file === '' && (
                                                    <Typography
                                                        className="required-text end"
                                                        onClick={() =>
                                                            removeRequiredFromImage(
                                                                item.userDocId
                                                            )
                                                        }
                                                    >
                                                        SKIP FOR NOW
                                                    </Typography>
                                                )}
                                        </Stack>
                                    )
                            )}
                        </Box>
                    </Box>
                    {/* )} */}

                    <Stack className="step two">
                        {isTrainingComplete ? (
                            <Icon className="step-icon success">
                                <Check
                                    width="100%"
                                    height="92px"
                                    fontSize="large"
                                />
                            </Icon>
                        ) : (
                            <IconButton className="step-icon">
                                <Box
                                    width="100%"
                                    height="92px"
                                    component="img"
                                    src="/assets/icons/course-book.svg"
                                />
                            </IconButton>
                        )}
                        <Stack className="steps-title-container">
                            <Typography variant="h5" className="step-title">
                                2. Mandatory Training To Be Completed!
                            </Typography>
                        </Stack>
                        <List>
                            <ListItem className="form-list-item">
                                <ListItemIcon className="form-list-item-icon">
                                    <Done />
                                </ListItemIcon>
                                <ListItemText
                                    className="form-list-item-text"
                                    primary="App Walkthrough"
                                />
                            </ListItem>
                            <ListItem className="form-list-item">
                                <ListItemIcon className="form-list-item-icon">
                                    <Done />
                                </ListItemIcon>
                                <ListItemText
                                    className="form-list-item-text"
                                    primary="Initiating Sales"
                                />
                            </ListItem>
                            <ListItem className="form-list-item">
                                <ListItemIcon className="form-list-item-icon">
                                    <Done />
                                </ListItemIcon>
                                <ListItemText
                                    className="form-list-item-text"
                                    primary="Service Requests"
                                />
                            </ListItem>
                            <ListItem className="form-list-item">
                                <ListItemIcon className="form-list-item-icon">
                                    <Done />
                                </ListItemIcon>
                                <ListItemText
                                    className="form-list-item-text"
                                    primary="Culture and WealthRight"
                                />
                            </ListItem>
                            <ListItem className="form-list-item">
                                <ListItemIcon className="form-list-item-icon">
                                    <Done />
                                </ListItemIcon>
                                <ListItemText
                                    className="form-list-item-text"
                                    primary="Ethical Advisory"
                                />
                            </ListItem>
                        </List>
                        <Link
                            onClick={() => {
                                setIsTrainginComplete(true)
                                onLearnClick()
                            }}
                            to="https://storage.googleapis.com/summitapp/apk/summitapp.apk"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="outlined-btn"
                        >
                            Download App
                        </Link>
                    </Stack>
                </Container>

                {isValid && isTrainingComplete && <SuccessOrientation />}
            </AddKycCertiticatesStyles>
        </>
    )
}

const AddKycCertiticatesStyles = styled(Stack)(({ theme }) => ({
    '.header-container': {
        background: theme.palette.common.darkBlue,
        padding: theme.spacing(2.5),
    },
    '.header': {
        [theme.breakpoints.up('md')]: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },
        '& .header-title': {
            fontSize: theme.spacing(2.5),
            fontWeight: 700,
        },
        '& .header-links': {
            flexDirection: 'row',
            gap: theme.spacing(1.5),
            '& button': {
                fontSize: theme.spacing(1.8),
            },
        },
    },
    '.header-links': {
        flexDirection: 'row',
    },
    '.main-page-container': {
        [theme.breakpoints.up('md')]: {
            display: 'grid',
            gridTemplateColumns: '1fr 300px',
        },
        gap: theme.spacing(4),
        marginTop: theme.spacing(4),
        '& .step': {
            borderRadius: theme.spacing(2.5),
            background: theme.palette.background.paper,
            padding: theme.spacing(2.5),
            '& .steps-title-container': {
                display: 'flex',
                flexDirection: 'column',
                gap: theme.spacing(0.5),
                '& .step-title': {
                    // h5
                    fontSize: theme.spacing(2.5),
                    fontWeight: 700,
                },
                '& .step-text': {
                    // body2
                    fontSize: theme.spacing(1.75),
                },
            },
            '& .step-icon': {
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: theme.palette.info.dark,
                padding: theme.spacing(2),
                '&.success': {
                    background: theme.palette.common.lightGreen2,
                    padding: theme.spacing(1.5),
                },
            },
            '&.one': {
                flexDirection: 'row',
                alignItems: 'center',
                gap: theme.spacing(2),
            },
            '&.two': {
                flexDirection: 'column',
                gap: theme.spacing(2),
                height: 'min-content',
            },
        },
        '& .certificates-container': {
            display: 'grid',
            [theme.breakpoints.up('md')]: {
                gridTemplateColumns: '300px 1fr',
            },
            gap: theme.spacing(2.5),
            marginTop: theme.spacing(2),
            marginBottom: theme.spacing(2),
            '& .certificate-list': {
                flexDirection: 'column',
                gap: theme.spacing(2),
            },
            '& .certificate-list-item': {
                background: theme.palette.background.default,
                borderRadius: theme.spacing(2),
                padding: theme.spacing(1.5),
                gap: theme.spacing(1),
                '& .title': {
                    // h6
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: '1',
                    WebkitBoxOrient: 'vertical',
                },
                '& .certificate-list-btn': {
                    justifyContent: 'flex-start',
                    padding: 0,
                    fontSize: '14px',
                    alignItems: 'center',
                    gap: theme.spacing(1),
                },
                '& .certificate-list-green-btn': {
                    color: theme.palette.common.lightGreen2,
                    padding: 0,
                    justifyContent: 'flex-start',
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
                '&:disabled': {
                    pointerEvents: 'all',
                    cursor: 'not-allowed',
                },
            },
            '& .upload-section': {
                background: '#09161C',
                padding: theme.spacing(2),
                borderRadius: theme.spacing(1.5),
                flexDirection: 'column',
                gap: theme.spacing(1.5),
                height: 'min-content',
                position: 'sticky',
                top: theme.spacing(4),
            },
        },
        '& .required-text': {
            color: theme.palette.error.dark,
            fontWeight: '700',
            '&.end': {
                textAlign: 'right',
            },
        },
    },
    '.outlined-btn': {
        border: `1px solid ${theme.palette.info.dark}`,
        padding: '5px 15px',
        borderRadius: theme.spacing(6),
        textAlign: 'center',
        fontWeight: 700,
        color: theme.palette.info.dark,
        textDecoration: 'none',
    },
    '.form-list-item': {
        padding: '4px 0',
        alignItems: 'center',
        '& .form-list-item-icon': {
            minWidth: '32px',
            color: theme.palette.common.lightGreen,
        },
        '& .form-list-item-text span': {
            fontSize: '13px',
        },
    },
    '.upload-doc': {
        border: `1px dashed ${theme.palette.info.light}`,
        background: theme.palette.background.paper,
        minHeight: '180px',
        padding: theme.spacing(2),
        borderRadius: theme.spacing(2),
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(2),
        alignItems: 'center',
        justifyContent: 'center',
        transition: '0.1s',
        '&.dragging': {
            background: theme.palette.background.default,
        },
    },
    '.img-show': {
        padding: theme.spacing(2),
        textAlign: 'center',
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
}))

const AddCertificateDialogStyles = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(2),
    alignItems: 'center',
    padding: '100px 0',
    '.dialog-title': {
        fontWeight: 900,
        lineHeight: '44px',
        maxWidth: 550,
        textAlign: 'center',
    },
    '.roles-chip': {
        marginTop: '20px',
        background: theme.palette.background.default,
        padding: `${theme.spacing(1)} ${theme.spacing(4)}`,
    },
    '.green-button': {
        background: theme.palette.common.greenWarm,
        padding: '8px 32px',
        fontWeight: 700,
    },
    '.close-item': {
        position: 'absolute',
        top: '24px',
        right: '24px',
        fontSize: '13px',
        fontWeight: 700,
        color: theme.palette.common.white,
    },
    '.form-list-item': {
        padding: 0,
        alignItems: 'center',
        '& .form-list-item-icon': {
            minWidth: '40px',
            color: theme.palette.common.lightGreen,
        },
        '& .form-list-item-text span': {
            fontSize: '16px',
        },
    },
}))
