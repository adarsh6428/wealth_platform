import { NavigateNext } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Collapse,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { SetStateAction, useEffect, useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { DateInput, TextInput } from 'src/components'
import { maxDOB } from 'src/modules/addClient/constant'
import { Nullable, TNomineeSchema } from 'src/utilities'
import { emailPhoneBelongsToMasters } from 'src/utilities/masters'
import { useNomineeForm } from '../..'

interface INomineeForm {
    index: number
    nominee: TNomineeSchema
    onSave: (values: TNomineeSchema) => void
    onDelete: (values: TNomineeSchema) => void
    isEdit: boolean
    nomineeError: Nullable<TNomineeSchema>
    setNomineeError: React.Dispatch<SetStateAction<Nullable<TNomineeSchema>>>
}

export const NomineeForm = ({
    index,
    nominee,
    onSave,
    onDelete,
    isEdit,
    nomineeError,
    setNomineeError,
}: INomineeForm) => {
    const [isNomineeDetailsExpanded, setIsNomineeDetailsExpanded] =
        useState(false)
    const { nomineeForm } = useNomineeForm(nominee)

    useEffect(() => {
        if (
            nominee.nomineeId &&
            nomineeError?.nomineeId &&
            nominee.nomineeId === nomineeError?.nomineeId
        ) {
            setIsNomineeDetailsExpanded(true)
            setNomineeError(null)
            nomineeForm.trigger()
        }
    }, [
        nominee.nomineeId,
        nomineeError?.nomineeId,
        nomineeForm,
        setNomineeError,
    ])

    const onSubmit = (values: TNomineeSchema) => {
        // const isAnyFieldDirty = Object.values(
        //     nomineeForm.formState.dirtyFields
        // ).some((isFieldDirty) => isFieldDirty)

        // if (nomineeForm.formState.isDirty || isAnyFieldDirty) {
        onSave({ ...values, share: nominee?.share ?? 1 })
        // }
        setIsNomineeDetailsExpanded(false)
    }
    const handleDelete = () => {
        onDelete({ ...nominee, isActive: false })
    }

    if (!nominee?.isActive) return

    return (
        <Card
            sx={{
                p: 2,
                borderRadius: 5,
                display: 'grid',
                gap: 1,
            }}
        >
            <FormProvider {...nomineeForm}>
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                >
                    <Typography fontSize={18} fontWeight={800}>
                        {isNomineeDetailsExpanded && `Nominee ${index + 1}`}
                        {!isNomineeDetailsExpanded &&
                            (nomineeForm?.watch(`name`)
                                ? `${nomineeForm?.watch(`name`)}`
                                : `Nominee ${index + 1}`)}
                    </Typography>
                    {isEdit && !isNomineeDetailsExpanded && (
                        <IconButton sx={{ p: 0 }} onClick={handleDelete}>
                            <Box
                                component="img"
                                src="/assets/icons/deleteIcon.svg"
                            />
                        </IconButton>
                    )}
                </Stack>
                {!isNomineeDetailsExpanded && (
                    <Stack direction="column">
                        <Typography variant="body2">
                            {
                                emailPhoneBelongsToMasters.find(
                                    (relation) =>
                                        relation.value ===
                                        nomineeForm.watch(`relation`)
                                )?.label
                            }
                        </Typography>
                        <Typography variant="body2" fontWeight={800}>
                            {nominee?.share}% Share
                        </Typography>
                    </Stack>
                )}
                <Collapse in={isNomineeDetailsExpanded}>
                    <Stack>
                        <TextInput
                            placeholder="Enter Nominee Name"
                            name="name"
                            label="Nominee Name"
                            disabled={!isEdit}
                        />
                        <TextInput
                            fullWidth
                            name="relation"
                            label="Relationship With User"
                            variant="dark"
                            placeholder="Enter Relationship"
                            alphabetsOnly
                            disabled={!isEdit}
                        />
                        <DateInput
                            placeholder="Enter Date of birth"
                            label="Date of birth"
                            name="dob"
                            disableFuture
                            disabled={!isEdit}
                        />
                        {nomineeForm.watch(`dob`) > maxDOB ? (
                            <>
                                <TextInput
                                    name="guardianName"
                                    label="Guardian name"
                                    placeholder="Enter Guardian' Name"
                                    disabled={!isEdit}
                                />
                                <TextInput
                                    label="Guardian PAN"
                                    placeholder="Enter PAN"
                                    name="guardianPan"
                                    uppercaseOnly
                                    maxLength={10}
                                    disabled={!isEdit}
                                />
                            </>
                        ) : null}
                        <TextInput
                            label="PAN"
                            placeholder="Enter PAN"
                            name="pan"
                            uppercaseOnly
                            maxLength={10}
                            disabled={!isEdit}
                        />

                        <Button
                            sx={{ mt: 2 }}
                            variant="contained"
                            fullWidth
                            onClick={
                                isEdit
                                    ? nomineeForm.handleSubmit(
                                          onSubmit,
                                          (error) => console.log({ error })
                                      )
                                    : () => setIsNomineeDetailsExpanded(false)
                            }
                        >
                            {isEdit ? 'Save' : 'Close'}
                        </Button>
                    </Stack>
                </Collapse>
                {!isNomineeDetailsExpanded && (
                    <Stack
                        onClick={() => {
                            setIsNomineeDetailsExpanded(true)
                        }}
                    >
                        <Divider />
                        <Stack direction="row" gap={2} alignItems="center">
                            <Typography variant="overline">
                                VIEW {isEdit && '/ EDIT'} NOMINEE DETAILS
                            </Typography>
                            <NavigateNext />
                        </Stack>
                    </Stack>
                )}
            </FormProvider>
        </Card>
    )
}
