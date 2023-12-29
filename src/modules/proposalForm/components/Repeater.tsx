import { Delete, Edit } from '@mui/icons-material'
import {
    Button,
    IconButton,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material'
import { useFieldArray, useFormContext } from 'react-hook-form'
import { useProposalContext } from 'src/providers/proposal'
import { IPForm } from 'src/providers/proposal/types'
import { GenericProposalField } from '.'

export const Repeater = ({ ControlId, Caption }: IPForm) => {
    const { fieldsByParentId, pFormDefaultValues } = useProposalContext()
    const repeaterFields = fieldsByParentId?.[ControlId]
    const form = useFormContext()

    const { fields, append, remove } = useFieldArray({
        name: ControlId,
    })

    const repeaterArray: Record<'id', string>[] =
        typeof fields === 'string' ? JSON.parse(fields) || [] : fields || []

    const handleAddBtn = async () => {
        const isValid = await form.trigger(
            repeaterFields?.map(({ ControlId }) => ControlId)
        )
        if (!isValid) return
        const fields = repeaterFields
            ?.filter(({ VisibleCondition }) => !!VisibleCondition)
            ?.reduce(
                (acc, { ControlId }) => ({
                    ...acc,
                    [ControlId]: form.getValues(ControlId),
                }),
                {}
            )
        append(fields)
        const defaultFields = repeaterFields?.reduce(
            (acc, { ControlId }) => ({
                ...acc,
                [ControlId]: pFormDefaultValues?.[ControlId] ?? '',
            }),
            {}
        )
        Object.entries(defaultFields ?? {}).forEach(([key, value]) => {
            form.setValue(key, value)
        })
    }

    const onDelete = (index: number) => {
        remove(index)
    }
    const onEdit = (index: number) => {
        const fields = repeaterArray?.[index]
        Object.entries(fields ?? {}).forEach(([key, value]) => {
            form.setValue(key, value)
        })
        remove(index)
    }

    if (!repeaterFields) return

    console.log({ repeaterFields })

    return (
        <Stack gap={2}>
            <Stack>
                {repeaterFields.map((field) => (
                    <GenericProposalField key={field.ControlId} {...field} />
                ))}
            </Stack>
            <Button onClick={handleAddBtn} variant="contained">
                Add
            </Button>
            {!!repeaterArray.length && (
                <TableContainer component={Paper} title={Caption ?? ''}>
                    <Table aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                {repeaterFields.map(
                                    ({ ControlId, Caption }) => (
                                        <TableCell key={ControlId}>
                                            {Caption}
                                        </TableCell>
                                    )
                                )}
                                <TableCell key={ControlId}>Action</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {repeaterArray?.map(({ id }, index) => (
                                <TableRow
                                    key={id}
                                    sx={{
                                        '&:last-child td, &:last-child th': {
                                            border: 0,
                                        },
                                    }}
                                >
                                    {repeaterFields.map((field) => (
                                        <TableCell key={field.ControlId}>
                                            {form.watch(
                                                `${ControlId}.${index}.${field.ControlId}`
                                            )}
                                        </TableCell>
                                    ))}
                                    <TableCell
                                        key={ControlId}
                                        sx={{ display: 'flex' }}
                                    >
                                        <IconButton
                                            onClick={() => onEdit(index)}
                                        >
                                            <Edit />
                                        </IconButton>
                                        <IconButton
                                            onClick={() => onDelete(index)}
                                        >
                                            <Delete />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Stack>
    )
}
