import { ExpandMore } from '@mui/icons-material'
import {
    Button,
    Card,
    Collapse,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { FC, useState } from 'react'
import { FormProvider, useFormContext } from 'react-hook-form'
import { DropDown, PLACEHOLDER_VALUE } from 'src/components'
import { useProposalContext } from 'src/providers/proposal'
import { ControlTypeEnum, IPForm, IPValue } from 'src/providers/proposal/types'
import { Nullable } from 'src/utilities'
import { UploadDocumentDialog } from './UploadDocumentDialog'

interface IDocumentCardProps {
    control: IPForm
    toggleExpandedControls: (controlId: string) => void
    isExpanded: boolean
    proposerType: string
}

export const DocumentCard: FC<IDocumentCardProps> = ({
    control,
    toggleExpandedControls,
    isExpanded,
    proposerType,
}) => {
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [selectedSubTypeDoc, setSelectedSubTypeDoc] =
        useState<Nullable<IPValue>>(null)

    const { pValueOptionsByControlId } = useProposalContext()
    const proposalForm = useFormContext()
    // console.log({
    //     [control.ControlId]: proposalForm.getValues(control.ControlId),
    // })
    // const documentForm = useForm<{ document: string }>()

    const createOptions = (controlId: string) =>
        pValueOptionsByControlId?.[controlId]
            ?.filter((item) => item.show !== false)
            .map((item) => ({
                label: item.Display,
                value: item.Value,
            })) ?? []

    const handleToggleDialog = (controlId?: string) => {
        if (isOpen) {
            setIsOpen(false)
            return
        }
        const value = proposalForm.getValues(control.ControlId) as string
        const subType = pValueOptionsByControlId?.[controlId!].find(
            (item) => item.Value === value
        )
        console.log({ subType, value })
        if (!subType) return
        setSelectedSubTypeDoc(subType)
        setIsOpen(true)
    }

    if (control.ControlType !== ControlTypeEnum.Dropdown) {
        return null
    }

    return (
        <>
            <Card
                key={control.ControlId}
                sx={{
                    p: 2,
                    borderRadius: 4,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                }}
            >
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    onClick={() => toggleExpandedControls(control.ControlId)}
                >
                    <Stack>
                        <Typography
                            variant="h5"
                            sx={{ textTransform: 'capitalize' }}
                        >
                            {control?.Caption?.toLowerCase()}
                        </Typography>
                        <Typography>{`(${control?.ControlId})`}</Typography>
                    </Stack>
                    <IconButton sx={{ alignSelf: 'flex-start' }}>
                        <ExpandMore
                            sx={{
                                color: 'info.light',
                                transform: isExpanded ? 'rotateX(180deg)' : '',
                                transition: '0.1s ease',
                            }}
                        />
                    </IconButton>
                </Stack>
                <Collapse in={isExpanded}>
                    <Stack gap={2}>
                        {control.ControlType === ControlTypeEnum.Dropdown && (
                            <FormProvider {...proposalForm}>
                                <DropDown
                                    placeholder="Select Document"
                                    options={createOptions(control.ControlId)}
                                    variant="dark"
                                    label=""
                                    name={control.ControlId}
                                />
                            </FormProvider>
                        )}
                        <Button
                            variant="contained"
                            fullWidth
                            onClick={() =>
                                handleToggleDialog(control.ControlId)
                            }
                            disabled={
                                proposalForm.watch(control.ControlId) ===
                                PLACEHOLDER_VALUE
                            }
                        >
                            UPLOAD DOCUMENT
                        </Button>
                    </Stack>
                </Collapse>
            </Card>
            {isOpen && (
                <UploadDocumentDialog
                    isOpen={isOpen}
                    handleToggleDialog={handleToggleDialog}
                    selectedSubTypeDoc={selectedSubTypeDoc!}
                    proposerType={proposerType}
                />
            )}
        </>
    )
}
