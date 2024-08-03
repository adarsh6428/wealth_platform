import { NavigateNextOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    CircularProgress,
    Divider,
    Stack,
    Typography,
} from '@mui/material'
import clsx from 'clsx'
import { ChangeEvent, useEffect, useRef, useState } from 'react'
import { useAdminDocs, useUpdateAgent } from 'src/AgentManagerModules'
import { useViewPort } from 'src/hooks'
import { useAgentBoardingContext } from 'src/providers'
import { AgentDocumentStyles } from '../..'

interface FileData {
    name: string
    subtype: string
    file: string
    fileName: string
    userDocId: number
    isRequired: boolean
}

export const ProfileCertificates = () => {
    const maxCertificatesLength = 10
    const { agentDetailAPI } = useAgentBoardingContext()
    const [formCertificateNumber, setFormCertificateNumber] =
        useState<number>(0)
    const [deletionStatus, setDeletionStatus] = useState(false)
    const [isDragging, setIsDragging] = useState(false)
    const [isFileLoading, setIsFileLoading] = useState(false)
    const { updateAgentDetail } = useUpdateAgent()
    const { saveAdminDocs } = useAdminDocs()
    const { isMobile } = useViewPort()
    const [filesData, setFilesData] = useState<FileData[]>([])

    const checkFilesValidity = (files: FileData[]): boolean =>
        files.every((file) => !file.isRequired || file.file !== '')

    const isValid = checkFilesValidity(filesData)

    const handleAddCertificate = () => {
        setFilesData((prevFilesData) => {
            const newCertificateNumber = prevFilesData.length
            const newCertificate = {
                name: `Certificate ${newCertificateNumber - 2}`,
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
        setIsFileLoading(true)

        const { files } = e.dataTransfer
        if (files.length > 0) {
            const file: File = files[0]
            const base64String = await convertFileToBase64(file)

            if (agentDetailAPI?.userId) {
                saveAdminDocs.mutate({
                    userid: agentDetailAPI?.userId,
                    artifacts: [
                        {
                            imagefile: base64String.slice(
                                base64String.indexOf(',') + 1
                            ),
                            type: 'USER_TRAINING',
                            subtype: filesData[formCertificateNumber].subtype,
                            label: file.name,
                            isOcrchecked: true,
                            contentyype: file.type,
                        },
                    ],
                })
                setIsFileLoading(false)
            }
        }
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
        const base64String = await convertFileToBase64(file)
        setIsFileLoading(true)

        if (agentDetailAPI?.userId) {
            saveAdminDocs.mutate({
                userid: agentDetailAPI?.userId,
                artifacts: [
                    {
                        imagefile: base64String.slice(
                            base64String.indexOf(',') + 1
                        ),
                        type: 'USER_TRAINING',
                        subtype: filesData[formCertificateNumber].subtype,
                        label: file.name,
                        isOcrchecked: true,
                        contentyype: file.type,
                    },
                ],
            })
            setIsFileLoading(false)
        }
    }

    const fileInputRef = useRef<HTMLInputElement | null>(null)
    const filesDataRef = useRef(filesData)

    useEffect(() => {
        // only show the certificates when Agent data is loaded & prevent blank rerender with filesData length
        if (agentDetailAPI && filesData.length === 0) {
            const baseCertificates = [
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
            ]
            const roleCertificates =
                agentDetailAPI?.userRole === 'SUBR'
                    ? [
                          {
                              name: 'EUIN Certificate',
                              subtype: 'EUIN',
                              file: '',
                              fileName: '',
                              userDocId: 1,
                              isRequired: true,
                          },
                      ]
                    : [
                          {
                              name: 'IRDAI Agent Pre-Licensing Certificate',
                              subtype: 'IGRP',
                              file: '',
                              fileName: '',
                              userDocId: 1,
                              isRequired: true,
                          },
                      ]
            setFilesData([...roleCertificates, ...baseCertificates])
        }
    }, [agentDetailAPI, filesData.length])

    useEffect(() => {
        filesDataRef.current = filesData

        if (agentDetailAPI?.stagecode === 'STCO') return
        if (
            agentDetailAPI?.stagecode === 'APPD' ||
            agentDetailAPI?.stagecode === 'TRCE' ||
            agentDetailAPI?.stagecode === 'TRCO' ||
            agentDetailAPI?.stagecode === 'ACTV'
        ) {
            if (isValid) {
                updateAgentDetail.mutate({
                    userId: agentDetailAPI?.userId ?? '',
                    loggedUserID: agentDetailAPI?.userId ?? '',
                    stagecode: 'ACTV',
                })
            } else {
                updateAgentDetail.mutate({
                    userId: agentDetailAPI?.userId ?? '',
                    loggedUserID: agentDetailAPI?.userId ?? '',
                    stagecode: 'TRCE',
                })
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filesData, agentDetailAPI, isValid])

    useEffect(() => {
        setFilesData((prevFilesData) => {
            const filteredPrevFilesData = prevFilesData.filter(
                (fileData) => fileData.subtype !== 'other'
            )

            const updatedFilesData = filteredPrevFilesData.map((fileData) => {
                const matchingUserDoc = agentDetailAPI?.userDocs.find(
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

            // const existingOtherSubtypes = new Set(
            //     updatedFilesData
            //         .filter((fileData) => fileData.subtype === 'other')
            //         .map((fileData) => fileData.name)
            // )

            ;(agentDetailAPI?.userDocs || [])
                .filter((userDoc) => userDoc.shortname === 'other')
                .forEach((otherData, index) => {
                    // const existingName = otherData.label || ''

                    // if (!existingOtherSubtypes.has(existingName)) {
                    const newOtherSubtype: FileData = {
                        name: `certificate ${index + 1}`,
                        subtype: 'other',
                        file: otherData.docpath || '',
                        fileName: otherData.label || '',
                        userDocId: otherData.userDocId || 0,
                        isRequired: false,
                    }

                    updatedFilesData.push(newOtherSubtype)
                    // existingOtherSubtypes.add(existingName)
                    // }
                })

            return updatedFilesData
        })

        setDeletionStatus(true)
    }, [agentDetailAPI])

    useEffect(() => {
        if (deletionStatus) {
            setDeletionStatus(false)
        }
    }, [deletionStatus])

    return (
        <AgentDocumentStyles>
            <Box className="document-container">
                <Stack
                    className="certificate-list"
                    sx={{ width: isMobile ? 'fit-content' : 'inherit' }}
                >
                    {filesData.map((item, index) => (
                        <Stack
                            key={item.name}
                            className={`document-list-item ${
                                formCertificateNumber === index ? 'active' : ''
                            }`}
                        >
                            <Typography variant="button" className="title">
                                {item.name}
                            </Typography>
                            {item.isRequired && (
                                <Typography variant="body2">
                                    Required
                                </Typography>
                            )}
                            <Divider flexItem />
                            {item.file === '' ? (
                                <Button
                                    variant="text"
                                    className="document-list-btn"
                                    disableRipple
                                    onClick={() => handleShowCertificate(index)}
                                >
                                    Add Certificate
                                    <NavigateNextOutlined />
                                </Button>
                            ) : (
                                <Button
                                    variant="text"
                                    className="document-list-btn"
                                    disableRipple
                                    onClick={() => handleShowCertificate(index)}
                                >
                                    View Certificate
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
                                    certificate.subtype === 'other' &&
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
                                className="image-container"
                                sx={{
                                    mb: isMobile ? 4 : 'inherit',
                                }}
                            >
                                <Typography variant="button">
                                    {item.name}
                                </Typography>

                                {item.file ? (
                                    <Card className="upload-doc">
                                        <img
                                            src={item.file}
                                            alt={`${item.name} Uploaded`}
                                            style={{
                                                maxWidth: '100%',
                                                maxHeight: '350px',
                                                objectFit: 'contain',
                                            }}
                                        />
                                        <Stack className="name-container">
                                            <Typography variant="body2">
                                                {item.fileName}
                                            </Typography>
                                        </Stack>
                                    </Card>
                                ) : (
                                    <Box
                                        className={clsx('upload-doc', {
                                            dragging: isDragging,
                                        })}
                                        onDragEnter={handleDragEnter}
                                        onDragLeave={handleDragLeave}
                                        onDragOver={handleDragOver}
                                        onDrop={(e) => handleDrop(e)}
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
                                                    accept="image/*"
                                                    ref={fileInputRef}
                                                    style={{
                                                        display: 'none',
                                                    }}
                                                    onChange={(e) =>
                                                        handleFileInputChange(e)
                                                    }
                                                />
                                                <Box
                                                    width="24"
                                                    component="img"
                                                    alt="Upload doc"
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
                            </Stack>
                        )
                )}
            </Box>
        </AgentDocumentStyles>
    )
}
