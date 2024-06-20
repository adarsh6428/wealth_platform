import { Close } from '@mui/icons-material'
import {
    Button,
    Container,
    Dialog,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import React, { useCallback, useMemo, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { ButtonContainer } from 'src/components'
import { authAxios, getApiUrl } from 'src/http'
import { useCustomerContext } from 'src/providers'
import { useProposalContext } from 'src/providers/proposal'
import { IPValue } from 'src/providers/proposal/types'
import { makeBase64, Nullable } from 'src/utilities'
import { DocUploadCard } from './DocUploadCard'

interface IUploadDialogProps {
    isOpen: boolean
    handleToggleDialog: () => void
    selectedSubTypeDoc: IPValue
    proposerType: string
}

// export interface IDocDetail {
//     custDocID?: number
//     imagefile: string
//     type: string
//     subtype: string
//     label: string
//     isOcrchecked: boolean
//     contentyype?: string
// }
export interface IDocDetail {
    file?: Nullable<File>
    url?: string
    name?: string
    type?: Nullable<string>
    id?: number
    label?: string
    subType?: string
    shortName?: string
}

export const UploadDocumentDialog: React.FC<IUploadDialogProps> = ({
    isOpen,
    handleToggleDialog,
    selectedSubTypeDoc,
    proposerType,
}) => {
    const { proposalId } = useParams()
    console.log('selectedSubTypeDoc', selectedSubTypeDoc)
    const { customerData } = useCustomerContext()
    const proposalForm = useFormContext()
    const { onPartialSaveForm, allPFControls } = useProposalContext()
    const formattedDocId = selectedSubTypeDoc.ControlId.replace('Drd_File_', '')

    const [frontDocDetail, setFrontDocDetail] = useState<IDocDetail>({})
    const [backDocDetail, setBackDocDetail] = useState<IDocDetail>({})

    const { mutate: uploadProposalDocs } = useMutation(
        ['submitProposalDocs'],
        (data: unknown) => authAxios.post(getApiUrl('submitDocs'), data),
        {
            onSuccess: (res, payload) => {
                // onClose()
                // queryClient.refetchQueries([
                //     'getCustomerAllDetails',
                //     customerId,
                // ])
                const currentStep = allPFControls?.find(
                    (control) =>
                        control.ControlId === selectedSubTypeDoc?.ControlId
                )?.StepGroupID
                toast.success('Documents uploaded successfully')
                if (!currentStep) return
                onPartialSaveForm({ activeStepGroup: currentStep })
            },
            onError: (err) => console.log(err),
        }
    )
    const sides = useMemo(() => (false ? ['front', 'back'] : ['front']), [])

    const getPayload = useCallback(async () => {
        try {
            const artifacts = await Promise.all(
                sides?.flatMap(async (side) => {
                    const { file } =
                        side === 'front' ? frontDocDetail! : backDocDetail!
                    if (!file) {
                        return null
                    }
                    const base64File = await makeBase64(file)
                    return {
                        custDocID: 0,
                        imagefile: base64File.slice(
                            base64File.indexOf(',') + 1
                        ),
                        type: formattedDocId,
                        subtype: selectedSubTypeDoc?.Value,
                        label: side,
                        isOcrchecked: true,
                        contentyype: base64File.substring(
                            base64File.indexOf('data:') + 5,
                            base64File.indexOf(';')
                        ),
                        persontype: proposerType,
                        refId: proposalId,
                    }
                })
            )
            return {
                customerId: customerData?.customerId,
                artifacts: artifacts
                    .flatMap((item) => item)
                    .filter(Boolean) as {
                    custDocID: number
                    imagefile: string
                    type: string
                    subtype: string
                    label: string
                    isOcrchecked: boolean
                    contentyype: string
                }[],
            }
        } catch (error) {
            console.error(error)
        }
    }, [
        backDocDetail,
        customerData?.customerId,
        formattedDocId,
        frontDocDetail,
        proposalId,
        proposerType,
        selectedSubTypeDoc?.Value,
        sides,
    ])

    const handleUploadedDocs = async () => {
        const payload = await getPayload()
        console.log('payload', payload)
        uploadProposalDocs(payload)
    }
    return (
        <Dialog
            open={isOpen}
            fullScreen
            onClose={() => handleToggleDialog()}
            PaperProps={{
                sx: {
                    bgcolor: 'background.default',
                },
            }}
        >
            <Container
                sx={{
                    px: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                }}
            >
                <Stack flex={1} bgcolor="background.default" p={2}>
                    <IconButton
                        sx={{ alignSelf: 'flex-start' }}
                        onClick={() => handleToggleDialog()}
                    >
                        <Close />
                    </IconButton>
                    <Typography
                        variant="h4"
                        sx={{ fontWeight: 800, paddingY: 2 }}
                    >
                        {`Capture ${selectedSubTypeDoc.Display}`}
                    </Typography>
                    <Stack gap={2} flex={1}>
                        <DocUploadCard
                            title="Front Side"
                            docDetail={frontDocDetail}
                            setDocDetail={setFrontDocDetail}
                        />
                        {/* <DocUploadCard
                            title="Back Side"
                            docDetail={backDocDetail}
                            setDocDetail={setBackDocDetail}
                        /> */}
                    </Stack>
                </Stack>
                <ButtonContainer>
                    <Button
                        variant="contained"
                        fullWidth
                        onClick={handleUploadedDocs}
                        // disabled
                        // disabled={isDisabled}
                    >
                        Save Document
                    </Button>
                </ButtonContainer>
            </Container>
        </Dialog>
    )
}
