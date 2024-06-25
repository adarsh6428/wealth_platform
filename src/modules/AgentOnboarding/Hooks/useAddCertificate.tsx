import { ChangeEvent, useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify'
import { useAdminDocs, useUpdateAgent } from 'src/AgentManagerModules'
import { IAgentInfo, useAddAgentContext } from 'src/providers/addAgent'
import { FileData, UserDoc } from 'src/utilities'

export const useAddCertificates = () => {
    const [isWelcomeDialogOpen, setIsWelcomeDialogOpen] =
        useState<boolean>(true)
    const { AgentData, setAgentData } = useAddAgentContext()

    const [formCertificateNumber, setFormCertificateNumber] =
        useState<number>(0)
    const [isTrainingComplete, setIsTrainginComplete] = useState<boolean>(false)
    const maxCertificatesLength = 10

    const { updateAgentDetail } = useUpdateAgent()
    const { saveAdminDocs, deleteAdminDocs } = useAdminDocs()

    const [filesData, setFilesData] = useState<FileData[]>([])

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
                                    userDocId: index,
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
        // only show the certificates when Agent data is loaded & prevent blank rerender with filesData length
        if (AgentData && filesData.length === 0) {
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
                AgentData?.userRole === 'SUBR'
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
    }, [AgentData, filesData.length])

    useEffect(() => {
        if (AgentData?.stagecode === 'STCO') return
        if (
            AgentData?.stagecode === 'APPD' ||
            AgentData?.stagecode === 'TRCE' ||
            AgentData?.stagecode === 'TRCO' ||
            AgentData?.stagecode === 'ACTV'
        ) {
            if (isValid && isTrainingComplete) {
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
    }, [isValid, isTrainingComplete])

    useEffect(() => {
        setFilesData((prevFilesData) => {
            const filteredPrevFilesData = prevFilesData.filter(
                (fileData) => fileData.subtype !== 'other'
            )

            const updatedFilesData = filteredPrevFilesData.map((fileData) => {
                const matchingUserDoc = AgentData?.userDocs?.find(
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

            ;(AgentData?.userDocs || [])
                .filter((userDoc) => userDoc.shortname === 'other')
                .forEach((otherData, index) => {
                    // const existingName = otherData.label || ''

                    // if (!existingOtherSubtypes.has(existingName)) {
                    const newOtherSubtype: FileData = {
                        name: `Additional Certificate ${index + 1}`,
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
    }, [AgentData?.userDocs])

    return {
        AgentData,
        isWelcomeDialogOpen,
        setIsWelcomeDialogOpen,
        isValid,
        filesData,
        handleShowCertificate,
        maxCertificatesLength,
        handleAddCertificate,
        formCertificateNumber,
        handleDeleteCertificate,
        isDragging,
        handleDragEnter,
        handleDragLeave,
        handleDragOver,
        handleDrop,
        fileInputRef,
        isFileLoading,
        handleFileInputChange,
        removeRequiredFromImage,
        isTrainingComplete,
        setIsTrainginComplete,
    }
}

export const rolesResponsibilities = [
    'Sell pre-underwritten Insurance policies',
    'Sell complex insurance policies via BQP',
    'Onboard more agents',
    'Another feature that could be decided later',
]

export const mandatoryTrainingList = [
    'App Walkthrough',
    'Initiating Sales',
    'Service Requests',
    'Culture and WealthRight',
    'Ethical Advisory',
]
