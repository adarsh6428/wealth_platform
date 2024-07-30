import { LoadingButton } from '@mui/lab'
import { Card, CardProps, Fab, Stack, Typography, styled } from '@mui/material'
import { AxiosResponse } from 'axios'
import { format } from 'date-fns'
import { FC, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { UseQueryResult } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useLoginStore, useMFSetupFormContext } from 'src/providers'
import { TMandateFormSchema, makeBase64 } from 'src/utilities'
import { PhysicalMandateForm } from '.'
import { IMandateDetail } from '../..'

export const PhysicalMandateVerification: FC<
    CardProps & {
        formLink: string
        setIsDetailEditable: React.Dispatch<React.SetStateAction<boolean>>
        getMandatesFromBse: UseQueryResult<AxiosResponse, unknown>
        isApproved: boolean
    }
> = ({
    formLink,
    setIsDetailEditable,
    getMandatesFromBse,
    isApproved,
    sx,
    ...props
}) => {
    const [isAddingPhysicalMandate, setIsAddingPhysicalMandate] =
        useState(false)
    const { handleSubmit, setValue, watch, reset } =
        useFormContext<TMandateFormSchema>()
    const { customerId } = useParams()
    const [searchParam] = useSearchParams()
    const { bseClientDetails } = useMFSetupFormContext()
    const bseClientRegistrationId =
        bseClientDetails?.bseRegistrationId || searchParam.get('bseId') || ''
    const { addMandate, uploadPhysicalMandate } = useMFSetupFormContext()
    const [showFileTypeError, setShowFileTypeError] = useState(false)
    const { loggedInData: userLoggedInData } = useLoginStore()
    const handlePhysicalFormSubmit = handleSubmit((values) => {
        addMandate.mutate(
            {
                customerID: customerId ?? '',
                bseClientRegistrationId,
                addedBy: userLoggedInData?.userid ?? '',
                amount: values.amount,
                customer_bankdetailId: values.bankAccount,
                bseRegMandateId:
                    values.bseRegisteredMandateid?.toString() ?? null,
                endDate: format(new Date(values.enddate), 'yyyy-MM-dd'),
                isDeleted: false,
                mandateName: values.mandatename,
                mandateType: values.mandatetype,
                startDate: format(new Date(values.startdate), 'yyyy-MM-dd'),
            },
            {
                onSuccess: (res) => {
                    const resData: IMandateDetail = res.data.response
                    setIsAddingPhysicalMandate(true)
                    setValue('mandateFormUrl', resData.mandateFormUrl)
                    setValue(
                        'bseRegisteredMandateid',
                        resData.bseRegisteredMandateid
                    )
                },
            }
        )
    })
    return (
        <Card sx={{ p: 2, display: 'grid', gap: 2, mt: 2, ...sx }} {...props}>
            <PhysicalMandateForm
                isAddingPhysicalMandate={isAddingPhysicalMandate}
                setIsAddingPhysicalMandate={setIsAddingPhysicalMandate}
                formLink={formLink}
            />
            <Typography fontSize={18} fontWeight={800}>
                A physical form needs to be signed by the client.
            </Typography>
            <Stack direction="column" gap={2}>
                <Stack direction="row">
                    <Fab
                        sx={{
                            height: 35,
                            width: 35,
                            zIndex: 0,
                        }}
                    >
                        <Typography variant="h6">1</Typography>
                    </Fab>
                    <Stack gap={1} flex={1} direction="column">
                        <Typography pl={2} variant="body1">
                            Confirm details above, generate & share with client.
                        </Typography>
                        <LoadingButton
                            variant="contained"
                            loading={addMandate.isLoading}
                            onClick={() => {
                                if (!watch('mandateFormUrl')) {
                                    handlePhysicalFormSubmit()
                                } else {
                                    setIsAddingPhysicalMandate(true)
                                }
                            }}
                            disabled={
                                isApproved || !!watch('mandateSignedFormUrl')
                            }
                        >
                            Generate and Share Form
                        </LoadingButton>
                    </Stack>
                </Stack>
                <Stack direction="row">
                    <Fab
                        sx={{
                            height: 35,
                            width: 35,
                            zIndex: 0,
                        }}
                    >
                        <Typography variant="h6">2</Typography>
                    </Fab>
                    <Stack gap={1} flex={1} direction="column">
                        <Typography pl={2} variant="body1">
                            Upload signed version once client shares back.
                        </Typography>
                        <LoadingButton
                            disabled={
                                !watch('mandateFormUrl') ||
                                isApproved ||
                                !!watch('mandateSignedFormUrl')
                            }
                            variant="contained"
                            component="label"
                            loading={uploadPhysicalMandate.isLoading}
                            sx={{
                                '&.Mui-disabled': {
                                    backgroundColor: '#757575 !important',
                                    color: '#bdbdbd !important',
                                },
                            }}
                        >
                            Upload Signed Photocopy
                            <VisuallyHiddenInput
                                id="upload-signed-photocopy"
                                type="file"
                                accept="image/jpeg, image/tiff"
                                onChange={async (
                                    e: React.ChangeEvent<HTMLInputElement>
                                ) => {
                                    if (
                                        e?.target?.files?.[0]?.type !==
                                            'image/jpeg' &&
                                        e?.target?.files?.[0]?.type !==
                                            'image/tiff'
                                    ) {
                                        setShowFileTypeError(true)
                                        return
                                    }
                                    if (e.target.files && e.target.files[0]) {
                                        const base64File = await makeBase64(
                                            e.target.files[0]
                                        )
                                        setValue(
                                            'mandateSignedFormUrl',
                                            base64File
                                        )
                                        if (
                                            watch('bseRegisteredMandateid') ==
                                            null
                                        )
                                            return

                                        uploadPhysicalMandate.mutate(
                                            {
                                                fileBytes: base64File.slice(
                                                    base64File.indexOf(',') + 1
                                                ),
                                                mandateId:
                                                    watch(
                                                        'bseRegisteredMandateid'
                                                    ) ?? 0,
                                                imageType: base64File.substring(
                                                    base64File.indexOf(
                                                        'data:'
                                                    ) + 5,
                                                    base64File.indexOf(';')
                                                ),
                                            },
                                            {
                                                onSuccess: () => {
                                                    if (setIsDetailEditable)
                                                        setIsDetailEditable(
                                                            false
                                                        )
                                                    reset({})
                                                    getMandatesFromBse.refetch()
                                                    toast.success(
                                                        'Successfully Uploaded'
                                                    )
                                                },
                                            }
                                        )
                                    }
                                }}
                            />
                        </LoadingButton>
                    </Stack>
                </Stack>
            </Stack>
            {showFileTypeError && (
                <Typography justifySelf="center" color="error">
                    Image should be in jpeg or tiff format
                </Typography>
            )}
        </Card>
    )
}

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
